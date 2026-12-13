// Unit tests for frontend/sw.js's offline fallback. Loads the real sw.js into
// a fake service-worker scope where the network always fails and the cache
// holds one saved page, listing.html, then asks its fetch handler for pages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const SOURCE = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const ORIGIN = "http://localhost";

function loadOfflineWorker() {
  const listeners = {};
  const saved = new Map([[ORIGIN + "/listing.html", "SAVED listing.html"]]);
  const caches = {
    open: async () => ({ addAll: async () => {}, put: async () => {} }),
    keys: async () => [],
    delete: async () => true,
    match: async (req, options = {}) => {
      const url = new URL(req.url);
      return saved.get(options.ignoreSearch ? url.origin + url.pathname : url.href);
    },
  };
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type, handler) => { listeners[type] = handler; },
    skipWaiting: () => {},
    clients: { claim: async () => {} },
  };
  const offlineFetch = () => Promise.reject(new TypeError("Failed to fetch"));
  vm.runInNewContext(SOURCE, { self, caches, fetch: offlineFetch, URL, console });
  return listeners.fetch;
}

async function answer(fetchHandler, url, mode) {
  let response;
  fetchHandler({ request: { url, method: "GET", mode }, respondWith: (p) => { response = p; } });
  return response;
}

test("offline, a listing page never opened online falls back to the saved listing.html", async () => {
  const fetchHandler = loadOfflineWorker();
  const response = await answer(fetchHandler, ORIGIN + "/listing.html?id=lst_343432", "navigate");
  assert.equal(response, "SAVED listing.html");
});

test("offline, a request that is not a page load still needs an exact match, ?query included", async () => {
  const fetchHandler = loadOfflineWorker();
  const response = await answer(fetchHandler, ORIGIN + "/listing.html?id=lst_343432", "cors");
  assert.equal(response, undefined);
});
