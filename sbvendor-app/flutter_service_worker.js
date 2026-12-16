'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c87ccbf6a65bd65e82cc483916ec6cc6",
"assets/AssetManifest.bin.json": "4de35dae7d8a807ecb719d56a96bef4c",
"assets/AssetManifest.json": "5b942a2941a5ceaf8dd1b18a7ca2baf9",
"assets/assets/fonts/Cairo/Cairo-Black.ttf": "30ed49af2f0e8409715e248ce764b0a9",
"assets/assets/fonts/Cairo/Cairo-Bold.ttf": "a14c20325bb25764f63bcfbc076e9201",
"assets/assets/fonts/Cairo/Cairo-Light.ttf": "b1d698b7e08cb6888f7822413532cc66",
"assets/assets/fonts/Cairo/Cairo-Regular.ttf": "e793edb57aaf4d59ac9e943cbf091937",
"assets/assets/fonts/Cairo/Cairo-SemiBold.ttf": "47622f2d4b9fbf054502c6b7c8680a16",
"assets/assets/fonts/Lato/Lato-Black.ttf": "77d353744697c77955f9bacc7f3ed90a",
"assets/assets/fonts/Lato/Lato-Bold.ttf": "44dfe8cc676882243911a3197a50169e",
"assets/assets/fonts/Lato/Lato-Heavy.ttf": "d9834c48acc790d9d285bd7b36b73fdc",
"assets/assets/fonts/Lato/Lato-Light.ttf": "5b761f2d1e4259ea6ac7ab3ebf7f3c49",
"assets/assets/fonts/Lato/Lato-Regular.ttf": "7f690e503a254e0b8349aec0177e07aa",
"assets/assets/img/add_image.png": "90459980432a2c534f93978b068793c2",
"assets/assets/img/alarm.png": "489cb06e5a3f56161d0acae3eebd9323",
"assets/assets/img/back.png": "c342dce6e5e92cb3bc09d59e1a340ca2",
"assets/assets/img/checked.png": "51b42b5ebe1a92b79e838ff28bf68a2e",
"assets/assets/img/cil_restaurant.png": "7ee3e69c893c22d434e0c9617c2c7b97",
"assets/assets/img/close.png": "e5635eed0785c3356d776c5651437132",
"assets/assets/img/close_square.png": "55b96a0ee31e3e608c7a11f833f6f482",
"assets/assets/img/coin.png": "c6c2e897e31b258293608a81bb8439a6",
"assets/assets/img/confirm.png": "fd3bde6ba2d10e5395ad7ed2fdf76231",
"assets/assets/img/dairy.png": "63784ee7d3e2264461a7b8b61ee2f078",
"assets/assets/img/delivery_box.png": "2f7f137904222eb5dee598004fd6a7bf",
"assets/assets/img/delivery_guy.png": "0e7a780997cc980f94843974e5a123c8",
"assets/assets/img/earth.png": "3a465e1348726834da710a7c39bac69b",
"assets/assets/img/en.png": "4c2b9bb529994b8fdcd2da42cf1a5cde",
"assets/assets/img/error.png": "120cc167873e0b66cfa56c1d7d5431d6",
"assets/assets/img/exit.png": "3402e5a27f976dba0d8c0e325456eec2",
"assets/assets/img/feelsBadMan.png": "96fe07365c03726ce2b25e4988146aee",
"assets/assets/img/iconly_two_tone_arrow_down_circle.png": "9d1a5ac7de90cfb69a2a5ff970c9b831",
"assets/assets/img/iconly_two_tone_arrow_up_circle.png": "135006701caf4c037d3010c58dcc5335",
"assets/assets/img/iconly_two_tone_buy.png": "252f0834791b2c2c9bb6ebf192fb9501",
"assets/assets/img/iconly_two_tone_call.png": "6ff2a0f34bec6461c58687be247c31d7",
"assets/assets/img/iconly_two_tone_discount.png": "42ae17b5644d3e0a8d9cf404ecd761fa",
"assets/assets/img/iconly_two_tone_edit.png": "a24d14759a93a5e82a355c3784b04c46",
"assets/assets/img/iconly_two_tone_location.png": "4ffce3b0f6d5e673d1286873b927ecfc",
"assets/assets/img/iconly_two_tone_message.png": "45b29d451305f68307fe68d79d9d83d8",
"assets/assets/img/iconly_two_tone_tick_square.png": "9970b3c44a1b2f1b6814216b9ac0c218",
"assets/assets/img/invisible.png": "702f70b54258600c6bf3512c385343d4",
"assets/assets/img/login.png": "eb2905cd3c3bc38c1a7be6a7c68e2dca",
"assets/assets/img/logo.png": "db8b5c3072ee8456d1909e28c30bf291",
"assets/assets/img/memeFROG.png": "48d6e1700742ef7599d2cf9063dae9c5",
"assets/assets/img/money.png": "cf55c712f8d51dacebadf792778306af",
"assets/assets/img/no_results.png": "96edf26acc71f77dd0f12b5bfc8c04b8",
"assets/assets/img/no_wifi.png": "dfb1849a0392bea39f891dea5a28e0f8",
"assets/assets/img/password.png": "9084813224fbd0b56897b52f5190dc8a",
"assets/assets/img/post.png": "74feb2ed15e64ed6177d67bf390adaf5",
"assets/assets/img/refresh.png": "b31992b69aa03e1353f0c50e30d620ad",
"assets/assets/img/scooter.png": "8843229f2c2ac8443ca4bace9390d9b8",
"assets/assets/img/search.png": "d57d93fbfdee7235adbbf2fd8e323531",
"assets/assets/img/settings.png": "7dd01764adfa80aff077e39f4c7a13a3",
"assets/assets/img/shopping_basket.png": "4f7834bd75c5315f9f0fbb712299098c",
"assets/assets/img/shopping_cart%2520copy.png": "58b28488bda1112642a6c951b4f04794",
"assets/assets/img/shopping_cart.png": "58b28488bda1112642a6c951b4f04794",
"assets/assets/img/super_be_logo.png": "603357e60417b0d0551f82bb3500c505",
"assets/assets/img/trash.png": "228dbe5d1f8e3b12440a591c897c7a72",
"assets/assets/img/variation_flag.png": "e94b4fadf984465b75223939cf6e52f8",
"assets/assets/img/vendor_logo.png": "18f15cb4f49fc99289d13e4445fa8dc9",
"assets/assets/img/visibility.png": "da594bbb81f4ce3f39365173cf9e4607",
"assets/FontManifest.json": "fe44fd62fca85dd1c9c2b969b5532c1c",
"assets/fonts/MaterialIcons-Regular.otf": "fdbbf10d7f7812e40f1214e3265e0786",
"assets/NOTICES": "b5ca71c68345299de2f72e5cab55720e",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "5f72d664707e4d711a1c0c240912cd50",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "e7006a0a033d834ef9414d48db3be6fc",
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
"demo/captain-1.png": "8fb6dddfd2122e1cbee418a92df077f9",
"demo/captain-2.png": "98d62c0ba74926120b96e1988e09e311",
"demo/captain-3.png": "b3d0cc4458996093032ac49c7f892368",
"demo/captain-4.png": "82d26b92f1542aa0b7880c3e8192ce89",
"demo/cat-1.png": "97e10db5a5715d7eb7e9f10790f6ff46",
"demo/cat-2.png": "38a01d5710ca613ef4381874967d9711",
"demo/cat-3.png": "e1b80df81d45451549a9584632bd0108",
"demo/cat-4.png": "faaf3a365823603c26dd7455525619f5",
"demo/cat-5.png": "d3c0ac7825d68cf647b8218e3b22bb77",
"demo/cat-6.png": "34267a43ad58040c1b5441e5dbca190b",
"demo/cat-new.png": "cb68f13f08afbfe4b90ab8b3a28dc210",
"demo/invoice.png": "ebc95809595959af65fb9babddbe0ee5",
"demo/p-1.png": "726c9240477d585d00b79f0caa398a76",
"demo/p-10.png": "760737e5f29c1266472c9c18f66916a1",
"demo/p-11.png": "8845a7b1c655b8dfa59fb7f2c61d986c",
"demo/p-12.png": "eb4c8d6ca0b61a61ae972b916cea7dfb",
"demo/p-13.png": "e9f6b04f1626909a921b331000b48d6a",
"demo/p-14.png": "549ec01ddc3ddd51bcbbc2f1b105bcb4",
"demo/p-15.png": "d2cad1c200d6a6a1e9d9d7b6da848265",
"demo/p-16.png": "8aca9284802bf54feb716ddcdac10e4f",
"demo/p-17.png": "12a39911315e6e6bfbb6157556dbf262",
"demo/p-18.png": "d59e25c1517da5e3ccafdc4c4236b9e0",
"demo/p-19.png": "e8df8d148c8a87a83e7815b781d5648e",
"demo/p-2.png": "bc895257160183a62a2f1ef746e57953",
"demo/p-20.png": "54e2e11b2b9dbbb785c2c9d17a1b4d6a",
"demo/p-21.png": "0799fb76a7bf85f6a3ec8c3f8a0df370",
"demo/p-22.png": "2b28a76fcfd4122125ce08809f8733a8",
"demo/p-23.png": "dad5c38fe38d46ef5dbd79c5aff2bb80",
"demo/p-24.png": "243988c1fe350fa22260368188a4e592",
"demo/p-3.png": "698dde864f3c5756fb4c335635fcaed1",
"demo/p-4.png": "3be0eea149115caefe7933aeedfd8e2e",
"demo/p-5.png": "3893bde9548a08aec7ccfc8aca2a82e7",
"demo/p-6.png": "94d4deb6cf37e505be76c48f25f0e333",
"demo/p-7.png": "6a9ef5a70c80b9e60e1dfb2477120704",
"demo/p-8.png": "96b11102abcafd4c4568a2d05f39caeb",
"demo/p-9.png": "9bba6e3a832228ac26359971dd7f9691",
"demo/p-new.png": "e061422ba05c4b6c67221d8008cd1a96",
"demo/quick-order-list.png": "ab5f352b8624465debde4b58a14721de",
"demo/zad-logo.png": "42dc6e500299cdf7d554407515daa29c",
"favicon.png": "72c2a742b57da31109f794e8db70265c",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "65e0dc57b7f1453a502bb827b5f96214",
"icons/Icon-192.png": "30b4b020fbe507dd355e5f9b72c2c1b7",
"icons/Icon-512.png": "c430ec211775933574b34ae439b5cb76",
"icons/Icon-maskable-192.png": "30b4b020fbe507dd355e5f9b72c2c1b7",
"icons/Icon-maskable-512.png": "c430ec211775933574b34ae439b5cb76",
"index.html": "562bf05897252660d332c9364cb38fed",
"/": "562bf05897252660d332c9364cb38fed",
"main.dart.js": "d1880ebf95d9ffe8cb837f73462311dd",
"manifest.json": "f2894f1f9dd6129c7d50a388c041e6e9",
"version.json": "4e0333e6ca8626c74afc072fcce36d48"};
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
