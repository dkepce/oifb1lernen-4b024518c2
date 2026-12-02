/* Modelltests (own full tests in exam format + official ÖIF material), Werte & Orientierung, Videos. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const PARTS = [["hoeren", "🎧 Hören", 25], ["lesen", "📖 Lesen", 45], ["schreiben", "✉️ Schreiben", 30], ["sprechen", "🗣 Sprechen", 16]];

  function clipBlock(c, key, label) {
    return '<div class="part" data-key="' + key + '"><div class="row"><b>' + label + '</b><button class="b primary play">▶ Anhören</button><button class="b stop">■</button><button class="ghost showt">👁 Text</button></div>' +
      '<div class="text" hidden>' + c.lines.map(l => (c.lines.length > 1 ? "<b>" + l.s + ":</b> " : "") + U.esc(l.t)).join("\n") + '</div><div class="exs"></div></div>';
  }
  function wireClips(root, clips) {
    $$(".part[data-key]", root).forEach((p, i) => {
      const c = clips[i];
      UI.exercises($(".exs", p), c.ex, { key: "t." + p.dataset.key, checkAll: false });
      $(".play", p).addEventListener("click", () => UI.say(c.lines));
      $(".stop", p).addEventListener("click", () => UI.stop());
      $(".showt", p).addEventListener("click", () => { const t = $(".text", p); t.hidden = !t.hidden; });
    });
  }
  function submitBar(id) { return '<div class="row" style="margin-top:14px"><button class="b primary" id="submit">✓ Teil abgeben und auswerten</button><span class="score" id="sc" hidden></span></div>'; }
  function wireSubmit(T, part, root) {
    $("#submit").addEventListener("click", () => {
      let r = 0, n = 0; $$(".ex", root).forEach(ex => { n++; $(".chk", ex).click(); if (ex._res) r++; });
      APP.D.tests[T.id] = APP.D.tests[T.id] || {}; APP.D.tests[T.id][part] = { r, n }; APP.save();
      const s = $("#sc"); s.hidden = false; s.textContent = r + " von " + n + " Punkten" + (r / n >= 0.6 ? " — sehr gut! 🌸" : " — schau dir die Fehler in Ruhe an. 🌱");
    });
  }

  function hoeren(st, T) {
    const H = T.hoeren; let html = "", clips = [];
    html += '<div class="sec">Teil 1 · Ansagen (4)</div>'; H.t1.forEach((c, i) => { html += clipBlock(c, T.id + ".h1." + i, String(i + 1)); clips.push(c); });
    html += '<div class="sec">Teil 2 · Radio (5)</div>'; H.t2.forEach((c, i) => { html += clipBlock(c, T.id + ".h2." + i, String(i + 5)); clips.push(c); });
    html += '<div class="sec">Teil 3 · Gespräche (8)</div>'; H.t3.forEach((c, i) => { html += clipBlock(c, T.id + ".h3." + i, (10 + i * 2) + "–" + (11 + i * 2)); clips.push(c); });
    html += '<div class="sec">Teil 4 · Meinungen (3)</div><div class="card soft">' + U.esc(H.t4.intro) + '<ol type="a">' + H.t4.options.map(o => "<li>" + U.esc(o) + "</li>").join("") + "</ol></div>";
    H.t4.clips.forEach((c, i) => { html += clipBlock(c, T.id + ".h4." + i, String(18 + i)); clips.push(c); });
    st.querySelector("#tbody").innerHTML = '<p class="dim small">Spiele jeden Text <b>einmal</b> ab (wie in der Prüfung). Den Text erst nach dem Auswerten ansehen.</p>' + html + submitBar();
    wireClips(st, clips); wireSubmit(T, "hoeren", $("#tbody"));
  }
  function lesen(st, T) {
    const L = T.lesen, body = $("#tbody");
    body.innerHTML =
      '<div class="sec">Teil 1 (21–25)</div><p>' + U.esc(L.t1.intro) + '</p><div class="text">' + U.esc(L.t1.text) + '</div><div id="l1"></div>' +
      '<div class="sec">Teil 2 (26–30)</div><p class="dim small">Welche Anzeige passt? Für eine Situation gibt es keine Anzeige: x.</p><div class="board">' + L.t2.ads.map(a => { const [k, t] = a.split("|"); return '<div class="ad"><span class="k">' + k + "</span>" + U.esc(t) + "</div>"; }).join("") + '</div><br><div id="l2"></div>' +
      '<div class="sec">Teil 3 (31–36)</div>' + L.t3.map((x, i) => '<div class="text">' + U.esc(x.text) + '</div><div id="l3' + i + '"></div>').join("") +
      '<div class="sec">Teil 4 (37–39)</div><div class="text">' + U.esc(L.t4.text) + '</div><div id="l4"></div>' +
      '<div class="sec">Teil 5 (40–45)</div><div class="text">' + U.esc(L.t5.text) + '</div><div id="l5"></div>' + submitBar();
    UI.exercises($("#l1"), L.t1.ex.map((e, i) => Object.assign({ num: 21 + i }, e)), { key: "t." + T.id + ".l1", checkAll: false });
    UI.exercises($("#l2"), L.t2.ex.map((e, i) => Object.assign({ num: 26 + i }, e)), { key: "t." + T.id + ".l2", checkAll: false });
    L.t3.forEach((x, i) => UI.exercises($("#l3" + i), x.ex.map((e, j) => Object.assign({ num: 31 + i * 2 + j }, e)), { key: "t." + T.id + ".l3" + i, checkAll: false }));
    UI.exercises($("#l4"), L.t4.ex.map((e, i) => Object.assign({ num: 37 + i }, e)), { key: "t." + T.id + ".l4", checkAll: false });
    UI.exercises($("#l5"), L.t5.ex.map((e, i) => Object.assign({ num: 40 + i }, e)), { key: "t." + T.id + ".l5", checkAll: false });
    wireSubmit(T, "lesen", body);
  }
  function schreiben(st, T) {
    const S = T.schreiben, key = "test." + T.id, txt = APP.D.writings[key] || "";
    $("#tbody").innerHTML = '<div class="card soft"><b>Aufgabe:</b> ' + U.esc(S.task) + '<p style="margin:6px 0 0"><b>Schreiben Sie etwas zu folgenden Punkten:</b></p><ul>' + S.points.map(p => "<li>" + U.esc(p) + "</li>").join("") + "</ul></div>" +
      '<textarea id="wt" rows="16">' + U.esc(txt) + '</textarea><p class="dim small" id="wc"></p><div class="card"><b>Selbst-Check</b><div class="small">' + APP.DATA.writingChecklist.map(c => '<label style="display:block"><input type="checkbox"> ' + U.esc(c) + "</label>").join("") + "</div></div>";
    const ta = $("#wt"), wc = $("#wc"), cnt = () => wc.textContent = (ta.value.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length + " Wörter";
    ta.addEventListener("input", () => { APP.D.writings[key] = ta.value; APP.saveSoon(); cnt(); }); cnt();
  }
  function sprechen(st, T) {
    const SP = APP.DATA.speaking, pic = SP.pictures.find(p => p.id === T.sprechen.picture), plan = SP.plan.find(p => p.id === T.sprechen.plan);
    $("#tbody").innerHTML = '<div class="card"><b>Teil 1A · Sich vorstellen</b> (ca. 2 Min.)<br><span class="small">Name · Herkunft · Wohnort · Arbeit/Beruf · Familie · Sprachen</span></div>' +
      '<div class="card"><b>Teil 1B · Fragen</b><ul class="small">' + UI.pick(SP.questions, 3).map(q => "<li>" + U.esc(q) + " " + UI.sayBtn(q) + "</li>").join("") + "</ul></div>" +
      '<div class="card soft"><b>Teil 2A · Bild</b> <span style="font-size:32px">' + pic.icon + "</span><br>" + U.esc(pic.scene) + '<p class="small"><b>2B:</b> ' + pic.q.map(U.esc).join(" ") + "</p></div>" +
      '<div class="card soft"><b>Teil 3 · Gemeinsam planen:</b> ' + U.esc(plan.situation) + "<ul>" + plan.points.map(x => "<li>" + U.esc(x) + "</li>").join("") + "</ul></div>" +
      '<p class="dim small">Am besten mit einer zweiten Person üben (Prüfer/in oder Partner/in). Die Redemittel findest du im Bereich „Sprechen“.</p>';
  }

  function runTest(st, T, part) {
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Tests") + "<h3>" + U.esc(T.title) + '</h3><div class="row" style="margin-bottom:12px">' +
      PARTS.map(p => '<button class="b' + (p[0] === part ? " primary" : "") + '" data-part="' + p[0] + '">' + p[1] + " · " + p[2] + " Min.</button>").join("") + '<button class="b' + (part === "result" ? " primary" : "") + '" data-part="result">📊 Ergebnis</button></div><div id="tbody"></div></div>';
    $$("[data-part]").forEach(b => b.addEventListener("click", () => APP.sub({ test: T.id, part: b.dataset.part })));
    const p = PARTS.find(x => x[0] === part);
    if (p) UI.showTimer(true, p[2]);
    if (part === "hoeren") hoeren(st, T); else if (part === "lesen") lesen(st, T); else if (part === "schreiben") schreiben(st, T); else if (part === "sprechen") sprechen(st, T);
    else {
      const R = APP.D.tests[T.id] || {}, h = R.hoeren, l = R.lesen;
      const tot = (h ? h.r : 0) + (l ? l.r : 0);
      $("#tbody").innerHTML = '<div class="card"><table class="t"><tr><th>Teil</th><th>Punkte</th></tr><tr><td>Hören</td><td>' + (h ? h.r + " / " + h.n : "–") + "</td></tr><tr><td>Lesen</td><td>" + (l ? l.r + " / " + l.n : "–") + "</td></tr><tr><td><b>Hören + Lesen</b></td><td><b>" + tot + " / 45</b></td></tr></table>" +
        '<p class="small">Zur Orientierung (kein offizieller Wert): Wenn du bei Hören + Lesen ungefähr <b>zwei Drittel</b> oder mehr richtig hast, bist du auf einem guten Weg Richtung B1. Die genauen Punktgrenzen legt der ÖIF fest.</p>' +
        '<p class="small">Schreiben und Sprechen bewertest du am besten mit einer anderen Person (Lehrerin, Freundin, Partner) — oder du kopierst deinen Brief und bittest Claude um Feedback.</p></div>';
    }
  }

  function official(st) {
    const O = APP.DATA.official;
    st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Tests") + "<h3>Offizielle ÖIF-Übungstests (kostenlos)</h3>" +
      '<div class="card soft small">Diese Tests sind vom Österreichischen Integrationsfonds (sprachportal.at). Öffne das PDF, spiel die MP3 ab, und trag deine Antworten unten ein. Die Lösungen stehen hinten im PDF („Lösungsschlüssel“) — trag sie in die zweite Zeile ein, dann zählt die App deine Punkte.</div>' +
      O.tests.map(t => {
        const S = APP.D.official[t.id] || { me: {}, key: {} };
        let right = 0, filled = 0;
        for (let i = 1; i <= 45; i++) { if (S.key[i]) { filled++; if ((S.me[i] || "").trim().toLowerCase() === S.key[i].trim().toLowerCase()) right++; } }
        return '<div class="card"><div class="row"><b>' + U.esc(t.title) + '</b><span class="spacer"></span><a class="btn" target="_blank" rel="noopener" href="' + O.base + t.pdf + '">📄 PDF</a>' +
          t.mp3.map((m, i) => '<a class="btn" target="_blank" rel="noopener" href="' + O.base + m + '">🎧 Audio' + (t.mp3.length > 1 ? " " + (i + 1) : "") + "</a>").join("") + '<a class="ghost" target="_blank" rel="noopener" href="' + t.page + '">Seite ↗</a></div>' +
          '<details><summary class="small">Antwortbogen (1–45)' + (filled ? " · " + right + " / " + filled + " richtig" : "") + '</summary><div style="overflow-x:auto"><table class="t small" data-off="' + t.id + '"><tr><th>Nr.</th>' + Array.from({ length: 45 }, (_, i) => "<th>" + (i + 1) + "</th>").join("") + "</tr>" +
          '<tr><td>ich</td>' + Array.from({ length: 45 }, (_, i) => '<td><input data-me="' + (i + 1) + '" value="' + U.esc(S.me[i + 1] || "") + '" style="width:34px;padding:2px"></td>').join("") + "</tr>" +
          '<tr><td>Lösung</td>' + Array.from({ length: 45 }, (_, i) => { const ok = S.key[i + 1] && (S.me[i + 1] || "").trim().toLowerCase() === S.key[i + 1].trim().toLowerCase(); return '<td style="' + (S.key[i + 1] ? "background:" + (ok ? "var(--okbg)" : "var(--nobg)") : "") + '"><input data-key="' + (i + 1) + '" value="' + U.esc(S.key[i + 1] || "") + '" style="width:34px;padding:2px"></td>'; }).join("") + "</tr></table></div><p class=\"dim small\">a/b/c · r/f (richtig/falsch) · Buchstaben. 1–20 Hören, 21–45 Lesen.</p></details></div>";
      }).join("") +
      "<h3>Mehr offizielles Material</h3>" + O.more.map(m => '<div class="card"><a target="_blank" rel="noopener" href="' + m[1] + '">' + U.esc(m[0]) + " ↗</a></div>").join("") + "</div>";
    $$("table[data-off]").forEach(tb => {
      const id = tb.dataset.off;
      tb.addEventListener("change", e => {
        const S = APP.D.official[id] = APP.D.official[id] || { me: {}, key: {} };
        if (e.target.dataset.me) S.me[e.target.dataset.me] = e.target.value; else if (e.target.dataset.key) S.key[e.target.dataset.key] = e.target.value;
        APP.save();
      });
    });
  }

  APP.section("tests", {
    title: "Modelltests", icon: "📝", blurb: "Ganze Prüfungen im ÖIF-Format + offizielle Übungstests",
    render(st, sub) {
      if (sub.test) { const T = APP.DATA.tests.find(x => x.id === sub.test); if (T) { runTest(st, T, sub.part || "hoeren"); return; } }
      if (sub.official) { official(st); return; }
      const tiles = APP.DATA.tests.map(T => { const R = APP.D.tests[T.id]; return { id: T.id, title: T.title, sub: "Hören · Lesen · Schreiben · Sprechen", done: R && (R.hoeren || R.lesen) ? ((R.hoeren ? R.hoeren.r : 0) + (R.lesen ? R.lesen.r : 0)) + "/45" : "" }; });
      st.innerHTML = '<div class="wrap"><div class="card soft small"><b>Aufbau der Prüfung</b> (schriftlich: Hören 25 Min. · Lesen 45 Min. · Schreiben 30 Min.; mündlich ca. 16 Min. zu zweit) plus der Teil <b>Werte- und Orientierungswissen</b>.<br>Die Timer starten nicht automatisch — du entscheidest, ob du mit Zeit üben möchtest.</div>' +
        "<h3>Eigene Modelltests</h3>" + UI.tiles(tiles, "data-test") +
        '<h3>Offizielles Material</h3><div class="grid"><button class="tile" id="offBtn"><b>ÖIF-Übungstests 1–3 + Modelltest</b><small>PDF + Original-Audio von sprachportal.at, mit Antwortbogen</small></button></div></div>';
      $$("[data-test]").forEach(b => b.addEventListener("click", () => APP.sub({ test: b.dataset.test, part: "hoeren" })));
      $("#offBtn").addEventListener("click", () => APP.sub({ official: 1 }));
    }
  });

  APP.section("werte", {
    title: "Werte & Orientierung", icon: "🇦🇹", blurb: "Fragen zu Österreich, Demokratie und Zusammenleben",
    /* own questions in the 7 official topics (data/werte_b1.js) + links to the official ÖIF trainer */
    render(st, sub) {
      const TOP = APP.DATA.werteTopics, OFF = APP.DATA.werteOfficial, TRon = APP.S.hintsTR !== false;
      const offLink = (id, label) => '<a class="b" target="_blank" rel="noopener" href="' + OFF.hvp + id + '">' + U.esc(label) + " ↗</a>";
      if (sub.topic) {
        const t = TOP.find(x => x.id === sub.topic); if (!t) { APP.sub(null); return; }
        const tab = sub.tab || "learn";
        st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Themen") + "<h3>" + U.esc(t.title) + "</h3>" + (TRon ? '<p class="dim small" style="margin-top:-6px">🇹🇷 ' + U.esc(t.tr) + "</p>" : "") +
          '<div class="row" style="margin-bottom:12px"><button class="b' + (tab === "learn" ? " primary" : "") + '" data-tab="learn">📖 Lernen</button>' +
          '<button class="b' + (tab === "ex" ? " primary" : "") + '" data-tab="ex">✏️ Üben (' + t.qs.length + ")</button>" + offLink(t.off, "Offizielle Übung (" + t.n + " Fragen)") + '</div><div id="wbody"></div></div>';
        $$("[data-tab]").forEach(b => b.addEventListener("click", () => APP.sub({ topic: t.id, tab: b.dataset.tab })));
        const body = $("#wbody");
        if (tab === "learn") {
          body.innerHTML = '<div class="card"><ul class="wlearn">' + t.learn.map(l => "<li>" + UI.md(l[0]) + (TRon ? '<span class="tr">🇹🇷 ' + U.esc(l[1]) + "</span>" : "") + "</li>").join("") + "</ul></div>" +
            '<button class="b primary" data-tab2>Jetzt üben →</button>';
          $("[data-tab2]").addEventListener("click", () => APP.sub({ topic: t.id, tab: "ex" }));
        } else {
          body.innerHTML = '<div class="row" style="margin-bottom:8px"><button class="b" id="mix">🔀 Neu mischen</button></div><div id="exs"></div>';
          const run = () => UI.exercises($("#exs"), UI.shuffle(werteItems(t)), { key: "v." + t.id });
          run(); $("#mix").addEventListener("click", run);
        }
        return;
      }
      if (sub.test) {
        const all = TOP.flatMap(werteItems);
        st.innerHTML = '<div class="wrap">' + UI.backBtn("Alle Themen") + "<h3>Modelltest: 18 Fragen</h3>" +
          '<p class="dim small">Wie in der Prüfung: 18 Fragen aus allen Themen, 40 Minuten. Der Countdown oben rechts ist freiwillig.</p><div id="exs"></div></div>';
        UI.exercises($("#exs"), UI.pick(all, 18), { key: "v" });
        UI.showTimer(true, 40);
        return;
      }
      const tiles = TOP.map(t => ({ id: t.id, title: t.title, sub: t.qs.length + " Fragen" + (TRon ? " · " + t.tr : ""), done: UI.countDone("v." + t.id + ".") ? "✓ " + UI.countDone("v." + t.id + ".") : "" }));
      st.innerHTML = '<div class="wrap"><div class="card soft small"><b>So ist dieser Prüfungsteil:</b> 18 Fragen in 40 Minuten — Aussagen mit <b>richtig / falsch</b> und Fragen mit <b>einer</b> richtigen Antwort. Themen: Österreich allgemein, Sprache & Bildung, Arbeit, Gesundheit, Wohnen, Rechtsstaat & Demokratie, Zusammenleben.' +
        (TRon ? '<br><span class="dim">🇹🇷 Sınavın bu bölümü: 40 dakikada 18 soru — doğru/yanlış ve çoktan seçmeli. Her konuyu önce „Lernen“ ile oku, sonra „Üben“ ile çalış.</span>' : "") + "</div>" +
        '<h3>Lernen & Üben (eigene Fragen)</h3>' + UI.tiles(tiles, "data-wt") +
        '<div class="row" style="margin:12px 0"><button class="b primary" id="wtest">📝 Modelltest: 18 gemischte Fragen</button></div>' +
        '<h3>Offizielles Material vom ÖIF</h3><div class="card small"><p style="margin-top:0">Die <b>echten Übungsfragen</b> sind auf der ÖIF-Lernplattform (kostenlos, online). Mach dort zum Schluss jedes Thema und die zwei Modelltests:</p>' +
        '<div class="row" style="flex-wrap:wrap">' + TOP.map(t => offLink(t.off, t.title.replace(/^Orientierung: /, "") + " (" + t.n + ")")).join("") + "</div>" +
        '<div class="row" style="flex-wrap:wrap;margin-top:8px">' + OFF.tests.map(x => offLink(x[1], x[0] + " (18 Fragen)")).join("") + "</div>" +
        '<p>📄 <a target="_blank" rel="noopener" href="' + OFF.catalogue + '">Fragenkataloge (PDF) ↗</a> · 🔤 <a target="_blank" rel="noopener" href="' + OFF.glossary + '">Glossar in 30 Sprachen, auch Türkisch ↗</a></p></div></div>';
      $$("[data-wt]").forEach(b => b.addEventListener("click", () => APP.sub({ topic: b.dataset.wt })));
      $("#wtest").addEventListener("click", () => APP.sub({ test: 1 }));
    }
  });
  /* "R|…|hint" / "F|…|hint" / "M|q|a;b;c|i|hint" → exercise items; MC options shuffled, ids stable per topic */
  function werteItems(t) {
    return t.qs.map((s, i) => {
      const p = s.split("|"), id = t.id + "." + i;
      if (p[0] === "M") {
        const opts = p[2].split(";"), right = opts[+p[3]], o = UI.shuffle(opts);
        return { t: "mc", q: p[1], o, a: o.indexOf(right), h: p[4], id };
      }
      return { t: "tf", q: p[1], a: p[0] === "R", h: p[2], id };
    });
  }

  APP.section("videos", {
    title: "Videos", icon: "▶️", blurb: "Tipps für die ÖIF B1 Prüfung (YouTube-Playlist)",
    render(st, sub) {
      const list = "PLZ8gXM3pJH0uU-KHLh1-eemHS-Y2by0ZM";
      /* CIB Sprachschule playlist, sorted into exam order (the playlist itself starts with Teil 5) */
      const V = [
        ["chijSAym7Kg", "Teil 1 · Allgemeine Informationen", "5:19"],
        ["6IfI7oMPmVA", "Teil 2 · Hören", "3:59"],
        ["zOD89xasZNE", "Teil 3 · Lesen", ""],
        ["sSnshd3QCkg", "Teil 4 · Schreiben", "3:31"],
        ["ER6wCwfGZPk", "Teil 5 · Sprechen", "5:13"],
        ["QHYoBPY4ySI", "Teil 6 · Sprechen: Planungsgespräch", "4:06"],
        ["7ooqATZvrsY", "Teil 7 · Werte & Orientierungswissen", "2:50"],
        ["UIqYUyiI4_4", "Mündlich Teil 1 · Sich vorstellen", ""],
        ["qYwmgXgnCjk", "Mündlich Teil 2 · Bildbeschreibung & eigene Erfahrungen", ""],
        ["KV_1m1v3YOQ", "Mündlich Teil 3 · Planungsgespräch", ""]
      ];
      const cur = V.find(v => v[0] === sub.vid) || V[0], i = V.indexOf(cur);
      APP.D.done["vid." + cur[0]] = 1; APP.saveSoon();
      st.innerHTML = '<div class="wrap"><div class="card soft small"><b>Tipps für die ÖIF B1 Integrationsprüfung</b> — Videos der CIB Sprachschule zu allen Teilen, hier in der Reihenfolge der Prüfung.</div>' +
        "<h3>" + (i + 1) + " / " + V.length + " · " + U.esc(cur[1]) + "</h3>" +
        '<div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000"><iframe style="position:absolute;inset:0;width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/' + cur[0] + '?rel=0" title="' + U.esc(cur[1]) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' +
        '<div class="row" style="margin:10px 0"><button class="b" data-vid="' + (V[i - 1] || [""])[0] + '"' + (i ? "" : " disabled") + '>← Vorheriges</button><span class="spacer"></span><button class="b primary" data-vid="' + (V[i + 1] || [""])[0] + '"' + (i < V.length - 1 ? "" : " disabled") + ">Nächstes →</button></div>" +
        '<div class="card" style="padding:6px">' + V.map((v, j) => '<button class="tile" data-vid="' + v[0] + '" style="display:flex;gap:10px;align-items:center;width:100%;margin:3px 0;' + (v === cur ? "background:color-mix(in srgb,var(--c) 35%,var(--card))" : "") + '">' +
          '<img src="https://i.ytimg.com/vi/' + v[0] + '/mqdefault.jpg" alt="" style="width:96px;border-radius:6px" loading="lazy"><span style="flex:1"><b>' + (j + 1) + ". " + U.esc(v[1]) + "</b>" + (v[2] ? '<small>' + v[2] + "</small>" : "") + "</span>" + (APP.D.done["vid." + v[0]] ? '<span class="dim small">✓ gesehen</span>' : "") + "</button>").join("") + "</div>" +
        '<p class="dim small">Wörter aus den Videos kannst du unter „Wortschatz“ als eigene Karte speichern. <a target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list=' + list + '">Auf YouTube öffnen ↗</a></p></div>';
      $$("[data-vid]").forEach(b => b.addEventListener("click", () => { if (b.dataset.vid) APP.sub({ vid: b.dataset.vid }); }));
    }
  });
})(window.APP);
