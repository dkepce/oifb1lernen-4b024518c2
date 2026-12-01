/* Wortschatz: her own card deck (APP.D.cards). "+ N" copies N new cards from the pool (data/vocab.js),
   she can write her own cards, study them as flip cards (boxes 0–5, no dates), train articles, and type answers. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const pool = () => (APP.DATA && APP.DATA.vocab) || [];
  const full = c => (c.art ? c.art + " " : "") + c.de;
  const trOf = c => c.tr || ((APP.DATA && APP.DATA.vocabTR) || {})[c.de] || "";
  const formsOf = c => c.forms || ((APP.DATA && APP.DATA.vocabForms) || {})[c.de] || "";
  const formsLine = c => formsOf(c) ? '<div class="small" style="margin-top:4px"><b>' + U.esc(formsOf(c).replace(/^(.*?) · (.*)$/, "Präteritum: $1 · Perfekt: $2")) + "</b></div>" : "";

  function addFromPool(n, topic) {
    const have = new Set(APP.D.cards.map(c => c.src)), haveW = new Set(APP.D.cards.map(c => UI.norm(c.de)));
    const free = pool().filter(p => !have.has(p.id) && !haveW.has(UI.norm(p.de)) && (!topic || p.topic === topic));
    const take = UI.pick(free, n);
    take.forEach(p => APP.D.cards.push({ id: U.uid(), de: p.de, art: p.art, pl: p.pl, en: p.en, tr: trOf(p), forms: formsOf(p), ex: p.ex, own: false, src: p.id, topic: p.topic, box: 0 }));
    APP.save();
    APP.toast(take.length ? take.length + " neue Karten dazu. 🌱" + (take.length < n ? " (Mehr gibt es in diesem Thema nicht.)" : "") : "In diesem Thema hast du schon alle Karten.");
  }

  function nextCard(exclude) {
    const cs = APP.D.cards.filter(c => c.id !== exclude); if (!cs.length) return null;
    /* lower box = shown more often; a little randomness keeps it fresh */
    const w = cs.map(c => Math.pow(0.45, c.box || 0));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < cs.length; i++) { r -= w[i]; if (r <= 0) return cs[i]; }
    return cs[0];
  }

  function study(st, sub) {
    const dir = sub.dir || "de";
    let card = nextCard(sub.last);
    if (!card) { APP.sub(null); return; }
    const front = dir === "de" ? '<div class="art">' + U.esc(card.art) + '</div><div class="w">' + U.esc(card.de) + "</div>" : '<div class="w" style="font-size:1.2em">🇬🇧 ' + U.esc(card.en) + '</div><div class="w" style="font-size:1.2em">🇹🇷 ' + U.esc(trOf(card) || "–") + "</div>";
    const back = dir === "de"
      ? '<div style="font-size:1.25em;margin:4px 0">🇬🇧 ' + U.esc(card.en || "–") + '</div><div style="font-size:1.25em;margin:4px 0">🇹🇷 ' + U.esc(trOf(card) || "–") + "</div>" + (card.pl ? '<div class="dim">Plural: ' + U.esc(card.pl) + "</div>" : "") + formsLine(card) + (card.ex ? '<div class="small" style="margin-top:8px"><i>' + U.esc(card.ex) + "</i></div>" : "")
      : '<div class="w">' + U.esc(full(card)) + "</div>" + (card.pl ? '<div class="dim">Plural: ' + U.esc(card.pl) + "</div>" : "") + formsLine(card) + (card.ex ? '<div class="small" style="margin-top:8px"><i>' + U.esc(card.ex) + "</i></div>" : "");
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + '<div class="row"><span class="dim small">Klick auf die Karte zum Umdrehen. Box ' + (card.box || 0) + "/5</span><span class=\"spacer\"></span>" +
      '<button class="b" id="dirBtn">' + (dir === "de" ? "DE → EN" : "EN → DE") + " ⇄</button></div>" +
      '<div class="flash" id="fl"><div class="inner"><div class="face front">' + front + '</div><div class="face back">' + back + "</div></div></div>" +
      '<div class="row" style="justify-content:center">' + UI.sayBtn(full(card) + ". " + (card.ex || "")) +
      '<button class="b" data-r="0">🔁 Nochmal</button><button class="b" data-r="1">🙂 Fast</button><button class="b primary" data-r="2">✓ Gewusst</button></div>' +
      '<p class="dim small" style="text-align:center">Es gibt kein Ende und keine Pflicht — hör einfach auf, wenn es genug ist.</p></div>';
    $("#fl").addEventListener("click", () => $("#fl").classList.toggle("flip"));
    $("#dirBtn").addEventListener("click", () => APP.sub({ mode: "study", dir: dir === "de" ? "en" : "de" }));
    $$("[data-r]").forEach(b => b.addEventListener("click", () => {
      const r = +b.dataset.r;
      card.box = r === 0 ? 0 : r === 2 ? Math.min(5, (card.box || 0) + 1) : (card.box || 0);
      APP.save(); APP.sub({ mode: "study", dir, last: card.id });
    }));
  }

  function articles(st) {
    const nouns = APP.D.cards.filter(c => c.art);
    if (nouns.length < 3) { st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + '<div class="card">Hol dir zuerst ein paar Karten mit Nomen (Knopf „+“).</div></div>'; return; }
    const items = UI.pick(nouns, Math.min(15, nouns.length)).map(c => ({ t: "mc", q: "**___ " + c.de + "** (" + c.en + ")", o: ["der", "die", "das"], a: ["der", "die", "das"].indexOf(c.art), inline: true, letters: false, h: articleHint(c.de) }));
    UI.showTimer(true);
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + '<h3>Artikel-Training</h3><p class="dim small">Der richtige Artikel hilft bei allen Endungen (den, dem, einen …).</p><div id="exs"></div><button class="b" id="again">🔀 Neue Runde</button></div>';
    UI.exercises($("#exs"), items, { key: "w.art" });
    $("#again").addEventListener("click", () => APP.render());
  }
  function articleHint(w) {
    if (/(ung|heit|keit|schaft|ion|tät|ie|ik|ei)$/.test(w)) return "Wörter auf -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, -ei sind fast immer …";
    if (/(chen|lein|ment|um)$/.test(w)) return "Wörter auf -chen, -lein, -ment, -um sind meistens …";
    if (/(er|ling|ismus|or)$/.test(w)) return "Viele Wörter auf -er, -ling, -ismus, -or (oft Personen/Geräte) sind …";
    return "Denk an einen Satz, in dem du das Wort schon gehört hast: „ein…“ oder „eine…“?";
  }

  function typing(st) {
    const cs = APP.D.cards; if (!cs.length) { APP.sub(null); return; }
    const items = UI.pick(cs, Math.min(10, cs.length)).map(c => ({ t: "gap", q: c.en + (trOf(c) ? " / " + trOf(c) : "") + " → " + (c.art ? "(" + c.art + ") " : "") + "[[" + c.de + "]]", h: "Beginnt mit „" + c.de.slice(0, 2) + "…“, " + c.de.length + " Buchstaben." }));
    UI.showTimer(true);
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Übersicht") + '<h3>Schreib das Wort</h3><p class="dim small">Umlaute kannst du auch als ae, oe, ue schreiben.</p><div id="exs"></div><button class="b" id="again">🔀 Neue Runde</button></div>';
    UI.exercises($("#exs"), items, { key: "w.typ" });
    $("#again").addEventListener("click", () => APP.render());
  }

  function overview(st) {
    const cs = APP.D.cards, boxes = [0, 1, 2, 3, 4, 5].map(b => cs.filter(c => (c.box || 0) === b).length);
    const topics = Object.keys((APP.DATA && APP.DATA.vocabTopics) || {});
    const q = (APP.ui.wq || "").toLowerCase();
    const shown = cs.filter(c => !q || (full(c) + " " + c.en).toLowerCase().includes(q)).slice().reverse();
    st.innerHTML = '<div class="wrap">' +
      '<div class="card soft"><div class="row"><b>Deine Karten: ' + cs.length + "</b><span class=\"spacer\"></span>" +
      '<button class="b primary" id="goStudy"' + (cs.length ? "" : " disabled") + ">🃏 Lernen</button>" +
      '<button class="b" id="goArt"' + (cs.length ? "" : " disabled") + ">der/die/das</button>" +
      '<button class="b" id="goTyp"' + (cs.length ? "" : " disabled") + ">✍ Schreiben</button></div>" +
      '<div class="boxes" style="margin-top:8px">' + boxes.map((n, i) => "<span>Box " + i + ": <b>" + n + "</b></span>").join("") + '</div><p class="dim small">Box 0 = neu oder schwierig, Box 5 = sitzt sicher. Neue und schwierige Karten kommen öfter.</p></div>' +
      '<h3>＋ Karten holen</h3><div class="card"><div class="row">Gib mir <input type="number" id="addN" min="1" max="500" value="20" style="width:80px"> neue Karten aus <select id="addT"><option value="">allen Themen</option>' +
      topics.map(t => "<option>" + U.esc(t) + "</option>").join("") + '</select><button class="b primary" id="addGo">＋ Hinzufügen</button></div><p class="dim small">Im Vorrat sind ' + pool().length + " Wörter (🇦🇹 = österreichisches Wort).</p></div>" +
      '<h3>✏️ Eigene Karte</h3><div class="card"><div class="row"><select id="nArt"><option value="">–</option><option>der</option><option>die</option><option>das</option></select>' +
      '<input type="text" id="nDe" placeholder="Wort (z. B. Mietvertrag)" style="flex:1;min-width:160px"><input type="text" id="nPl" placeholder="Plural (optional)" style="width:150px"></div>' +
      '<div class="row" style="margin-top:6px"><input type="text" id="nEn" placeholder="🇬🇧 English" style="flex:1"><input type="text" id="nTr" placeholder="🇹🇷 Türkçe" style="flex:1"></div>' +
      '<div class="row" style="margin-top:6px"><input type="text" id="nFo" placeholder="Verb? Präteritum · Perfekt, z. B. ging · ist gegangen (optional)" style="flex:1"></div>' +
      '<div class="row" style="margin-top:6px"><input type="text" id="nEx" placeholder="Beispielsatz (optional)" style="flex:1"><button class="b primary" id="nAdd">Speichern</button></div></div>' +
      '<h3>Alle Karten</h3><div class="row" style="margin-bottom:8px"><input type="text" id="wq" placeholder="Suchen…" value="' + U.esc(APP.ui.wq || "") + '" style="max-width:260px"></div>' +
      '<div class="cardlist">' + shown.slice(0, 300).map(c => '<div class="card"><div class="row"><b>' + U.esc(full(c)) + "</b>" + UI.sayBtn(full(c)) + '<span class="spacer"></span><span class="dim small">Box ' + (c.box || 0) + '</span><button class="ghost" data-edit="' + c.id + '" title="Bearbeiten">✏️</button><button class="ghost" data-del="' + c.id + '" title="Löschen">✕</button></div><div class="small">🇬🇧 ' + U.esc(c.en) + (trOf(c) ? " · 🇹🇷 " + U.esc(trOf(c)) : "") + (c.pl ? ' <span class="dim">· Pl. ' + U.esc(c.pl) + "</span>" : "") + "</div>" + (formsOf(c) ? '<div class="small">⏪ ' + U.esc(formsOf(c)) + "</div>" : "") + (c.ex ? '<div class="small dim"><i>' + U.esc(c.ex) + "</i></div>" : "") + (c.own ? '<div class="small dim">✏️ eigene Karte</div>' : "") + "</div>").join("") + "</div>" +
      (shown.length > 300 ? '<p class="dim small">… und ' + (shown.length - 300) + " weitere (benutze die Suche).</p>" : "") + "</div>";
    $("#goStudy").addEventListener("click", () => APP.sub({ mode: "study", dir: "de" }));
    $("#goArt").addEventListener("click", () => APP.sub({ mode: "art" }));
    $("#goTyp").addEventListener("click", () => APP.sub({ mode: "typ" }));
    $("#addGo").addEventListener("click", () => { addFromPool(Math.max(1, +$("#addN").value || 1), $("#addT").value); APP.render(); });
    $("#nAdd").addEventListener("click", () => {
      const de = $("#nDe").value.trim(), en = $("#nEn").value.trim();
      if (!de) { APP.toast("Bitte schreib zuerst das Wort."); return; }
      APP.D.cards.push({ id: U.uid(), de, art: $("#nArt").value, pl: $("#nPl").value.trim(), en, tr: $("#nTr").value.trim(), forms: $("#nFo").value.trim(), ex: $("#nEx").value.trim(), own: true, src: "own", box: 0 });
      APP.save(); APP.toast("Karte gespeichert. 🌱"); APP.render();
    });
    const wq = $("#wq"); wq.addEventListener("input", U.debounce(() => { APP.ui.wq = wq.value; APP.saveUI(); APP.render(); setTimeout(() => { const n = $("#wq"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); }, 350));
    $$("[data-edit]").forEach(b => b.addEventListener("click", () => {
      const c = APP.D.cards.find(x => x.id === b.dataset.edit); if (!c) return;
      const box = b.closest(".card");
      const f = (id, label, v) => '<label class="small" style="display:block;margin-top:4px">' + label + '<input type="text" data-f="' + id + '" value="' + U.esc(v || "") + '" style="width:100%"></label>';
      box.innerHTML = '<div class="row"><select data-f="art">' + ["", "der", "die", "das"].map(a => "<option" + (a === c.art ? " selected" : "") + ">" + a + "</option>").join("") + '</select><input type="text" data-f="de" value="' + U.esc(c.de) + '" style="flex:1"></div>' +
        f("en", "🇬🇧 English", c.en) + f("tr", "🇹🇷 Türkçe", trOf(c)) + f("pl", "Plural", c.pl) + f("forms", "Präteritum · Perfekt (z. B. ging · ist gegangen)", formsOf(c)) + f("ex", "Beispielsatz", c.ex) +
        '<div class="row" style="margin-top:6px"><button class="b primary" data-ok>Speichern</button><button class="ghost" data-no>Abbrechen</button></div>';
      $("[data-ok]", box).addEventListener("click", () => {
        $$("[data-f]", box).forEach(i => { c[i.dataset.f] = i.value.trim(); });
        APP.save(); APP.toast("Karte gespeichert."); APP.render();
      });
      $("[data-no]", box).addEventListener("click", () => APP.render());
    }));
    $$("[data-del]").forEach(b => b.addEventListener("click", () => {
      const c = APP.D.cards.find(x => x.id === b.dataset.del);
      if (c && confirm("Karte „" + full(c) + "“ löschen?")) { APP.D.cards = APP.D.cards.filter(x => x !== c); APP.save(); APP.render(); }
    }));
  }

  APP.section("wortschatz", {
    title: "Wortschatz", icon: "🌱", blurb: "Karteikarten — eigene und " + 0 + " fertige",
    render(st, sub) {
      if (sub.mode === "study") study(st, sub);
      else if (sub.mode === "art") articles(st);
      else if (sub.mode === "typ") typing(st);
      else overview(st);
    }
  });
  APP.sections.wortschatz.blurb = "Karteikarten: eigene + " + pool().length + " fertige Wörter";
})(window.APP);
