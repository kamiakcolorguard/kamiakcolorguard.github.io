/* Kamiak Color Guard service worker
   Keeps the student pages quick to open from the home screen.
   The staff page is never cached or handled here: requests for it go
   straight to the network, so it always loads fresh and locked. */
const VERSION = "kcg-v3";
const CORE = [
  "/",
  "/index.html",
  "/library.html",
  "/equipment.html",
  "/assets/site.css?v=13",
  "/assets/site.js?v=13",
  "/assets/data.js?v=12",
  "/assets/knight-shield.png",
  "/assets/drill/home.svg",
  "/assets/drill/library.svg",
  "/assets/drill/flag.svg",
  "/assets/icons/icon-192.png"
];

const isStaff = (url) => /\/staff(\.html)?$/i.test(url.pathname) || url.pathname.toLowerCase().includes("staff");

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => caches.open(VERSION))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.filter((r) => isStaff(new URL(r.url))).map((r) => c.delete(r)))))
      .then(() => self.clients.claim())
  );
});

const put = (req, res) => {
  if (res && res.ok && res.type !== "opaque") {
    const copy = res.clone();
    caches.open(VERSION).then((c) => c.put(req, copy));
  }
  return res;
};

/* pages and the video list: try the network first so new links show up right away */
const networkFirst = (req) =>
  fetch(req).then((res) => put(req, res))
    .catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((hit) => hit || caches.match("/index.html")));

/* styles, scripts, images and fonts: answer from cache, refresh in the background */
const staleWhileRevalidate = (req) =>
  caches.match(req).then((hit) => {
    const fresh = fetch(req).then((res) => put(req, res)).catch(() => hit);
    return hit || fresh;
  });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (isStaff(url)) return; // never touch the staff page
    if (req.mode === "navigate" || url.pathname.endsWith("/data.js")) { e.respondWith(networkFirst(req)); return; }
    e.respondWith(staleWhileRevalidate(req));
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(staleWhileRevalidate(req));
  }
  // everything else (YouTube embeds) goes straight to the network
});
