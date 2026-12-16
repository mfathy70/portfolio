'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "d479ffe0afe8f7b04e600523aa6f05d9",
"assets/AssetManifest.bin.json": "60704da840fd54aa7e512a049581271d",
"assets/AssetManifest.json": "b219f30120d8c36215652dd077c5c88b",
"assets/assets/fonts/Almarai-Bold.ttf": "1c7b8f3e50a7ca693dc27d3f1314167f",
"assets/assets/fonts/Almarai-ExtraBold.ttf": "5270f5e7ab01259e282604276871946f",
"assets/assets/fonts/Almarai-Light.ttf": "5b0dec05feae02fef51afd517af94d4c",
"assets/assets/fonts/Almarai-Regular.ttf": "4fcf563640cefe40b7474aec4f966c0a",
"assets/assets/icons/announcement.svg": "f50478117e8f272ede01fa93f662ed28",
"assets/assets/icons/arrow_back.svg": "f15d97b501c47ec3364e915bb501352a",
"assets/assets/icons/back.svg": "560116752bef5250c38c0d8ef99850d2",
"assets/assets/icons/bell.svg": "0f605edd4cd68c4cc08b06e161f49904",
"assets/assets/icons/bin.svg": "a50b25ed4cd36749de82f4a3544ac39e",
"assets/assets/icons/bottom.svg": "0fa692c0d7346f06f4e2d72037b69deb",
"assets/assets/icons/calendar.svg": "cbea5921c462bfe09fd23ddf9c9c90d6",
"assets/assets/icons/calendar2.svg": "1f60b5f53f24eaf9e8f433000165b2a0",
"assets/assets/icons/clock.svg": "ad980e377d6bf6e6ecc00feeb1d055b9",
"assets/assets/icons/close.svg": "b351eb6890d7c5520587836216b89f75",
"assets/assets/icons/copy.svg": "eb9170f650846060fe339ff635df9eda",
"assets/assets/icons/credit-card.svg": "689ed74fd05f4e8c95093cd4b7a0d37e",
"assets/assets/icons/delete-user.svg": "8cfd70153835d08b2d9cd922a95844b3",
"assets/assets/icons/delete.svg": "3b42f0d2b65720064a9cea9ce8532fa7",
"assets/assets/icons/desc.svg": "abd5c86943d42649886f749c88a15757",
"assets/assets/icons/document.svg": "4d852a7f20a4cf3eb3bd400d6a776d6f",
"assets/assets/icons/donate.svg": "0ddf7d07bb0b7b0c87e9eb9d00274597",
"assets/assets/icons/dots.svg": "b83673dea4ae9d5c6004aa1ad4e290ca",
"assets/assets/icons/download-report.svg": "4dee9c374d62ce75f6115c2a48b9fee9",
"assets/assets/icons/download.svg": "131be9282072e411c65d680a8f12776b",
"assets/assets/icons/end-of-voting.svg": "bddd348298808e5f369a9e3582a00ed9",
"assets/assets/icons/file.svg": "dfa7112e7de9dee4ddc8aee48bc0277a",
"assets/assets/icons/file_upload.svg": "d0238c6ec7f4c80b6409cc672ab4fb01",
"assets/assets/icons/fingerprint.svg": "1b2dfd35ffc01023e98d1c96218bcda0",
"assets/assets/icons/fingerprint2.svg": "d08db5a81052d448a837c0fbd7232b8d",
"assets/assets/icons/forward.svg": "528a2b68c94e912e25f31e14c1aff861",
"assets/assets/icons/history.svg": "fe1470399e4fad29fed4140e837505f3",
"assets/assets/icons/home.svg": "b2d81014721a58abb38952f5f3546b50",
"assets/assets/icons/logo-H.svg": "50fc2b8000ab21aac704b3697f946d1e",
"assets/assets/icons/logo.svg": "c045b2dd8ca7c495c6adefff877d6327",
"assets/assets/icons/logout.svg": "db318c38e75dad2fc501e443c5c6e4f3",
"assets/assets/icons/master_card.svg": "7a3aafd17558c969099ea9ca60c573b3",
"assets/assets/icons/megaphone.svg": "b1f14730692726fe9abaa1ec3228205b",
"assets/assets/icons/membership-logo.svg": "a699c6e2da2f5a0abcbf73b000bcd35c",
"assets/assets/icons/membership.svg": "582b8ad50a29b6aa452120d7c0318e16",
"assets/assets/icons/new-sub.svg": "768bc342c9939b99057a46e38329aca0",
"assets/assets/icons/no-announcements.svg": "5c6d15e6954927206c3527d714963231",
"assets/assets/icons/no-cards.svg": "2b1a78796d22c97f756a3577315e21e5",
"assets/assets/icons/no-reports.svg": "f4d0905e431d9b74a0ee9e38361aa978",
"assets/assets/icons/no-sectors.svg": "f9a843a0fc917aab33eb5b54223185c2",
"assets/assets/icons/no-sub.svg": "12e91e0a486ac6a8abce13e231f87e13",
"assets/assets/icons/no-transactions.svg": "510a2b377aa58921bdad02893200457d",
"assets/assets/icons/no-votes.svg": "fe49e037c69fb57df68ca210b2caaaa0",
"assets/assets/icons/no_notifications.svg": "f93e5e78f374adddd563bf7423449ca3",
"assets/assets/icons/no_tickets.svg": "e52f402790fc2900d512aba7846b2db3",
"assets/assets/icons/otp.svg": "e0ac84db56e610c8f259091c1824b03a",
"assets/assets/icons/pie-chart.svg": "5a0831662b10d0f9ce4aab9d563aa141",
"assets/assets/icons/profile.svg": "4e76b8aa6f2430b23eac1cf80ef0ec39",
"assets/assets/icons/qr.svg": "eb222821a1a119a1d20620775e30db83",
"assets/assets/icons/reply.svg": "051ca4736645163e0dd8d18597e7810a",
"assets/assets/icons/report-icon.svg": "d5ff55250c86a5bfe505bfe9de69dbd2",
"assets/assets/icons/reports.svg": "e5dddff4f3e7a3bdd8c688517ce8778b",
"assets/assets/icons/return-rate.svg": "557d405ac8c960e134f9edd857c5b467",
"assets/assets/icons/return.svg": "334a6b2c1e872aed1dd5c39ba73c4127",
"assets/assets/icons/SAR.svg": "f931edda2e72755658e4a075c9e38a4f",
"assets/assets/icons/save-card.svg": "1bd71cb000eb6c39f7f4c48e74dcded8",
"assets/assets/icons/save-img.svg": "0bb794e105d0eda1d4eb7b79c52fe481",
"assets/assets/icons/save.svg": "c9e1d21504972b8c33d81a4e4d4cb6e8",
"assets/assets/icons/section-title.svg": "6f3b19b7cf60fe9810029cee747fdf12",
"assets/assets/icons/select-company.svg": "674c1b312fd4e6d134da70f5024af987",
"assets/assets/icons/setting.svg": "61009c24b7b157baac180fae15604c50",
"assets/assets/icons/subject.svg": "d63340cca6bf0ee43da69ffe1cdd181a",
"assets/assets/icons/terms.svg": "476327d602805c6c325af6a22cb02d44",
"assets/assets/icons/ticket.svg": "126126f4375ae54d82667bd239f59b6e",
"assets/assets/icons/total-money.svg": "d0dc896af37ad24048eace0b7bc1e335",
"assets/assets/icons/transfer.svg": "8da7fa0ee16d3fc45c3e1af815c0c6b6",
"assets/assets/icons/types.svg": "52d9b51e2e8f8732f44585195e02770d",
"assets/assets/icons/uploadLogo.svg": "fd1da146139ff96683a5673083ed3baa",
"assets/assets/icons/view.svg": "1f5fc39507470ae97108da07cbcd3509",
"assets/assets/icons/visa.svg": "6069a89d758aa23bf2e3d765b9a4f810",
"assets/assets/icons/vote.svg": "962ba3ed3e800cfd96775506c0b900a0",
"assets/assets/images/donation-bg.png": "1aba485d7bc2c998b18ba8981aceae54",
"assets/assets/images/logo.png": "68bf50405d06425088ac0079b10685fa",
"assets/assets/images/membership-active.png": "1aba485d7bc2c998b18ba8981aceae54",
"assets/assets/images/pattern.png": "ce8127fd11c3a37d19ff0beb7d9e0783",
"assets/assets/images/profile.png": "784ce0542a6b5f3bf9c9bde09e844df5",
"assets/assets/images/styling.gif": "13e290ce87f1d8e5acf3118979a934c4",
"assets/assets/translation/ar.json": "8d417c9905478818d7ee799a0f1617ac",
"assets/assets/translation/en.json": "f7253705d8c782e33ba28c5dd1519b03",
"assets/FontManifest.json": "b7606bc8c4f3e1acc0d4bf3ce95405cf",
"assets/fonts/MaterialIcons-Regular.otf": "e5b574a9a4177d98fb4dc1760060c0ce",
"assets/NOTICES": "599a274868e6b861ecb59b0bf78d767d",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_credit_card/font/halter.ttf": "4e081134892cd40793ffe67fdc3bed4e",
"assets/packages/flutter_credit_card/icons/amex.png": "f75cabd609ccde52dfc6eef7b515c547",
"assets/packages/flutter_credit_card/icons/chip.png": "5728d5ac34dbb1feac78ebfded493d69",
"assets/packages/flutter_credit_card/icons/discover.png": "62ea19837dd4902e0ae26249afe36f94",
"assets/packages/flutter_credit_card/icons/elo.png": "ffd639816704b9f20b73815590c67791",
"assets/packages/flutter_credit_card/icons/hipercard.png": "921660ec64a89da50a7c82e89d56bac9",
"assets/packages/flutter_credit_card/icons/mastercard.png": "7e386dc6c169e7164bd6f88bffb733c7",
"assets/packages/flutter_credit_card/icons/mir.png": "c87d1479c2784a534751238167b254b5",
"assets/packages/flutter_credit_card/icons/rupay.png": "a10fbeeae8d386ee3623e6160133b8a8",
"assets/packages/flutter_credit_card/icons/unionpay.png": "87176915b4abdb3fcc138d23e4c8a58a",
"assets/packages/flutter_credit_card/icons/visa.png": "f6301ad368219611958eff9bb815abfe",
"assets/packages/syncfusion_flutter_datagrid/assets/font/FilterIcon.ttf": "c17d858d09fb1c596ef0adbf08872086",
"assets/packages/syncfusion_flutter_datagrid/assets/font/UnsortIcon.ttf": "6d8ab59254a120b76bf53f167e809470",
"assets/packages/syncfusion_flutter_pdfviewer/assets/fonts/RobotoMono-Regular.ttf": "5b04fdfec4c8c36e8ca574e40b7148bb",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/highlight.png": "2aecc31aaa39ad43c978f209962a985c",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/squiggly.png": "68960bf4e16479abb83841e54e1ae6f4",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/strikethrough.png": "72e2d23b4cdd8a9e5e9cadadf0f05a3f",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/underline.png": "59886133294dd6587b0beeac054b2ca3",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/highlight.png": "2fbda47037f7c99871891ca5e57e030b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/squiggly.png": "9894ce549037670d25d2c786036b810b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/strikethrough.png": "26f6729eee851adb4b598e3470e73983",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/underline.png": "a98ff6a28215341f764f96d627a5d0f5",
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
"demo/avatar.png": "422307974d29ac267fce170d8a489b74",
"demo/banner-1.png": "0d87253c1cadfa59e899999f6dc97731",
"demo/banner-2.png": "2c8fcebd1bdd872c7fa9e5df8117e87e",
"demo/banner-3.png": "2940e6eb2b595c01ed89ce87a91f2953",
"demo/banner-4.png": "4228130211dec0bb3fa072e1a85aa37d",
"demo/company-1.png": "ace99fc82a2e03fb14e5d0214886996a",
"demo/company-2.png": "bb108c6f03cfbe7c82fcba1b15b2b457",
"demo/company-3.png": "5b845394c47ae4a45b2ead7fd01f7bc4",
"demo/receipt.png": "9a4a37db5e2b3fa68082628331750a2c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "94644c62a628c299c8ad28490ea7380e",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "89a8935486cfb279fadf6529aae8ee27",
"/": "89a8935486cfb279fadf6529aae8ee27",
"main.dart.js": "229019ab94e576c651c04159f63f250f",
"manifest.json": "a73e97ef8cb730a3a81adef2927e0912",
"version.json": "ad65cdcfc03ef43b825fc6904e281d50"};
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
