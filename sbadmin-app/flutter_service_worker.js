'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "7e6600273ae789e69ee7e0476f1f996c",
"assets/AssetManifest.bin.json": "df9fffdcedf061018e3238b128b85e84",
"assets/AssetManifest.json": "7a5ad8613d49221777e453b7d5e77e54",
"assets/assets/files/loading_indicator.json": "39835b3ab7c12acadfea67eb4ee44b89",
"assets/assets/fonts/Cairo/Cairo-Bold.ttf": "a14c20325bb25764f63bcfbc076e9201",
"assets/assets/fonts/Cairo/Cairo-Light.ttf": "b1d698b7e08cb6888f7822413532cc66",
"assets/assets/fonts/Cairo/Cairo-Regular.ttf": "e793edb57aaf4d59ac9e943cbf091937",
"assets/assets/fonts/Cairo/Cairo-SemiBold.ttf": "47622f2d4b9fbf054502c6b7c8680a16",
"assets/assets/fonts/Lato/Lato-Black.ttf": "77d353744697c77955f9bacc7f3ed90a",
"assets/assets/fonts/Lato/Lato-Bold.ttf": "44dfe8cc676882243911a3197a50169e",
"assets/assets/fonts/Lato/Lato-Light.ttf": "5b761f2d1e4259ea6ac7ab3ebf7f3c49",
"assets/assets/fonts/Lato/Lato-Regular.ttf": "7f690e503a254e0b8349aec0177e07aa",
"assets/assets/img/add_image.png": "90459980432a2c534f93978b068793c2",
"assets/assets/img/add_order.png": "0886d0f4400f10bf58b34d0cf3609486",
"assets/assets/img/alarm.png": "489cb06e5a3f56161d0acae3eebd9323",
"assets/assets/img/back.png": "c342dce6e5e92cb3bc09d59e1a340ca2",
"assets/assets/img/chat.png": "7ecfd3f1d4e8d8dc4fd42f43ad9c4407",
"assets/assets/img/checked.png": "51b42b5ebe1a92b79e838ff28bf68a2e",
"assets/assets/img/check_mark.png": "1466281417e7844c31ca6e2e86f76f67",
"assets/assets/img/cil_restaurant.png": "7ee3e69c893c22d434e0c9617c2c7b97",
"assets/assets/img/close_square.png": "55b96a0ee31e3e608c7a11f833f6f482",
"assets/assets/img/coin.png": "c6c2e897e31b258293608a81bb8439a6",
"assets/assets/img/confirm.png": "fd3bde6ba2d10e5395ad7ed2fdf76231",
"assets/assets/img/decrease.png": "d9ac775699a7d31ab82c1343ff4ba048",
"assets/assets/img/delivery_box.png": "2f7f137904222eb5dee598004fd6a7bf",
"assets/assets/img/delivery_guy.png": "0e7a780997cc980f94843974e5a123c8",
"assets/assets/img/destination_address.png": "a75e5afaec22faa715b60777c9cb6d88",
"assets/assets/img/earth.png": "3a465e1348726834da710a7c39bac69b",
"assets/assets/img/error.png": "120cc167873e0b66cfa56c1d7d5431d6",
"assets/assets/img/exit.png": "3402e5a27f976dba0d8c0e325456eec2",
"assets/assets/img/iconly_two_tone_arrow_down_circle.png": "9d1a5ac7de90cfb69a2a5ff970c9b831",
"assets/assets/img/iconly_two_tone_arrow_up_circle.png": "135006701caf4c037d3010c58dcc5335",
"assets/assets/img/iconly_two_tone_buy.png": "252f0834791b2c2c9bb6ebf192fb9501",
"assets/assets/img/iconly_two_tone_call.png": "6ff2a0f34bec6461c58687be247c31d7",
"assets/assets/img/iconly_two_tone_discount.png": "42ae17b5644d3e0a8d9cf404ecd761fa",
"assets/assets/img/iconly_two_tone_discovery.png": "b9fdb7886b1c21bc7c10ea74256a36ac",
"assets/assets/img/iconly_two_tone_edit.png": "a24d14759a93a5e82a355c3784b04c46",
"assets/assets/img/iconly_two_tone_location.png": "4ffce3b0f6d5e673d1286873b927ecfc",
"assets/assets/img/iconly_two_tone_message.png": "45b29d451305f68307fe68d79d9d83d8",
"assets/assets/img/iconly_two_tone_tick_square.png": "9970b3c44a1b2f1b6814216b9ac0c218",
"assets/assets/img/increase.png": "6b46a9020ae1df274bd644224f9eb4f2",
"assets/assets/img/information.png": "90b4b71db23dd2b4b9de8eaf3b0393f2",
"assets/assets/img/invisible.png": "702f70b54258600c6bf3512c385343d4",
"assets/assets/img/lock.png": "310c295382028773c3dda827497e6317",
"assets/assets/img/logo.png": "db8b5c3072ee8456d1909e28c30bf291",
"assets/assets/img/money.png": "cf55c712f8d51dacebadf792778306af",
"assets/assets/img/notification.png": "18a2495ca85b1349d0b23c25f8042a28",
"assets/assets/img/not_found.png": "8f45d1e01ac7db094b1cbfc121235760",
"assets/assets/img/no_wifi.png": "dfb1849a0392bea39f891dea5a28e0f8",
"assets/assets/img/physical_mobile.png": "c2c0977bbd0aaca957a7d93a256253e3",
"assets/assets/img/pin.png": "eac552f32d6797b0e18f7d5819340603",
"assets/assets/img/points.png": "07fec3cd3285d12a31c559f80f79ffb7",
"assets/assets/img/post.png": "74feb2ed15e64ed6177d67bf390adaf5",
"assets/assets/img/profile.png": "29479ba0435741580ca9f4a467be6207",
"assets/assets/img/profile_wallet_icon.png": "8fc2a7ac244c0c682bdb261c0320f4a0",
"assets/assets/img/quick_order.png": "1632f04e3bafc671b89ced45d130e595",
"assets/assets/img/refresh.png": "b31992b69aa03e1353f0c50e30d620ad",
"assets/assets/img/scooter.png": "8843229f2c2ac8443ca4bace9390d9b8",
"assets/assets/img/search.png": "d57d93fbfdee7235adbbf2fd8e323531",
"assets/assets/img/sharing.png": "217f86cb339843e433331995451339f3",
"assets/assets/img/shopping_basket.png": "4f7834bd75c5315f9f0fbb712299098c",
"assets/assets/img/shopping_cart.png": "56206505b473c3166155a474b2285a3c",
"assets/assets/img/source_address.png": "520f83d7bbcf497aae1c68cc98ae7b13",
"assets/assets/img/super_services_order.png": "2b0fbbe569f8a8cd194ab081f0ad5887",
"assets/assets/img/username.png": "616fa1cfc0657c9ecd6fcd7d7e65031e",
"assets/assets/img/user_placeholder.png": "616fcc9ddf4239162b015afc00c52364",
"assets/assets/img/user_transactions_icon.png": "3b73b4c17e28aab9c4865af9d9e6d609",
"assets/assets/img/visibility.png": "da594bbb81f4ce3f39365173cf9e4607",
"assets/assets/img/wallet_icon.png": "80eb4c24c6b44a5d28c821fab406b036",
"assets/FontManifest.json": "0b11122cca6032f43fa018a6c42d74e7",
"assets/fonts/MaterialIcons-Regular.otf": "77f2dafc230a05675470332314469217",
"assets/NOTICES": "37de5bdd1e9f97bc7996cc29ce9251de",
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
"demo/admin.png": "da76e47a66e16f8e2fd3419402a4e4ae",
"demo/captain-1.png": "e95b385426cbaab7208a3c0f4c8be576",
"demo/captain-2.png": "ca9466aeae2c226484973189d7582e34",
"demo/captain-3.png": "35ed0a31307ddcad3d6ba609bab14abb",
"demo/captain-4.png": "c56c1e5274557e986ae43787e2f2ba21",
"demo/customer-1.png": "3c76e3f3e04321ea76d49aacb3947d4b",
"demo/customer-2.png": "891db0646c63e33c5d4ea5d9d74b6093",
"demo/customer-3.png": "46270bcb9652c852e159302666b8a542",
"demo/customer-4.png": "1575d5f36bf56cd1dcd212262435ac28",
"demo/invoice.png": "4e8b8fb9ee0b13e97b524d93dd164c47",
"demo/p-1.png": "7c6c17becf9839e40ce2f3242a2df52a",
"demo/p-10.png": "ea737a96d430feebbc8bfa7dac512e9a",
"demo/p-11.png": "f15c9e10cf6bbe377fb36584855c77b4",
"demo/p-1101.png": "f467318899eebf79c82a8ae961217847",
"demo/p-1102.png": "51addbc20e6ab6630f9c0bf279dde897",
"demo/p-1103.png": "ed21b062729914e011d79a3570d16bfb",
"demo/p-1104.png": "6c51eebdf6c74b505cbf15e8c192c5c5",
"demo/p-1105.png": "f3c615097bc96c616482fd219ff22b3b",
"demo/p-1106.png": "510e63a2dad430f4ed45c59c316da880",
"demo/p-12.png": "409d26187e9cb92681d7e31de244da84",
"demo/p-1201.png": "e27a74d1e47ee4dba6322b15e9608195",
"demo/p-1202.png": "5c86f1a719fff5080d04dc332539b319",
"demo/p-1203.png": "e4b1e1b2250c77d50ad0f274da7e676d",
"demo/p-1204.png": "34fb4b6a8dd358a305735da8d8a21f8d",
"demo/p-13.png": "a02138932973af77b02bfc8a5dc6e0a8",
"demo/p-1301.png": "0f6c1ab5210a843431cc3ec8d1161f3e",
"demo/p-1302.png": "bc8f47ca5e93d2ff6702e1755834d400",
"demo/p-1303.png": "f47836a01b3350a3499729e20b3feb14",
"demo/p-14.png": "f0c0bb73a66e6231be63aea9cef29d78",
"demo/p-15.png": "4aee67c13bcd811e5dfa54355015742f",
"demo/p-16.png": "d3bdbd12176c5d76f69d7860deff8933",
"demo/p-17.png": "c27990921f5f9e3feb5d6a010f0baa8f",
"demo/p-18.png": "7e624d2b145898897071782ca57d0d50",
"demo/p-19.png": "510e63a2dad430f4ed45c59c316da880",
"demo/p-2.png": "a535cf323bb53e7a090251e08158a0f6",
"demo/p-20.png": "eeaee29fa9d932455493d65361db3eb0",
"demo/p-21.png": "ce5fd9accc5471c52964605fc7203f8a",
"demo/p-22.png": "5581f46b4bf9d4a305fdc3a2a9a985cb",
"demo/p-3.png": "af9451565a11d6d7d05018c5329e815e",
"demo/p-4.png": "14aa868f3192310f05ae17ba923e3f7a",
"demo/p-5.png": "f661fa129754b27981d8fe3efb4c2936",
"demo/p-6.png": "6466b01bd60c3099e3352de41f9d760c",
"demo/p-7.png": "7933f3340ceb602729e315fcff505f1a",
"demo/p-8.png": "be94f693fcfadeef9253f076cf8260f9",
"demo/p-9.png": "804459c2461977df6ef8566d87e3436e",
"demo/quick-order-list.png": "a630e6d76875267fcf4f1b1e3d49015c",
"demo/vendor-111.png": "4bd6341df42ee346248ed386060f20a2",
"demo/vendor-121.png": "701601ba9dbb893b5f2231e6d6bf17d1",
"demo/vendor-131.png": "bb99ad8136d7b9505849d2d4c2af252a",
"demo/zad-logo.png": "5351fb97801813daa4fb09b725204d7c",
"favicon.png": "ef4541aecdc6a4fddb36d416ecaeb31e",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "3e1d5b0178a2e06a96bc5efc3378b855",
"icons/Icon-192.png": "1b73fa715c049ae2e15133a1dc94f852",
"icons/Icon-512.png": "f203cde63e336afb0b65a2ebf842f2a4",
"icons/Icon-maskable-192.png": "1b73fa715c049ae2e15133a1dc94f852",
"icons/Icon-maskable-512.png": "f203cde63e336afb0b65a2ebf842f2a4",
"index.html": "222e52313a5a92683d64b8868be72e7c",
"/": "222e52313a5a92683d64b8868be72e7c",
"main.dart.js": "9c68208d666f8d77081342d072ac340c",
"manifest.json": "74a09fdc61d5f66b911abca43ad3a8dc",
"splash/style.css": "fef2ad7d050af8eaa23d1e6e3519048e",
"version.json": "16853808d64102da54655a514809938b"};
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
