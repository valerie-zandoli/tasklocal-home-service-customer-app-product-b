// Run with: node --test frontend/js/sw.test.mjs
// Unit tests for frontend/sw.js's install and offline fallback. Loads the
// real sw.js into a fake service-worker scope with a fake network and a
// fake cache whose match() follows the Cache API: entries are searched in
// the order they were saved, and ignoreSearch drops the "?..." part from
// both the request and each saved address.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const SOURCE = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const ORIGIN = "http://localhost";
const abs = (path) => new URL(path, ORIGIN + "/").href;
const withoutQuery = (href) => { const u = new URL(href); return u.origin + u.pathname; };

function loadWorker({ saved = [], network = () => Promise.reject(new TypeError("Failed to fetch")) } = {}) {
  const listeners = {};
  const entries = saved.map(([path, body]) => [abs(path), body]);
  const cache = {
    put: async (path, response) => { entries.push([abs(path), response]); },
  };
  const caches = {
    open: async () => cache,
    keys: async () => [],
    delete: async () => true,
    match: async (req, options = {}) => {
      const url = typeof req === "string" ? abs(req) : req.url;
      const want = options.ignoreSearch ? withoutQuery(url) : url;
      const hit = entries.find(([href]) => (options.ignoreSearch ? withoutQuery(href) : href) === want);
      return hit ? hit[1] : undefined;
    },
  };
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type, handler) => { listeners[type] = handler; },
    skipWaiting: () => {},
    clients: { claim: async () => {} },
  };
  vm.runInNewContext(SOURCE, { self, caches, fetch: network, URL, Response, console });
  return { listeners, entries };
}

async function answer(listeners, url, mode) {
  let response;
  let responded = false;
  listeners.fetch({ request: { url: abs(url), method: "GET", mode }, respondWith: (p) => { responded = true; response = p; } });
  assert.equal(responded, true, "the fetch handler must answer every same-origin GET");
  return response;
}

async function install(listeners) {
  let done;
  listeners.install({ waitUntil: (p) => { done = p; } });
  return done;
}

test("offline, a listing page never opened online falls back to the saved listing.html", async () => {
  const { listeners } = loadWorker({ saved: [["listing.html", "SAVED listing.html"]] });
  assert.equal(await answer(listeners, "listing.html?id=lst_343432", "navigate"), "SAVED listing.html");
});

test("offline, an exact saved copy of a page wins over one saved under another query", async () => {
  const { listeners } = loadWorker({
    saved: [["listing.html", "INSTALL-TIME listing.html"], ["listing.html?id=lst_343432", "LATER exact copy"]],
  });
  assert.equal(await answer(listeners, "listing.html?id=lst_343432", "navigate"), "LATER exact copy");
});

test("offline, the live host's short page addresses fall back to the page saved under its .html name", async () => {
  const { listeners } = loadWorker({
    saved: [["index.html", "SAVED index.html"], ["listings.html", "SAVED listings.html"], ["listing.html", "SAVED listing.html"]],
  });
  assert.equal(await answer(listeners, "/", "navigate"), "SAVED index.html");
  assert.equal(await answer(listeners, "/listings", "navigate"), "SAVED listings.html");
  assert.equal(await answer(listeners, "/listing?id=lst_343432", "navigate"), "SAVED listing.html");
  assert.equal(await answer(listeners, "/listings", "cors"), undefined, "only page loads get this fallback");
});

test("offline, a saved script or data file is still served when it is not a page load", async () => {
  const { listeners } = loadWorker({ saved: [["js/api.js", "SAVED api.js"]] });
  assert.equal(await answer(listeners, "js/api.js", "cors"), "SAVED api.js");
});

test("offline, a request that is not a page load still needs an exact match, ?query included", async () => {
  const { listeners } = loadWorker({ saved: [["listing.html", "SAVED listing.html"]] });
  assert.equal(await answer(listeners, "listing.html?id=lst_343432", "cors"), undefined);
});

test("install saves a redirected page as a fresh copy without the redirect mark", async () => {
  const network = async (path) => ({
    ok: true,
    status: 200,
    statusText: "OK",
    headers: new Headers({ "content-type": "text/html", "content-security-policy": "default-src 'self'" }),
    redirected: String(path).endsWith(".html"), // the live host sends page.html -> page
    blob: async () => new Blob(["<p>" + path + "</p>"]),
  });
  const { listeners, entries } = loadWorker({ network });
  await install(listeners);
  const login = entries.find(([href]) => href === abs("login.html"))[1];
  assert.equal(login.redirected, false);
  assert.equal(login.status, 200);
  assert.equal(login.headers.get("content-security-policy"), "default-src 'self'", "security headers are kept");
  assert.equal(await login.text(), "<p>login.html</p>");
  assert.equal(entries.some(([href]) => href === abs("404.html")), false, "404.html is not saved");
});

test("install fails if any file cannot be saved", async () => {
  const network = async (path) => ({ ok: path !== "js/api.js", status: path === "js/api.js" ? 404 : 200, redirected: false });
  const { listeners } = loadWorker({ network });
  await assert.rejects(install(listeners), /Could not save js\/api\.js/);
});
