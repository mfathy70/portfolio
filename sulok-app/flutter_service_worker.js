'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "11e2f9e2ff02e247e72e8320bdfc7773",
"assets/AssetManifest.bin.json": "9f8bb6211f01468e369aa17ba6594c76",
"assets/AssetManifest.json": "be107b5ddccf3c4666146d567e3b259f",
"assets/assets/fonts/IBMPlexSans-Bold.ttf": "1ae7d0a8e83337da66631aeca59fbb02",
"assets/assets/fonts/IBMPlexSans-Regular.ttf": "1286abb632c5a409a0a997d11c994e34",
"assets/assets/fonts/IBMPlexSans-Thin.ttf": "6dcbea439f36a796c36e5197a527c8a1",
"assets/assets/icons/alert.png": "120cc167873e0b66cfa56c1d7d5431d6",
"assets/assets/icons/amber_layer.svg": "327668b123a969475a299d029c689f6e",
"assets/assets/icons/Bell.svg": "a825d1cace76aed9edf8e0659c34a243",
"assets/assets/icons/book.svg": "0218c917d3c723450942245286b0f98d",
"assets/assets/icons/full_logo.svg": "bd2fd01889f07e6dc74259c7ed54cfbc",
"assets/assets/icons/green_layer.svg": "fadac7cbdca930afd9b84f8ebfb68217",
"assets/assets/icons/home.svg": "bdc7ee25370b6adbf77430ac16a31982",
"assets/assets/icons/landing.svg": "7a5fa24b602984f3e7ab8b0373f5c3f5",
"assets/assets/icons/logo.svg": "93ec9d5683fba977688bf3c207cfd767",
"assets/assets/icons/Logout.svg": "4cd65c34656001ed5261ce0aa7b339b2",
"assets/assets/icons/logo_amber.svg": "040610efb8d8c129cb6852b9f4b4455c",
"assets/assets/icons/logo_border.svg": "179317a7a55f004c7d4b10a2bfe8ef8e",
"assets/assets/icons/logo_white.svg": "e55afa5b549abc3b8638412e1ac7ac2a",
"assets/assets/icons/menu.svg": "65a83e392c55e3d2f66fdffc8c362ec3",
"assets/assets/icons/messages.svg": "9b5cd858fb314ea74be0bf3cc6836468",
"assets/assets/icons/notification.svg": "1bc76a2e179ff51dc3c353c0f9702908",
"assets/assets/icons/reports.svg": "700af7eba2f0ce7d05fd56c380f8a324",
"assets/assets/icons/students.svg": "75d183cb07a54e51c97d1b836885e14d",
"assets/assets/icons/success.png": "da188ccb78f1017e9645542bb5e52d6b",
"assets/assets/icons/Union.svg": "f7227be91dbef2e1c7eb556f620e3064",
"assets/assets/icons/User.svg": "737347ecf09ea546cf182ca4446fb6b0",
"assets/assets/images/splash_back.jpeg": "2aab6e653c5f6b22c5f445e8a4ad0fef",
"assets/assets/images/splash_back.png": "cbf88e12e4eadd0ad7ee1dcc801c2198",
"assets/FontManifest.json": "bc9f62dc3250839072ca8e44ac08d8bf",
"assets/fonts/MaterialIcons-Regular.otf": "154ebd35a702395918274775c5b49091",
"assets/NOTICES": "f4a876016a8236014c55fe18643b233c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"demo/slide-1.png": "d6055001c98210552f43dced15107076",
"demo/slide-2.png": "592ee147bcfec06131535f85899019cb",
"demo/slide-3.png": "53506bbe7610e65d4efdcfa0adec7a02",
"demo/student-1.png": "1ba3fd31576f61e88aa25d2c80d3e729",
"demo/student-2.png": "007df91ef654febae21cb494da5a3c25",
"demo/student-3.png": "df514efe4a364d3ac68216f09df009fd",
"demo/teacher.png": "73c14a8607506bff4628fa890a32a07e",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "121a32028de4e715f6920c1f1170d269",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "67f8db7eeb08b67ee6e5f340c8fe14ea",
"/": "67f8db7eeb08b67ee6e5f340c8fe14ea",
"main.dart.js": "d809b7929cac28ef3da98791e26efa78",
"manifest.json": "fd4b24d22b4992886ce09921401bc308",
"version.json": "4549f7c732fd242d37228919e2bedec5"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
