/* Grammatik: every topic has a teaching part (Erklärung) and an exercise part (Übungen, with timer).
   Content: APP.DATA.grammar (data/grammar.js + data/grammar2.js). */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const G = () => (APP.DATA && APP.DATA.grammar) || [];

  function teachHTML(t) {
    let h = '<div class="card teach">' + UI.md(t.teach || "");
    if (t.table) h += '<table class="t">' + t.table.map((r, i) => "<tr>" + r.map(c => (i ? "<td>" : "<th>") + UI.md(c) + (i ? "</td>" : "</th>")).join("") + "</tr>").join("") + "</table>";
    if (t.examples) h += "<p><b>Beispiele</b></p><ul>" + t.examples.map(e => "<li>" + UI.md(e) + " " + UI.sayBtn(e.replace(/\*\*|_|`/g, "")) + "</li>").join("") + "</ul>";
    if (t.wrong) h += "<p><b>Typische Fehler</b></p><ul>" + t.wrong.map(w => '<li><span class="bad">' + U.esc(w[0]) + '</span> → <span class="good">' + U.esc(w[1]) + "</span></li>").join("") + "</ul>";
    if (t.en && APP.S.hintsEN !== false) h += '<p class="en">🇬🇧 ' + U.esc(t.en) + "</p>";
    const tr = (APP.DATA.grammarTR || {})[t.id];
    if (tr && APP.S.hintsTR !== false) h += '<p class="en">🇹🇷 ' + U.esc(tr) + "</p>";
    return h + "</div>";
  }

  APP.section("grammatik", {
    title: "Grammatik", icon: "🧩", blurb: "Erklärungen + viele Übungen mit Timer",
    render(st, sub) {
      const list = G();
      if (sub.topic) {
        const t = list.find(x => x.id === sub.topic); if (!t) { APP.sub(null); return; }
        const tab = sub.tab || "teach";
        st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Themen") + '<h3>' + U.esc(t.title) + '</h3><div class="row" style="margin-bottom:12px">' +
          '<button class="b' + (tab === "teach" ? " primary" : "") + '" data-tab="teach">📖 Erklärung</button>' +
          '<button class="b' + (tab === "ex" ? " primary" : "") + '" data-tab="ex">✏️ Übungen (' + t.ex.length + ")</button></div><div id=\"gbody\"></div></div>";
        $$("[data-tab]").forEach(b => b.addEventListener("click", () => APP.sub({ topic: t.id, tab: b.dataset.tab })));
        const body = $("#gbody");
        if (tab === "teach") {
          body.innerHTML = teachHTML(t) + '<button class="b primary" data-tab2>Jetzt üben →</button>';
          $("[data-tab2]").addEventListener("click", () => APP.sub({ topic: t.id, tab: "ex" }));
        } else {
          UI.showTimer(true);
          body.innerHTML = '<div class="row" style="margin-bottom:8px"><span class="dim small">Tipp: Oben rechts kannst du eine Stoppuhr oder einen Countdown starten — nur wenn du willst.</span><span class="spacer"></span><button class="b" id="mix">🔀 Neu mischen</button></div><div id="exs"></div>';
          const items = UI.shuffle(t.ex);
          UI.exercises($("#exs"), items, { key: "g." + t.id });
          $("#mix").addEventListener("click", () => UI.exercises($("#exs"), UI.shuffle(t.ex), { key: "g." + t.id }));
        }
        return;
      }
      if (sub.mix) {
        UI.showTimer(true);
        const pool = []; list.forEach(t => t.ex.forEach((e, i) => pool.push(Object.assign({ id: t.id + "." + (e.id || i) }, e))));
        st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Themen") + '<h3>Gemischtes Training</h3><p class="dim">' + sub.n + ' zufällige Aufgaben aus allen Themen.</p><div id="exs"></div><div class="row"><button class="b" id="again">🔀 Neue Runde</button></div></div>';
        UI.exercises($("#exs"), UI.pick(pool, sub.n), { key: "g" });
        $("#again").addEventListener("click", () => APP.render());
        return;
      }
      const tiles = list.map(t => ({ id: t.id, title: t.title, sub: t.sub, done: UI.countDone("g." + t.id + ".") ? "✓ " + UI.countDone("g." + t.id + ".") + "/" + t.ex.length : t.ex.length + " Übungen" }));
      const total = list.reduce((a, t) => a + t.ex.length, 0);
      st.innerHTML = '<div class="wrap"><div class="card soft"><b>Deine drei wichtigsten Muster</b> 🌱<br>1. Verb auf Position 2 · 2. Verb am Ende nach <i>weil, dass, wenn…</i> · 3. Perfekt mit <i>haben/sein</i>.<br><span class="dim small">Wenn diese drei sitzen, werden deine Sätze viel sicherer — beim Sprechen und Schreiben.</span></div>' +
        '<div class="row" style="margin-bottom:10px"><b>Gemischtes Training:</b><button class="b" data-mix="10">10 Aufgaben</button><button class="b" data-mix="20">20</button><button class="b" data-mix="40">40</button><span class="dim small">(' + total + " Aufgaben insgesamt)</span></div>" +
        UI.tiles(tiles, "data-topic") + "</div>";
      $$("[data-topic]").forEach(b => b.addEventListener("click", () => APP.sub({ topic: b.dataset.topic })));
      $$("[data-mix]").forEach(b => b.addEventListener("click", () => APP.sub({ mix: 1, n: +b.dataset.mix })));
    }
  });
})(window.APP);
