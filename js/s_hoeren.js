/* Hören & Lesen: listening sets (read aloud by the browser) and reading texts in exam format + B1+ texts. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const LI = () => APP.DATA.listening || [], RE = () => APP.DATA.reading || [];

  function listenSet(st, set) {
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + "<h3>" + U.esc(set.kind + " · " + set.title) + "</h3>" +
      (set.intro ? '<div class="card soft">' + U.esc(set.intro) + "</div>" : "") +
      (set.options ? '<div class="card"><b>Sätze a–f</b> (einer passt nicht):<ol type="a" style="margin:6px 0">' + set.options.map(o => "<li>" + U.esc(o) + "</li>").join("") + "</ol></div>" : "") +
      (UI.canSpeak() ? "" : '<div class="card">Dein Browser kann leider nicht vorlesen. Du kannst den Text zeigen und lesen.</div>') +
      set.clips.map((c, i) => '<div class="part" data-clip="' + i + '"><div class="row"><b>' + (set.options ? "Aussage " : "Text ") + (i + 1) + '</b><button class="b primary play">▶ Anhören</button><button class="b stop">■</button>' +
        '<button class="ghost showt">👁 Text zeigen</button></div><div class="text" hidden>' + c.lines.map(l => (c.lines.length > 1 ? "<b>" + (l.s === "B" ? "B" : "A") + ":</b> " : "") + U.esc(l.t)).join("\n") + '</div><div class="exs"></div></div>').join("") +
      '<div class="row"><button class="b primary" id="allchk">Alle prüfen</button><span class="score" id="sc" hidden></span></div></div>';
    set.clips.forEach((c, i) => {
      const part = $('[data-clip="' + i + '"]');
      UI.exercises($(".exs", part), c.ex.map(e => Object.assign({ num: set.options ? String(i + 1) : String(i + 1) }, e)), { key: "h." + set.id + "." + i, checkAll: false });
      $(".play", part).addEventListener("click", () => UI.say(c.lines));
      $(".stop", part).addEventListener("click", () => UI.stop());
      $(".showt", part).addEventListener("click", e => { const t = $(".text", part); t.hidden = !t.hidden; e.target.textContent = t.hidden ? "👁 Text zeigen" : "🙈 Text verstecken"; });
    });
    $("#allchk").addEventListener("click", () => {
      let r = 0, n = 0; $$(".ex", st).forEach(ex => { n++; $(".chk", ex).click(); if (ex._res) r++; });
      const s = $("#sc"); s.hidden = false; s.textContent = r + " von " + n + " richtig" + (r === n ? " — super! 🌸" : "");
    });
  }

  function readSet(st, set) {
    let body = "";
    if (set.ads) body = '<div class="board">' + set.ads.map(a => { const [k, t] = a.split("|"); return '<div class="ad"><span class="k">' + k + "</span>" + U.esc(t) + "</div>"; }).join("") + "</div><br>";
    if (set.text) body += '<div class="text">' + UI.glossText(set.text) + "</div>";
    const gl = set.text ? UI.glossList(set.text) : [];
    if (gl.length) body += '<details class="card"><summary><b>Wortschatz aus dem Text</b> (' + gl.length + ' Wörter — tippe im Text auf unterstrichene Wörter)</summary><div class="gloss" style="margin-top:8px">' +
      gl.map(g => "<div><b>" + U.esc(g[0]) + "</b><span>" + U.esc(g[1]) + '</span><span class="spacer"></span><button class="ghost" data-addw="' + U.esc(g[0]) + '" data-adde="' + U.esc(g[1]) + '">＋ Karte</button></div>').join("") + "</div></details>";
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + "<h3>" + U.esc(set.title) + '</h3><p class="dim small">' + U.esc(set.sub) + "</p>" + body +
      (set.kind === "plus" ? '<div class="row" style="margin-bottom:8px">' + UI.sayBtn(UI.plain(set.text)) + '<span class="dim small">Text vorlesen lassen</span></div>' : "") + '<div id="exs"></div></div>';
    UI.showTimer(true, set.kind === "plus" ? null : null);
    UI.exercises($("#exs"), set.ex, { key: "l." + set.id });
    $$("[data-addw]").forEach(b => b.addEventListener("click", () => UI.addCard(b.dataset.addw, b.dataset.adde, "")));
  }

  APP.section("hoeren", {
    title: "Hören & Lesen", icon: "🎧", blurb: "Prüfungsformat Teil 1–5 + Lesetexte mit neuen Wörtern",
    render(st, sub) {
      if (sub.l) { const s = LI().find(x => x.id === sub.l); if (s) return listenSet(st, s); }
      if (sub.r) { const s = RE().find(x => x.id === sub.r); if (s) return readSet(st, s); }
      const tab = sub.tab || "h";
      const tiles = tab === "h"
        ? LI().map(s => ({ id: s.id, title: s.kind + " · " + s.title, sub: s.sub, done: UI.countDone("h." + s.id + ".") ? "✓" : "" }))
        : RE().map(s => ({ id: s.id, title: s.title, sub: s.sub, done: UI.countDone("l." + s.id + ".") ? "✓" : "" }));
      st.innerHTML = '<div class="wrap"><div class="row" style="margin-bottom:12px"><button class="b' + (tab === "h" ? " primary" : "") + '" data-t="h">🎧 Hören</button><button class="b' + (tab === "l" ? " primary" : "") + '" data-t="l">📖 Lesen</button></div>' +
        (tab === "h"
          ? '<div class="card soft"><div class="row"><b>Tipps fürs Hören</b>' + UI.hintHTML("x", "Tipps anzeigen") + '</div><div class="hint" hidden><ul>' + APP.DATA.listeningTips.map(t => "<li>" + UI.md(t) + "</li>").join("") + '</ul>' + (APP.S.hintsTR !== false ? '<p class="small">🇹🇷 ' + U.esc(APP.DATA.tipsTR.listening) + "</p>" : "") + '</div><p class="dim small">Die Texte liest dein Browser vor (Stimme und Tempo: ⚙ Einstellungen). Die echten ÖIF-Übungstests mit Original-Audio findest du unter „Modelltests“.</p></div>' +
            '<h3>Prüfung: Hören (25 Min.)</h3><p class="dim small">Teil 1: Ansagen · Teil 2: Radio · Teil 3: Gespräche · Teil 4: Meinungen</p>'
          : '<div class="card soft"><b>Tipps fürs Lesen</b> ' + UI.hintHTML("x", "Tipps anzeigen") + '<div class="hint" hidden><ul><li><b>Zuerst die Aufgaben</b>, dann den Text lesen — du suchst gezielt.</li><li><b>Teil 2:</b> Eine Situation hat keine passende Anzeige (x). Achte auf kleine Details: Haustiere? Preis? Zeit? Nur Frauen?</li><li><b>Teil 3 & 4:</b> Die Aussagen benutzen oft <b>andere Wörter</b> als der Text (gratis = kostenlos, bis 18 = unter 19).</li><li><b>Teil 5:</b> Das ist Grammatik! Schau, wo das Verb steht: weil → Ende, deshalb → sofort Verb.</li><li>45 Minuten für 25 Aufgaben = ca. <b>2 Minuten pro Aufgabe</b>. Nicht zu lange an einer Aufgabe bleiben.</li></ul>' + (APP.S.hintsTR !== false ? '<p class="small">🇹🇷 ' + U.esc(APP.DATA.tipsTR.reading) + "</p>" : "") + '</div></div>' +
            '<h3>Prüfung: Lesen (45 Min.)</h3><p class="dim small">Teil 1: Verzeichnis · Teil 2: Anzeigen · Teil 3: Brief/Zeitung · Teil 4: Regeln · Teil 5: Lückentext · B1+: längere Texte mit neuen Wörtern</p>') +
        UI.tiles(tiles, "data-set") + "</div>";
      UI.wireHints(st);
      $$("[data-t]").forEach(b => b.addEventListener("click", () => APP.sub({ tab: b.dataset.t })));
      $$("[data-set]").forEach(b => b.addEventListener("click", () => APP.sub(tab === "h" ? { l: b.dataset.set, tab: "h" } : { r: b.dataset.set, tab: "l" })));
    }
  });
})(window.APP);
