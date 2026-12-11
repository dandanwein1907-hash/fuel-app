const CACHE = 'fuel-mxirub3t';
const SHELL = ['/fuel-app/', '/fuel-app/index.html', ...["/fuel-app/_expo/static/js/web/[id]-89294143b251219751a1ac57b55b7b6c.js","/fuel-app/_expo/static/js/web/__common-4843582b65a1a5b2b2e811dedc7a72c4.js","/fuel-app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/fuel-app/_expo/static/js/web/_layout-a874bf710be4d6bd0088dac23c7e99e8.js","/fuel-app/_expo/static/js/web/_layout-babfdb34bc682f81be22a9dcf9ddf872.js","/fuel-app/_expo/static/js/web/add-2ea1394dd176bfd126229043450fb6a8.js","/fuel-app/_expo/static/js/web/cook-6440fd0353ee9306fab312f8158b28e5.js","/fuel-app/_expo/static/js/web/entry-b4ab9f6dd99b019d6afd4b9338dc9b68.js","/fuel-app/_expo/static/js/web/index-4818071feb17a3fbc93ebee518234dba.js","/fuel-app/_expo/static/js/web/onboarding-66d46362788a4703957983edce695a72.js","/fuel-app/_expo/static/js/web/pantry-de666e05ce8a9ca503596814ef53d37a.js","/fuel-app/_expo/static/js/web/profile-b958eb1c520ae96960e2e63fdcb93be7.js","/fuel-app/_expo/static/js/web/scan-d046417b3cd8d394282f7e5ae3cfc18a.js","/fuel-app/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","/fuel-app/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/fuel-app/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/fuel-app/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/fuel-app/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/fuel-app/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/fuel-app/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/fuel-app/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/fuel-app/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/fuel-app/favicon.ico","/fuel-app/icons/apple-touch-icon.png","/fuel-app/icons/icon-192.png","/fuel-app/icons/icon-512.png","/fuel-app/icons/maskable-512.png"]];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('fuel-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
async function fromCacheOrNet(req) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.type === 'basic') (await caches.open(CACHE)).put(req, res.clone());
  return res;
}
async function shell(req) {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(CACHE)).put('/fuel-app/index.html', res.clone());
    return res;
  } catch {
    return (await caches.match('/fuel-app/index.html')) || Response.error();
  }
}
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(e.request.mode === 'navigate' ? shell(e.request) : fromCacheOrNet(e.request));
});
