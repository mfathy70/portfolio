'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "ba23dc5188d8a8cc4ee2a5fabc7188fa",
"assets/AssetManifest.bin.json": "74577ddbf3e163ec59ee314a7798f79c",
"assets/AssetManifest.json": "f754969bf5baa5a3bdad72872da1522a",
"assets/assets/fonts/Neo-Bold.ttf": "004f0b515ed92586beb66b9bb63573e4",
"assets/assets/fonts/Neo-Medium.ttf": "134a9eec996235bd6df76c863ec233c6",
"assets/assets/fonts/Neo-Regular.ttf": "98748ff0346faf6227ef8a87e4231a7c",
"assets/assets/fonts/Roboto-Regular.ttf": "ac3f799d5bbaf5196fab15ab8de8431c",
"assets/assets/images/about-bg.png": "0a4481af14aa65d1796eaadaaf238c84",
"assets/assets/images/about.svg": "471679751bd84f6cc6d526d8fb3b2f7b",
"assets/assets/images/add-credit.svg": "3604b41bfe0c4bc0762ff1ad04524112",
"assets/assets/images/arrow-down.svg": "cd508cbc9db4558a9e7df8d09d32269d",
"assets/assets/images/arrow-left.svg": "f7b74a9cc24d5ae9cd172ce362d9e2e2",
"assets/assets/images/arrow-right.svg": "d4cebcf4899efa6caadea4d7f3a6362f",
"assets/assets/images/arrow-up.svg": "1497d732290589a1bd84a5c5fa61f70f",
"assets/assets/images/attendance.svg": "1266fc719fb5c32acd4d9b1f16e3700c",
"assets/assets/images/billing.svg": "b4a4bd03bdeb98b6ea9d5ed332c459cb",
"assets/assets/images/billing2.svg": "bd78c0545a936268220ade03b975a081",
"assets/assets/images/calendar.svg": "f044a9bbcd1b0cf424e74f920e3e7f7f",
"assets/assets/images/call-us.svg": "2a2d5458e23e93612484928c3e2a2589",
"assets/assets/images/camera.svg": "44591c2d88e89f90deb09d0c453c6f90",
"assets/assets/images/certificate.svg": "ac30f132fcd6a806c9d4dc7cdd7b3a78",
"assets/assets/images/champion.svg": "1d701a4598677a7cd190c9ec1af147a8",
"assets/assets/images/clock.svg": "12d5b5bed6c9125e21b96ea06720ecae",
"assets/assets/images/contact-us.svg": "d140ac530a07dbd4fd03c8b5be7116bd",
"assets/assets/images/dummy-image.jpg": "5b795d5a09b7c24dd6f1a02faa188b42",
"assets/assets/images/dummy-profile.png": "f41d91c6c1c307fb3b1594f49a58e785",
"assets/assets/images/events.svg": "0b1dbc98a92b499ca1f857ca4af2a0a9",
"assets/assets/images/facebook.svg": "3eee3cad413cfceea3a5ccba880d593c",
"assets/assets/images/freeze.svg": "5df2a37767ffaed5de72b29c051753c9",
"assets/assets/images/gallery.svg": "8c397427b6e1f81a74f9df1cef260083",
"assets/assets/images/history.svg": "8cb8c22535374566822516e5982db381",
"assets/assets/images/home-bg.PNG": "b36cc4f4d9ace6be2a7dfca19998960f",
"assets/assets/images/icon.png": "77dc31d8cfe603c7dc4316ac82ea14ce",
"assets/assets/images/image-error.jpg": "81abc0d9b59a9aba9191102834f2d978",
"assets/assets/images/image-loading.gif": "34d1d1122555cce68fb29ab1860fb796",
"assets/assets/images/incognito.svg": "40585eccf67a26ff5a609d80825feeb2",
"assets/assets/images/instagram.svg": "1787b190616802c2d96624e32bba50f6",
"assets/assets/images/invite.svg": "9885c621d5ca06ac43845fa27e5def94",
"assets/assets/images/logo-horizontal.svg": "65b861882bdb5bfd738e6c93d0afaa94",
"assets/assets/images/logo-vertical.svg": "65b861882bdb5bfd738e6c93d0afaa94",
"assets/assets/images/logo.png": "8bdf27a099baf7f54a49feaf5ac49366",
"assets/assets/images/logo2.png": "91633c942e1d64c2b70a299e7363fee2",
"assets/assets/images/nav-classes.svg": "82abe9db74c7f975cc0b7786ded6c502",
"assets/assets/images/nav-home.svg": "3dc480b7e145f0cd835d3bef28cc894a",
"assets/assets/images/nav-more.svg": "0725497655091edbaeca8e8d3451449d",
"assets/assets/images/nav-profile.svg": "1571f0480ab6e066959f777c7fca4ff4",
"assets/assets/images/news.svg": "2501fd8059b1892b36fd3ec260c0a742",
"assets/assets/images/notification.svg": "2ef0c1fddd3253e0835799e0cce490e9",
"assets/assets/images/notification2.svg": "8485c56e2694d065ee3ff9cdb7533c76",
"assets/assets/images/notification3.svg": "123088b8ee6b7636b431b361db20109f",
"assets/assets/images/nutrition-updates.svg": "ee75fa3de58a55d06419e8085a2d163a",
"assets/assets/images/open-on-maps.svg": "94a8f61d2be9dede32f8d97337569988",
"assets/assets/images/package-champion.svg": "2c28bd411fa3af67226c73ac4dd68d54",
"assets/assets/images/package-premium.svg": "751d2694c89aa30f968bffe2add7a729",
"assets/assets/images/package-rockie.svg": "e11baeff2fab927223bda9cebda3032d",
"assets/assets/images/package-super.svg": "7cdc587febd2d778ddb789d35b27cbbc",
"assets/assets/images/packages.svg": "83329a4df15276eb7878aea6469f07eb",
"assets/assets/images/partners.svg": "1b898a0996b0122240c992353dfaacb1",
"assets/assets/images/pdf.svg": "8ccf7cd53ff81d79dc043e0bf37a37f6",
"assets/assets/images/pedometer.svg": "a5d9723d54b4bdd67c58d76a6802aaee",
"assets/assets/images/run.svg": "cc32710e9ad1f88da07f4013ca9a281d",
"assets/assets/images/splash-bg.jpg": "895010faf1047640751b05b3c9b20eb5",
"assets/assets/images/terms-conditions.svg": "8179a04eb4b57421bf8a0b910fcf7d9f",
"assets/assets/images/tiktok.svg": "5931b896a790923d748bab93283a432e",
"assets/assets/images/trainer.svg": "118cdc28ee932ed40f430b5367e8e5ab",
"assets/assets/images/twitter.svg": "be06d5bb305338c91a390dcfc673fb8f",
"assets/assets/images/warning.png": "4a432b970e0de97870342932dee65b89",
"assets/assets/images/warning.svg": "fd03808377d00e8dbe01f1e57a19eab3",
"assets/assets/images/whatsapp.svg": "fd2b6d0a8618f01d4e9c8423564cf52c",
"assets/assets/images/youtube.svg": "690656ad2be332b63f801153281673bd",
"assets/assets/json/dark-theme.json": "c0cb810d508bc5e7559c7ee4278bc952",
"assets/assets/json/error.json": "cb0c6a0ac8fd6d0e242245d60b78d840",
"assets/assets/json/no-data.json": "917e36db64014f45e07c47fe46c445b1",
"assets/assets/json/success.json": "3986c6bbbb3c88dec60b3d5fa568af0a",
"assets/assets/json/warning.json": "194cec46f63b00ce073d91673fbd74bc",
"assets/FontManifest.json": "5d6a12ca546d22ced0e4a1646dc04f36",
"assets/fonts/MaterialIcons-Regular.otf": "88ef184f1e6593ca9ee7eed4b7fdfafe",
"assets/NOTICES": "deebda5e78ca12426b2ab526f7be1d46",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "d7d83bd9ee909f8a9b348f56ca7b68c6",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "4769f3245a24c1fa9965f113ea85ec2a",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "aee4b48e91a104c5f0280d7dc1f14ece",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "bc43f4d2c698de61b020cd7cfb55864a",
"assets/packages/timezone/data/latest_all.tzf": "df0e82dd729bbaca78b2aa3fd4efd50d",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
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
"demo/avatar.png": "80e6d15515676a0c613a7c6385c88480",
"demo/class-boxing.png": "1d3c22cd6262f00218c93c9d8bf50a4b",
"demo/class-crossfit.png": "5b43978b4b2697b66d31d4aa06ad176a",
"demo/class-hiit.png": "c0bdecd94e0e190a02c3cd76e1039610",
"demo/class-pilates.png": "ed5b83eb27cc3c34b502171f6a88ee63",
"demo/class-spinning.png": "f1c1fca4c2393adba2e767f76de8733c",
"demo/class-yoga.png": "38104948530bdaa3bc68600b5d906f3b",
"demo/class-zumba.png": "047246aa80c753af405f5acfea27777d",
"demo/event-1.png": "80db261ce115bbc6bd40d511953014c9",
"demo/event-2.png": "bb7b11c1f1f93948e047d920874531ab",
"demo/event-3.png": "69047a25683b2b0e7f088f7c32c814d6",
"demo/event-4.png": "0745ec9bd8f6ef2ff56714bd9c706056",
"demo/gallery-1.png": "c4ab4b7f31a0a0a6c83a2f170af3ce16",
"demo/gallery-2.png": "2e2aade0d07816585a3198b13606cbab",
"demo/gallery-3.png": "346051d0308f0672216fcbb8a894b93e",
"demo/gallery-4.png": "ac212b199b40435a5cdf62b05dc2415d",
"demo/gallery-5.png": "4d22b13d6c10cc4f8d84ec98e61ba9e6",
"demo/gallery-6.png": "8330e30b3406e9171e761144c121735a",
"demo/gallery-7.png": "9d5859f67cb62e78521e8b42f8a3e81e",
"demo/gallery-8.png": "58ae50b6795b189fb8d4e3b6b3618691",
"demo/news-1.png": "a4076f949b8c8f35bc218351f6577e49",
"demo/news-2.png": "c88f1cd24a9a77675bcd2b5fcb7b4f63",
"demo/news-3.png": "6ae9683f891fcc399a845d01249a5bc9",
"demo/news-4.png": "33a0dad2ce0546de12deedf2b677b22a",
"demo/nutrition-1.png": "47eec7d275983cd373e05f5ee12f2ece",
"demo/nutrition-2.png": "0a8b5ce5271e1f82aefa2a3141e47d19",
"demo/nutrition-3.png": "60eca219469b41724a8b26c85a1ce91b",
"demo/partner-1.png": "1c6c396725b3bef4dc7be889616a4f68",
"demo/partner-2.png": "764d3418108acfd676c0db88881f0e88",
"demo/partner-3.png": "95c16532b1663ec7972754393280c53d",
"demo/partner-4.png": "d9c2603a0e52ebb73438514168a04ec8",
"demo/partner-5.png": "7f25da460214ddbde3ab53886d3b47d4",
"demo/qr.png": "ad54444f70b8365d14ed3b367eb888a4",
"demo/slider-1.png": "7286e7429fb95d708b46177444e586a2",
"demo/slider-2.png": "7ebf7d1a3c05dfa48d32b97347fc0a6b",
"demo/slider-3.png": "74c6c606b68a8697ffa62ef7830b7eda",
"demo/trainer-1.png": "7f5a71b1a69c018ca6df7a9dc27395b4",
"demo/trainer-2.png": "97e85a0e33cf47bc4c0090593b5ed5fd",
"demo/trainer-3.png": "ee0b28d9deeab1a9b9876e69d6482353",
"demo/trainer-4.png": "5195a36b74fae4b830613979eebde0d6",
"demo/trainer-5.png": "fe01c198cfeb6aa58250af2a59f94a04",
"demo/trainer-6.png": "d6c0b4223c8ad4bdead54e0998f0898b",
"demo/video-poster-1.png": "324cd63c360645706979bcb3b8971aa4",
"demo/video-poster-2.png": "6d3c6ab490d5ffd049cf0f400e2028b8",
"favicon.png": "8196e97f318922778fa8f73662d99cab",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "9a02832a05e03589b4ec9101111ef85a",
"icons/Icon-192.png": "06158a35dd1fcbf7f97cf4edd431cab0",
"icons/Icon-512.png": "2a101bc982d36f3b5d1be9f6928e4c74",
"icons/Icon-maskable-192.png": "06158a35dd1fcbf7f97cf4edd431cab0",
"icons/Icon-maskable-512.png": "2a101bc982d36f3b5d1be9f6928e4c74",
"index.html": "fe1194329cdd22b746d5c616c6a7a014",
"/": "fe1194329cdd22b746d5c616c6a7a014",
"main.dart.js": "806a95bcc3e049e4a1246b5593c18865",
"manifest.json": "8572db70115585239d0e9508a5f9d7b0",
"version.json": "b1baee19751ba81f34a07c1deff7ec6f"};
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
