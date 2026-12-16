'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "f5319ee973fadb939926081fb1f08af9",
"assets/AssetManifest.bin.json": "409672807d46b10e3b96752ca90226c6",
"assets/AssetManifest.json": "6a86d2756cf7b0b4c21e7f0871239641",
"assets/assets/fonts/Urbanist-Bold.ttf": "f1be12677cd5a989d8851a7743ea9b9e",
"assets/assets/fonts/Urbanist-Italic.ttf": "084ad816a6147735aca1a8a677525d66",
"assets/assets/fonts/Urbanist-Medium.ttf": "b772c045777ba8193439cd080d580285",
"assets/assets/fonts/Urbanist-Regular.ttf": "40b401cd8b8d6dc564119975375d0111",
"assets/assets/fonts/Urbanist-SemiBold.ttf": "16d11400b6baf3bbc6d192ef4e4c2bf3",
"assets/assets/images/about.svg": "bf67f648be7c0e24ef7288f07f64cfb4",
"assets/assets/images/attendance.svg": "bcf5ca65aac564da0ab43773580dd9c9",
"assets/assets/images/billing.svg": "5798fd674ad2696b3cd564656fc8bee1",
"assets/assets/images/calendar.svg": "78268a410b70b66442f7e94c58df13da",
"assets/assets/images/camera.svg": "c64ac5b6b0294bd454c32d67233d7650",
"assets/assets/images/class.jpg": "b7d5996570e0f9a3adef6919b7ca833e",
"assets/assets/images/clock.svg": "287412cc9b3042c431939ac6852f9604",
"assets/assets/images/coach.png": "2f5d06919dac1d76347f2057ad1597ad",
"assets/assets/images/contact.svg": "39a5f75d3c74771a48a633c2e6925b05",
"assets/assets/images/document.svg": "a3f12db6774ac09d07023edfcbb10485",
"assets/assets/images/dumbbell.svg": "6f9bea5bd4d69b43411ccec222c0b9b1",
"assets/assets/images/edit.svg": "d79fb2d389156c13aa505e44d4c3d819",
"assets/assets/images/event.jpg": "a017b05c3aa6d215c166ee5e0941181f",
"assets/assets/images/event.png": "7219a2cd9f7c59a0cbf50385ff89be61",
"assets/assets/images/facebook.svg": "f2e2a8d81b92e472a893fb11baafb4d7",
"assets/assets/images/forward.svg": "c7b0681a5991ba69fe1c11f62a0224c8",
"assets/assets/images/freezing.svg": "e28882951c8e71b3c1c99a8792f8aad7",
"assets/assets/images/gallery.svg": "d0698522ec4c4855b4ca3f1f60b888af",
"assets/assets/images/home.svg": "f9ec6da125b439702c294ba13f085b7e",
"assets/assets/images/icon.png": "9a933e538f7fd53f146cfe576c0e091f",
"assets/assets/images/inbody.svg": "87d86bfec3197d4f7cd053abd7eb72ee",
"assets/assets/images/Instagram.svg": "b97c41be3968cafa6e61bcfa9a6bea06",
"assets/assets/images/iPhone1.png": "d57b50001de7cece2bf39c8bb81ba169",
"assets/assets/images/iPhone2.png": "f72f359c74b5a56b72152b89f1eb7c10",
"assets/assets/images/ladies.svg": "e17f6036dd558c4992717843f6b47836",
"assets/assets/images/location.svg": "f3e8ea0b8b17a32c6b48d3d49bd524e8",
"assets/assets/images/lock.svg": "e920e0df7c01e22d71c04e26fb5b9996",
"assets/assets/images/logo.png": "0d913ed22166b54678823ec4744c6bed",
"assets/assets/images/logout.svg": "c1ad7e5addac4edc1281ae7e258dce02",
"assets/assets/images/logout_icon.svg": "282a5b06ade9bb327367500d795b4d18",
"assets/assets/images/mail-icon.svg": "bf07f847c470476f56d7e6aec24daaab",
"assets/assets/images/mail.svg": "0e7bb62dff0b7ea9aaa49dbbcd7688c7",
"assets/assets/images/membership.svg": "2ad7401348298075a00a6e52cd35f46f",
"assets/assets/images/mixed.svg": "54bd29552add96b87c91c4e168f4f534",
"assets/assets/images/more.svg": "46fbd08a77574e62cfa2a39921d2b307",
"assets/assets/images/news.svg": "1bc385eab124a52e996a64f3439e371b",
"assets/assets/images/next_arrow.svg": "c96408a7260cca9c6ac72005fdef19aa",
"assets/assets/images/notification.svg": "072d322ac82f08ff53aa30ea23b2ec39",
"assets/assets/images/nutrition.svg": "d80e60c2c47cc6d686fb53ce314aea2f",
"assets/assets/images/onboarding1.jpg": "d78659ff56b1800ff781f8d6682dbe8b",
"assets/assets/images/paid.svg": "dcf988dfe9e943faf06b876bebcfaa15",
"assets/assets/images/phone-icon.svg": "d531aea904aa4934f038207e9a5283ca",
"assets/assets/images/phone.svg": "4d2c881215459713b3fa40a350b9902c",
"assets/assets/images/profile.jpg": "2f22341efe3dd99a248237723bd6a33c",
"assets/assets/images/profile.svg": "1c1f69a32519a95282eaed8113ad202b",
"assets/assets/images/pt.svg": "f8dca1a815193a46c93f48c39ae1429c",
"assets/assets/images/search.svg": "08ee60cd545247cba2ed8ecd014d2206",
"assets/assets/images/success.svg": "e2c5d810224d52a571f0516bd3894758",
"assets/assets/images/terms.svg": "70a7cd79a9ed9414a18a3f269940d841",
"assets/assets/images/trainers.svg": "717f59d05031b90b475551770c09a85d",
"assets/assets/images/user-circle.svg": "de099515050e10ef191238c2ef71d7e0",
"assets/assets/images/user.svg": "eaaa5cb122daa875ff18bf88d9b7ec50",
"assets/assets/images/Vector.svg": "c64ac5b6b0294bd454c32d67233d7650",
"assets/assets/images/WhatsApp.svg": "d889332d1b98d6aaefb9c6a3f64a1ff3",
"assets/FontManifest.json": "0fe78a5f945dfcb052feae0218d13346",
"assets/fonts/MaterialIcons-Regular.otf": "6c8cbac76016a9d815cbf200cd25530d",
"assets/NOTICES": "b7834383aa6e6f395b9a75137645cd10",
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
"demo/avatar-1.png": "22c3f0885425c8946537a389c8c49cb8",
"demo/avatar-2.png": "fe89e3c721d927325d1633f2626c6f23",
"demo/avatar-3.png": "e2445055ca8cdbbebf5949c6931e33a8",
"demo/avatar-4.png": "26bd793f09c268171164825ca3bc2772",
"demo/avatar-5.png": "c4fc7187c4f427b535fae404b4e4ed24",
"demo/avatar-6.png": "2e65a4e98e512321193428ab0795287b",
"demo/avatar-7.png": "3e071a2e68e55b4efbaa931cfe4f826e",
"demo/avatar-8.png": "56f088a1691e7e9704b74969519a1c69",
"demo/avatar-9.png": "87a0486720dc6b87fb94bea6ad7d5e53",
"demo/class-1.png": "9f6bd4f74ffa8dc92c04b9dcabdf4a4d",
"demo/class-2.png": "9bee92584044b4e8e9a631b0cbd17cc7",
"demo/class-3.png": "da2998392d5b4b6d219e2e114f4482a8",
"demo/class-4.png": "d57dbce0209fe3fcf4569924cc8fee50",
"demo/class-5.png": "46cb9bbb7bf6283d275e836f09c31e6e",
"demo/class-6.png": "9852789bb6e00e85087f409e3c8f8e0a",
"demo/event-1.png": "b14c7f4e4c16299b2d1e41d5464f2971",
"demo/event-2.png": "adc074d575d277d712075933f192cf49",
"demo/event-3.png": "56a29d3293d77e60fafa789e71f57d1f",
"demo/event-4.png": "cb8ccb9362cc47f501f7513dfad0ed7b",
"demo/event-5.png": "2b40e486aa36a1f26d04a791ed75c655",
"demo/exercise-1.png": "c5f5d73e4e14cfeeeb7910aade20c314",
"demo/exercise-2.png": "342d82aad340c1781664eace8a1a38c3",
"demo/exercise-3.png": "f983a397ef740059e3494daff68410a2",
"demo/exercise-4.png": "cc2720a48538104c91ee0901a8f7f57b",
"demo/exercise-5.png": "7e63d1c45da8c17597a5387ac26696c8",
"demo/gallery-1.png": "a6476b0e4ab5d57530c031aebee0ac0d",
"demo/gallery-2.png": "79e00ad7c0f774943da856c7bb20c14a",
"demo/gallery-3.png": "cbc83ede08cc2989529474fc376e1f42",
"demo/gallery-4.png": "b8c447fd521a6b6def8eeb26e7ac3c23",
"demo/gallery-5.png": "d83d6f625c0605ec6c611cab212c4a80",
"demo/gallery-6.png": "70f43631247d9d7c335db039d00efb1f",
"demo/gallery-7.png": "5bce5311fa886a8cf897b55b3a9643ba",
"demo/gallery-8.png": "9e0ac59a6f4ce362ebb0992bd206f9d1",
"demo/news-1.png": "4a614d3df6fbbeb9409a302de08b8a9f",
"demo/news-2.png": "6bbae26675f0d2092e230c273066785f",
"demo/news-3.png": "e35a98c84ea39d3c0587afbe7684a421",
"demo/news-4.png": "f94c9da616e0ec777e96027ab83f7145",
"demo/nutrition-1.png": "891d2ce8c43454f7432a22bc8e2960c5",
"demo/nutrition-2.png": "5131f1fd265af0541daac733568409a8",
"demo/nutrition-3.png": "06146424d30a5095fb9bc25ccf1602b0",
"demo/story-1.png": "ef01229bfa8e4b6661f9c15925a7e127",
"demo/story-2.png": "917a4f5a9ca87c5f05320c8e84502f24",
"demo/story-3.png": "618b66a16cc90e480b652db54905e9f6",
"demo/story-4.png": "70894d9e809d278a993e91d6078a9be1",
"demo/story-5.png": "26725419a9e7ab9e2153e305aaed6e83",
"demo/story-6.png": "b80ad29bc734228a762bcec58eeef435",
"demo/story-7.png": "3310d5d24ba8e05121669646cef0fbfe",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "a9ee1b7e9052d0e6d66102e0b0eab6d6",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "2d4385a70438c18d9c95c5ab947cd7cb",
"/": "2d4385a70438c18d9c95c5ab947cd7cb",
"main.dart.js": "0f24a5aabbbf394cea82567901222373",
"manifest.json": "76b194c6b05b3e225fc9a7dca58e0208",
"version.json": "7d7c0a987aeae4bc1425da0d4bd01cd9"};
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
