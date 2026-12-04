/* Service worker: network first (so a push shows up on the next reload), cache as the offline fallback.
   Add every new file to SHELL (the offline list). Bump CACHE only if you need to force-clear old files. */
const CACHE = "oifb1lernen-v1";
const SHELL = ["./", "./index.html", "./style.css", "./manifest.webmanifest",
  "./js/util.js", "./js/store.js", "./data/vocab.js", "./data/vocab_tr.js", "./data/vocab_forms.js", "./data/tr_help.js", "./data/grammar.js", "./data/grammar2.js", "./data/grammar3.js", "./data/reading.js", "./data/listening.js", "./data/speaking.js", "./data/writing.js", "./data/werte_b1.js", "./data/tests.js", "./data/audio_index.js", "./js/ui.js", "./js/lookup.js", "./js/app.js", "./js/s_hoeren.js", "./js/s_wortschatz.js", "./js/s_grammatik.js", "./js/s_sprechen.js", "./js/s_schreiben.js", "./js/s_tests.js", "./js/s_lernweg.js", "./js/notes.js", "./js/notes_export.js", "./js/init.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(res => {   // always re-check with the server so updates show right away
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
  );
});
