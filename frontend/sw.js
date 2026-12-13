// Gives the app real offline support and reliable "Add to Home Screen"
// eligibility — frontend/manifest.json's icons/theme-color alone don't
// guarantee either without a service worker present.
//
// Network-first with a cache fallback: always tries the network so data
// stays fresh, and only serves a saved copy when that fails (no network,
// or offline). A page load with no exact saved copy falls back to the same
// page saved under any query string, or under its .html name (see
// pageFallback). On the live host every page.html load is redirected, so
// the saved .html copies refresh only when the worker reinstalls: change
// this file (bump CACHE_NAME) on any deploy that changes an HTML page. Bump CACHE_NAME when the app shell's file list
// below changes, so clients pick up the new set instead of serving a stale
// mix of old and new files.
const CACHE_NAME = "tasklocal-shell-v5";

const APP_SHELL = [
  "index.html",
  "login.html",
  "signup.html",
  "listings.html",
  "listing.html",
  "bookings.html",
  // 404.html deliberately excluded: the live host (vercel.json) answers it
  // with a 404 status, which failed the whole install from 2026-09-05 on,
  // and the fetch handler below never serves it.
  "css/styles.css",
  "js/config.js",
  "js/register-sw.js",
  "js/set-manifest-theme.js",
  "js/api.js",
  "js/nav.js",
  "js/utils.js",
  "js/supabaseClient.js",
  "js/demo-users.js",
  "js/page-index.js",
  "js/page-login.js",
  "js/page-signup.js",
  "js/page-listings.js",
  "js/page-listing.js",
  "js/page-bookings.js",
  "data/listings.json",
  "data/bookings.json",
  // data/customers.json deliberately excluded: nothing in frontend/js/ ever
  // fetches it, so precaching it was wasted work at install time.
  "assets/logo.svg",
  "assets/favicon-32.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-192.png",
  "assets/icon-maskable-512.png",
  "manifest.json",
  "manifest-dark.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => Promise.all(APP_SHELL.map((path) => precache(cache, path)))));
  self.skipWaiting();
});

// The live host (vercel.json) redirects "page.html" to "page", and a page
// load refuses a saved response marked as redirected. So each file is saved
// under its own path as a fresh copy without that mark. As with
// cache.addAll, the install still fails if any file cannot be fetched.
async function precache(cache, path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Could not save ${path} for offline use (HTTP ${res.status})`);
  const copy = res.redirected
    ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers })
    : res;
  await cache.put(path, copy);
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Only same-origin GETs: never intercept Supabase auth/RPC calls (a
  // different origin) or any non-GET request — those must always hit the
  // real network so auth state and writes stay correct.
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) {
    return;
  }
  event.respondWith(
    fetch(req)
      .then((res) => {
        // Only cache a genuinely good response. Caching a transient 4xx/5xx
        // here would silently overwrite the last known-good cached copy,
        // and that broken response would then be what a later offline visit
        // gets served by the catch() fallback below — defeating the point
        // of having a fallback at all.
        if (res.ok) {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone));
        }
        return res;
      })
      // Exact saved copy first; a page load then gets pageFallback. Other
      // requests need an exact match.
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? pageFallback(req) : undefined)))
  );
});

// An offline page load with no exact saved copy. First, the same page saved
// under any query string, so listing.html?id=<any listing> is served from
// the precached listing.html (the page reads the id itself) even if that
// listing was never opened online. Then, for the live host's clean
// addresses ("/", "/listings", "/listing?id=..."), the page saved under its
// .html name.
async function pageFallback(req) {
  const sameAnyQuery = await caches.match(req, { ignoreSearch: true });
  if (sameAnyQuery) return sameAnyQuery;
  const { pathname } = new URL(req.url);
  if (pathname === "/") return caches.match("index.html");
  if (!pathname.split("/").pop().includes(".")) return caches.match(pathname.slice(1) + ".html");
  return undefined;
}
