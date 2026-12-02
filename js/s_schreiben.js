/* Schreiben: one letter task, four levels. 1 = few gaps, 2 = many gaps, 3 = only sentence beginnings, 4 = free.
   Her texts for level 3/4 are saved in APP.D.writings. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const W = () => APP.DATA.writing || [];
  const plainModel = m => m.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (x, a, b) => first(a || b));
  const first = g => g.split("|")[0].split("/")[0];   // [[a/b|tip]] → a (the model's own word)
  const LEVELS = ["", "Stufe 1 · wenige Lücken", "Stufe 2 · viele Lücken", "Stufe 3 · nur Satzanfänge", "Stufe 4 · frei schreiben"];

  function skeleton(model) {
    return plainModel(model).split("\n").map(line => {
      if (!line.trim() || /^(Sehr geehrte|Liebe|Mit freundlichen|Liebe Grüße|Deine|Vielen Dank)/.test(line) || line.split(" ").length <= 2) return line;
      return line.split(/(?<=[.!?])\s+/).map(s => s.split(" ").slice(0, 3).join(" ") + " …").join(" ");
    }).join("\n");
  }
  function taskCard(t) {
    return '<div class="card soft"><b>Aufgabe:</b> ' + U.esc(t.task) + '<p style="margin:6px 0 0"><b>Schreiben Sie etwas zu folgenden Punkten:</b></p><ul>' + t.points.map(p => "<li>" + U.esc(p) + "</li>").join("") + "</ul></div>";
  }
  function phraseBank() {
    const P = APP.DATA.writingPhrases;
    return '<details class="card"><summary><b>Satz-Bausteine für Briefe</b></summary>' + Object.keys(P).map(k => "<p><b>" + U.esc(k) + "</b></p><ul>" + P[k].map(x => "<li>" + U.esc(x) + "</li>").join("") + "</ul>").join("") +
      (APP.S.hintsTR !== false ? '<p class="small">🇹🇷 ' + U.esc(APP.DATA.tipsTR.writing) + "</p>" : "") + "</details>";
  }
  function freeArea(t, lvl, start) {
    const key = t.id + ".l" + lvl, txt = APP.D.writings[key] != null ? APP.D.writings[key] : start;
    return '<textarea id="wt" rows="14">' + U.esc(txt) + '</textarea><div class="row"><span class="dim small" id="wc"></span><span class="spacer"></span>' +
      '<button class="b" id="model">📄 Musterlösung</button><button class="ghost" id="clr">Neu anfangen</button></div><div id="modelBox"></div>' +
      '<div class="card"><b>Checkliste</b><div class="small">' + APP.DATA.writingChecklist.map((c, i) => '<label style="display:block"><input type="checkbox"> ' + U.esc(c) + "</label>").join("") + "</div></div>";
  }
  function wireFree(t, lvl, start) {
    const key = t.id + ".l" + lvl, ta = $("#wt"), wc = $("#wc");
    const count = () => { const n = (ta.value.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length; wc.textContent = n + " Wörter" + (n >= 80 ? " — gute Länge 👍" : " (Ziel: ca. 80–120 Wörter)"); };
    ta.addEventListener("input", () => { APP.D.writings[key] = ta.value; APP.saveSoon(); count(); }); count();
    $("#model").addEventListener("click", () => { const b = $("#modelBox"); b.innerHTML = b.innerHTML ? "" : '<div class="text">' + U.esc(plainModel(t.model)) + "</div>"; });
    $("#clr").addEventListener("click", () => { if (confirm("Deinen Text löschen und neu anfangen?")) { delete APP.D.writings[key]; APP.save(); APP.render(); } });
  }

  function task(st, t, lvl) {
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Aufgaben") + "<h3>" + U.esc(t.title) + "</h3>" +
      '<div class="row" style="margin-bottom:10px">' + [1, 2, 3, 4].map(l => '<button class="b' + (l === lvl ? " primary" : "") + '" data-lvl="' + l + '">' + LEVELS[l] + "</button>").join("") + "</div>" +
      taskCard(t) + '<div id="wbody"></div>' + phraseBank() + "</div>";
    $$("[data-lvl]").forEach(b => b.addEventListener("click", () => APP.sub({ w: t.id, lvl: +b.dataset.lvl })));
    const body = $("#wbody");
    if (lvl <= 2) {
      const q = lvl === 1 ? t.model.replace(/\{\{(.+?)\}\}/g, (x, a) => first(a)) : t.model.replace(/\{\{(.+?)\}\}/g, "[[$1]]");
      const n = (q.match(/\[\[/g) || []).length;
      body.innerHTML = '<p class="dim small">Fülle die ' + n + " Lücken. Lies immer den ganzen Satz. Neben jeder Lücke hilft dir 💡 (zweimal tippen = Anfangsbuchstabe).</p><div id=\"gx\"></div>" +
        '<p class="dim small">Wenn alles richtig ist: weiter zu Stufe ' + (lvl + 1) + ".</p>";
      UI.exercises($("#gx"), [{ t: "gap", q, autoTips: true, id: "l" + lvl }], { key: "s." + t.id, checkAll: false });
      UI.showTimer(true);
    } else if (lvl === 3) {
      body.innerHTML = '<p class="dim small">Hier stehen nur die Satzanfänge. Schreib den Brief zu Ende — du darfst eigene Ideen benutzen.</p>' + freeArea(t, 3, skeleton(t.model));
      wireFree(t, 3); UI.showTimer(true, 30);
    } else {
      body.innerHTML = '<p class="dim small">Jetzt ganz frei, wie in der Prüfung (30 Minuten). Kein Stress — der Timer ist nur eine Hilfe.</p>' + freeArea(t, 4, "");
      wireFree(t, 4); UI.showTimer(true, 30);
    }
  }

  APP.section("schreiben", {
    title: "Schreiben", icon: "✉️", blurb: "Briefe: von Lückentext bis frei schreiben",
    render(st, sub) {
      if (sub.w) { const t = W().find(x => x.id === sub.w); if (t) { task(st, t, sub.lvl || 1); return; } }
      const tiles = W().map(t => ({ id: t.id, title: t.title, sub: t.sub, done: [1, 2].filter(l => APP.D.done["s." + t.id + ".l" + l] === 1).length + (APP.D.writings[t.id + ".l4"] ? 1 : 0) ? "✓" : "" }));
      st.innerHTML = '<div class="wrap"><div class="card soft"><b>So funktioniert es</b><p class="small" style="margin:4px 0">Jede Aufgabe hat 4 Stufen: <b>1</b> wenige Lücken → <b>2</b> viele Lücken → <b>3</b> nur Satzanfänge → <b>4</b> frei schreiben. So lernst du die Briefe Schritt für Schritt.</p>' +
        '<p class="small" style="margin:4px 0">In der Prüfung: <b>1 Brief, 30 Minuten</b>, halbformell oder formell. Wichtig: <b>Jeder Leitpunkt</b> bekommt 1–2 Sätze.</p>' +
        '<p class="dim small" style="margin:4px 0">Tipp: Wenn du einen freien Text geschrieben hast, lass ihn von jemandem korrigieren — oder kopiere ihn und frag Claude.</p></div>' +
        UI.tiles(tiles, "data-w") + "</div>";
      $$("[data-w]").forEach(b => b.addEventListener("click", () => APP.sub({ w: b.dataset.w, lvl: 1 })));
    }
  });
})(window.APP);
