'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "0aae720a5eb451e9446bc87b7820e736",
"assets/AssetManifest.bin.json": "f390879ab55f4f23e483acce382e2316",
"assets/AssetManifest.json": "05d9423473e535d6864da58e055f1323",
"assets/assets/fonts/Cairo/Cairo-Bold.ttf": "a14c20325bb25764f63bcfbc076e9201",
"assets/assets/fonts/Cairo/Cairo-Light.ttf": "b1d698b7e08cb6888f7822413532cc66",
"assets/assets/fonts/Cairo/Cairo-Regular.ttf": "e793edb57aaf4d59ac9e943cbf091937",
"assets/assets/fonts/Cairo/Cairo-SemiBold.ttf": "47622f2d4b9fbf054502c6b7c8680a16",
"assets/assets/fonts/Lato/Lato-Black.ttf": "77d353744697c77955f9bacc7f3ed90a",
"assets/assets/fonts/Lato/Lato-Bold.ttf": "44dfe8cc676882243911a3197a50169e",
"assets/assets/fonts/Lato/Lato-Light.ttf": "5b761f2d1e4259ea6ac7ab3ebf7f3c49",
"assets/assets/fonts/Lato/Lato-Regular.ttf": "7f690e503a254e0b8349aec0177e07aa",
"assets/assets/fonts/NeoSansArabic/NeoSansArabic.ttf": "98748ff0346faf6227ef8a87e4231a7c",
"assets/assets/fonts/NeoSansArabic/NeoSansArabicBlack.ttf": "de81589d8829136398cdc296a8e05a75",
"assets/assets/fonts/NeoSansArabic/NeoSansArabicBold.ttf": "004f0b515ed92586beb66b9bb63573e4",
"assets/assets/fonts/NeoSansArabic/NeoSansArabicLight.ttf": "c9482a2d87d793e479317ae1bfe19f9a",
"assets/assets/fonts/NeoSansArabic/Neo_Sans_Medium.ttf": "82fc07f295a2879a4fe3f490a716537d",
"assets/assets/img/app_logo.png": "4447bbb0401eab8629ea837d5e40e24c",
"assets/assets/img/blank_wallet_icon.png": "2f6008d1bc4fa39a8c9539dd4d3423e5",
"assets/assets/img/calendar.png": "739b2b20f6471743ae9374cb1fabe99d",
"assets/assets/img/cart.png": "9a4742c93bc1c876ea5bcf3a00deb9ea",
"assets/assets/img/chat.png": "996842fbb8034cd1a2105a31e01bd1c3",
"assets/assets/img/chat_loader.json": "79711d8ae9571548838c198e35f3348d",
"assets/assets/img/checked.png": "51b42b5ebe1a92b79e838ff28bf68a2e",
"assets/assets/img/cil_restaurant.png": "7ee3e69c893c22d434e0c9617c2c7b97",
"assets/assets/img/close_square.png": "55b96a0ee31e3e608c7a11f833f6f482",
"assets/assets/img/coin.png": "c6c2e897e31b258293608a81bb8439a6",
"assets/assets/img/dollar-circle.png": "5ae62300dc7ef364e8daebdc5750fe30",
"assets/assets/img/error.png": "120cc167873e0b66cfa56c1d7d5431d6",
"assets/assets/img/food-delivery.png": "07b3f9f6656475387c3239575b00b199",
"assets/assets/img/iconly_two_tone_activity.png": "b59310312ee778f4b7501564b39d2d0f",
"assets/assets/img/iconly_two_tone_arrow_down_circle.png": "9d1a5ac7de90cfb69a2a5ff970c9b831",
"assets/assets/img/iconly_two_tone_arrow_up_circle.png": "135006701caf4c037d3010c58dcc5335",
"assets/assets/img/iconly_two_tone_bag.png": "26fa54286e1e3cffd5afca4f6295bd48",
"assets/assets/img/iconly_two_tone_buy.png": "fdf05936cb3823c85aebd57a76691e44",
"assets/assets/img/iconly_two_tone_call.png": "6ff2a0f34bec6461c58687be247c31d7",
"assets/assets/img/iconly_two_tone_camera.png": "9d804eafc6d9105f792116b1a4df7a46",
"assets/assets/img/iconly_two_tone_chart.png": "58af385f2d2241cd468e33197d63096f",
"assets/assets/img/iconly_two_tone_danger.png": "c3f5f8926f1dc3c88a873ede559509ba",
"assets/assets/img/iconly_two_tone_discount.png": "42ae17b5644d3e0a8d9cf404ecd761fa",
"assets/assets/img/iconly_two_tone_discovery.png": "b9fdb7886b1c21bc7c10ea74256a36ac",
"assets/assets/img/iconly_two_tone_document.png": "550721fb7a9e1957255d3ae97ee24c0d",
"assets/assets/img/iconly_two_tone_graph.png": "a6f5e834bc0a52e1fd68ac3d50bfd665",
"assets/assets/img/iconly_two_tone_info_circle.png": "327e7a39462264045d87a3c9ca63c179",
"assets/assets/img/iconly_two_tone_location.png": "4ffce3b0f6d5e673d1286873b927ecfc",
"assets/assets/img/iconly_two_tone_logout.png": "b10b1037e94d87592970d6c4b819b630",
"assets/assets/img/iconly_two_tone_message.png": "45b29d451305f68307fe68d79d9d83d8",
"assets/assets/img/iconly_two_tone_notification.png": "8a2fa89e9d203a1fea97a56fa03c9562",
"assets/assets/img/iconly_two_tone_time_square.png": "b8991cb45344e4c35adf93af1fc139f5",
"assets/assets/img/invisible.png": "702f70b54258600c6bf3512c385343d4",
"assets/assets/img/location.gif": "0ff6d57f1795849308cb71f4c68b7e77",
"assets/assets/img/login.png": "eb2905cd3c3bc38c1a7be6a7c68e2dca",
"assets/assets/img/logo.png": "db8b5c3072ee8456d1909e28c30bf291",
"assets/assets/img/map_customer.png": "120242a041e5062e8ca0bb089865f631",
"assets/assets/img/map_delivery.png": "4e47a1343b619d6e84651694fbc23f7e",
"assets/assets/img/map_vendor.png": "774db558bf124819db8e50b7a074a2de",
"assets/assets/img/new-product.png": "a36b422bb2bebcbd77bba846b83ddf5d",
"assets/assets/img/no-entry.png": "f5779f85ec4e19086607a4c55cf61b72",
"assets/assets/img/not_found.png": "c851a079b6407afe45e2587df1b45bf4",
"assets/assets/img/no_calls.png": "bf3172edeed271a849844d297a7dd80b",
"assets/assets/img/no_shift.png": "24138bfe52ea88e2dae849533407d3ac",
"assets/assets/img/no_wifi.png": "468ecdcd2a114e0e6fb30eac03c04f85",
"assets/assets/img/password.png": "9084813224fbd0b56897b52f5190dc8a",
"assets/assets/img/product.png": "32f89042f519a1a083c16d25159acfaa",
"assets/assets/img/profile.png": "c2ab64a028d9f1402f87ab9caa69f8d2",
"assets/assets/img/rate.png": "c0a232554759c2f62648997ec7a13870",
"assets/assets/img/refresh.png": "95e49759fd8f35bf230c98e4fcb257fc",
"assets/assets/img/scooter.png": "8843229f2c2ac8443ca4bace9390d9b8",
"assets/assets/img/search.png": "032b64d0b276fde07352bfe3b5e0c222",
"assets/assets/img/sharing.png": "217f86cb339843e433331995451339f3",
"assets/assets/img/shift.png": "d0cecb5c362ce02abb7044b5d19c7e79",
"assets/assets/img/shopping_cart.png": "58b28488bda1112642a6c951b4f04794",
"assets/assets/img/splash.gif": "156bb05b0c57ac641b9d52ac46a7ccf2",
"assets/assets/img/support.png": "6be16cc9b0441dfa46a15c1efa4f3c91",
"assets/assets/img/take-away.png": "790d5c2b31871464795ea833d7d049f7",
"assets/assets/img/tick-mark.png": "246873352ccf1d4c581d63ed0ac76d64",
"assets/assets/img/true.png": "d6b62422def08711f1a0d6b83fbb9dd0",
"assets/assets/img/visibility.png": "da594bbb81f4ce3f39365173cf9e4607",
"assets/assets/img/wallet.png": "2d9afce98135696c92d92e1b775401f2",
"assets/assets/img/wallet_icon.png": "7f8eb2d8b53e2218105e35eae009d613",
"assets/FontManifest.json": "99891b57b0de3aa388b7bf4c04843122",
"assets/fonts/MaterialIcons-Regular.otf": "66e2e0a3e0a749bda8214b65f3fe6a10",
"assets/NOTICES": "0ec2dec06c0d4625b57481b305a5cae1",
"assets/packages/awesome_notifications/test/assets/images/test_image.png": "c27a71ab4008c83eba9b554775aa12ca",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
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
"demo/driver-avatar.png": "8fb6dddfd2122e1cbee418a92df077f9",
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
"demo/p-3.png": "698dde864f3c5756fb4c335635fcaed1",
"demo/p-4.png": "3be0eea149115caefe7933aeedfd8e2e",
"demo/p-5.png": "3893bde9548a08aec7ccfc8aca2a82e7",
"demo/p-5101.png": "9abe266d22b27be649083a50844708e5",
"demo/p-5102.png": "e67e8d4be0f783d5500a7ddbc463148a",
"demo/p-5103.png": "68df4975c317cd87cf82b05b7df46cb7",
"demo/p-5104.png": "07ed011d52dd80161e5c72aedff40dcf",
"demo/p-5105.png": "521e46ead78f6c3be971ad512f09145a",
"demo/p-5201.png": "6f08f5beac916dee4baf95170f75cc1e",
"demo/p-5202.png": "d8e38f6daadd18cebae6009a3e2b2609",
"demo/p-5203.png": "e661301111ae107d8c5d424aa8e6683f",
"demo/p-5301.png": "925c3fb5b20173274ea7914fbf1cc65f",
"demo/p-5302.png": "6aa098340cec2da9645ff5a1ba3e33ec",
"demo/p-5303.png": "308c5579d7a17a6d32e7b6bed64657a8",
"demo/p-6.png": "94d4deb6cf37e505be76c48f25f0e333",
"demo/p-7.png": "6a9ef5a70c80b9e60e1dfb2477120704",
"demo/p-8.png": "96b11102abcafd4c4568a2d05f39caeb",
"demo/p-9.png": "9bba6e3a832228ac26359971dd7f9691",
"demo/quick-order.png": "ab5f352b8624465debde4b58a14721de",
"demo/vendor-201.png": "2f076ecfb3b4f48330dc82d3a795cb07",
"demo/vendor-202.png": "9240a4feaab3ad1b305a2125a5f77375",
"demo/vendor-203.png": "d084290c15efe79c5a22cafbac41f6a1",
"demo/zad-logo.png": "42dc6e500299cdf7d554407515daa29c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "872a1813d0ce23e292ef3cbb773fbe20",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "32df27fcc1deabdfe8b6951d4e62af48",
"/": "32df27fcc1deabdfe8b6951d4e62af48",
"main.dart.js": "e33def284dde2f6e3688e844ecc72f97",
"manifest.json": "9f55eb7cbd5daa172ed7fdf2492cfece",
"splash/img/dark-1x.png": "2a26c3876db77c141c11ab110e39425e",
"splash/img/dark-2x.png": "cb6798842e9ab0064f3d640a46d82ebe",
"splash/img/dark-3x.png": "e0802e56a414cb7da650ea3d92febeca",
"splash/img/dark-4x.png": "3d12920c5cdc3e54b6b110279192ae72",
"splash/img/light-1x.png": "2a26c3876db77c141c11ab110e39425e",
"splash/img/light-2x.png": "cb6798842e9ab0064f3d640a46d82ebe",
"splash/img/light-3x.png": "e0802e56a414cb7da650ea3d92febeca",
"splash/img/light-4x.png": "3d12920c5cdc3e54b6b110279192ae72",
"splash/style.css": "fb3c2d6c539fc360b413b5e67e73936f",
"version.json": "aeabc382a1c1cad93dc3d249b127d9e6"};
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
