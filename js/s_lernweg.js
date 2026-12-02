/* OIF_B1_Lernen — Lernweg: a suggested order through the whole app, step by step, made for her:
   strong in Hören/Lesen/Aussprache, weaker in Grammatik/Wortschatz/Schreiben, exam anxiety → start with wins,
   build sentence structure, then letters, then speaking together, then full tests. No dates, no pressure.
   A step is done when its exercises show it (auto) or when she ticks it herself (APP.D.path[id] = 1). */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;

  /* ---- auto-done checks (gentle: half right is enough) ---- */
  const done = k => APP.D.done[k] === 1;
  const gram = id => () => { const t = (APP.DATA.grammar || []).find(x => x.id === id); return !!t && UI.countDone("g." + id + ".") >= Math.ceil(t.ex.length / 2); };
  const hear = id => () => UI.countDone("h." + id + ".") > 0;
  const read = id => () => UI.countDone("l." + id + ".") > 0;
  const write = (w, l) => () => done("s." + w + ".l" + l);
  const count = (p, n) => () => UI.countDone(p) >= n;
  const T = id => { const t = (APP.DATA.writing || []).find(x => x.id === id); return t ? t.title : id; };
  const G = id => { const t = (APP.DATA.grammar || []).find(x => x.id === id); return t ? t.title.replace(/^\d+ · /, "") : id; };

  /* step: [id, view, sub, title, tr, auto?] */
  const S = (id, view, sub, title, tr, auto) => ({ id, view, sub, title, tr, auto });
  const gs = (id, tr) => S("g-" + id, "grammatik", { topic: id }, "Grammatik: " + G(id), tr, gram(id));
  const ws = (w, l, tr) => S("s-" + w + "-" + l, "schreiben", { w, lvl: l }, "Schreiben: " + T(w) + " · Stufe " + l, tr, l <= 2 ? write(w, l) : null);

  const STAGES = [
    { title: "1 · Ankommen", tr: "Başlangıç: önce güçlü olduğun yerlerden başla.",
      why: "Du startest mit deinen Stärken. Das gibt Ruhe und zeigt dir: Ich kann das schon.",
      steps: [
        S("vid1", "videos", {}, "Video: Überblick über die Prüfung ansehen", "Sınavın genel tanıtım videosunu izle.", null),
        S("h1a", "hoeren", { l: "h1a", tab: "h" }, "Hören: Ansagen am Telefon", "Dinleme — senin güçlü yanın. Rahat bir başlangıç.", hear("h1a")),
        S("r1", "hoeren", { r: "r1", tab: "l" }, "Lesen: Ärztezentrum — Wegweiser", "Okuma Teil 1: sadece aradığın bilgiyi bul.", read("r1")),
        S("intro", "sprechen", { v: "intro" }, "Sprechen: Deinen Vorstellungs-Text schreiben und laut lesen", "Kendini tanıtma metnini yaz ve yüksek sesle oku. Sınavda ilk bu gelir.", null),
        gs("v2", "Fiil 2. pozisyonda — bütün gramerin temeli."),
        S("cards1", "wortschatz", { mode: "study", dir: "de" }, "Wortschatz: 20 Lernkarten ansehen", "20 kelime kartına bak. Her gün biraz.", null),
      ] },
    { title: "2 · Sätze bauen", tr: "Cümle kurmak: fiil nereye gider?",
      why: "Satzbau ist die Basis für Schreiben und Sprechen. Hier lohnt sich jede Minute.",
      steps: [
        gs("ns", "Yan cümle: fiil sona gider (weil, dass, ob …)."),
        gs("kon", "aber, denn, deshalb, trotzdem — bağlaçlar."),
        gs("modal", "Modal fiiller: können, müssen, möchten …"),
        gs("perf", "Perfekt — geçmişten konuşmak için."),
        ws("w2", 1, "İlk mektup: sadece birkaç boşluk."),
        ws("w2", 2, "Aynı mektup, daha fazla boşluk."),
        S("art", "wortschatz", { mode: "art" }, "Wortschatz: Artikel-Training (der/die/das)", "Artikel alıştırması.", count("w.art.", 8)),
        S("quest", "sprechen", { v: "questions" }, "Sprechen: 10 Prüferfragen laut beantworten", "Sınavcı sorularından 10 tanesini yüksek sesle cevapla.", null),
        S("h2a", "hoeren", { l: "h2a", tab: "h" }, "Hören: Radio — kurze Meldungen", "Radyo haberleri dinle.", hear("h2a")),
        S("r3", "hoeren", { r: "r3", tab: "l" }, "Lesen: Kleinanzeigen", "Okuma Teil 2: ilanlar — küçük ayrıntılara dikkat.", read("r3")),
      ] },
    { title: "3 · Briefe schreiben", tr: "Mektup yazmak: kibar ve net.",
      why: "Der Brief ist dein Sicherheitsnetz in der Prüfung. Höfliche Sätze (Könnten Sie …?) und kleine Wörter (am, beim, für) kommen hier.",
      steps: [
        gs("konj", "Kibar rica: Könnten Sie …? Ich hätte gern …"),
        gs("kasus", "Akkusativ ve Dativ."),
        gs("praep", "Edatlar: am, im, beim, für, mit …"),
        gs("frage", "Sorular ve dolaylı sorular (ob, wann …)."),
        gs("trenn", "Ayrılabilen fiiller (anrufen, absagen …)."),
        ws("w11", 1, "Resmî daireye mektup."),
        ws("w11", 2, "Aynı mektup, daha fazla boşluk."),
        ws("w4", 2, "Şikâyet: yanlış ürün."),
        ws("w9", 2, "Ev sahibine: tamir ricası."),
        ws("w2", 3, "Sadece cümle başları — gerisini sen yaz."),
        S("r5", "hoeren", { r: "r5", tab: "l" }, "Lesen: Brief der Hausverwaltung", "Resmî bir mektup oku — kendi mektupların için örnek.", read("r5")),
        S("pics", "sprechen", { v: "pictures" }, "Sprechen: 3 Bilder beschreiben (mit Aufnahme)", "3 resmi anlat ve kaydet.", null),
      ] },
    { title: "4 · Zu zweit sprechen", tr: "İki kişi konuşmak ve biraz daha gramer.",
      why: "Sprechen musst du bestehen. Deine Aussprache ist schon gut — jetzt üben wir Redemittel für Teil 3.",
      steps: [
        S("phr", "sprechen", { v: "phrases" }, "Sprechen: Rettungssätze & Redemittel lesen", "Takıldığında kullanacağın kalıp cümleleri oku.", null),
        S("plan", "sprechen", { v: "plan" }, "Sprechen: 2 Planungs-Aufgaben (Teil 3)", "Birlikte plan yapma görevlerinden 2 tane.", null),
        gs("zu", "zu + mastar, um … zu, damit."),
        gs("temp", "Zaman: als, wenn, bevor, nachdem."),
        gs("reflex", "Dönüşlü fiiller (sich freuen …)."),
        gs("vpraep", "Edatlı fiiller (warten auf, sich freuen über …)."),
        gs("praet", "Präteritum: war, hatte, konnte."),
        ws("w1", 2, "Şikâyet: gürültü."),
        ws("w12", 2, "Şikâyet: otel."),
        ws("w11", 4, "İlk kez serbest yazı — kendi mektubun."),
        S("h4a", "hoeren", { l: "h4a", tab: "h" }, "Hören: Meinungen", "Fikirler dinle (Teil 4).", hear("h4a")),
        S("werte1", "werte", {}, "Werte & Orientierung: Themen lernen und 20 Fragen üben", "Değerler ve yönelim: konuları oku, 20 soru çalış.", count("v.", 20)),
      ] },
    { title: "5 · Prüfung üben", tr: "Sınav provası.",
      why: "Jetzt einmal alles wie in der Prüfung. Die Stoppuhr ist freiwillig — Ergebnisse zeigen nur, was du als Nächstes übst.",
      steps: [
        S("mix", "grammatik", { mix: 1, n: 20 }, "Grammatik: Gemischtes Training (20 Aufgaben)", "Karışık gramer: 20 soru.", null),
        S("typ", "wortschatz", { mode: "typ" }, "Wortschatz: Schreib-Training", "Kelimeleri yazarak çalış.", count("w.typ.", 5)),
        S("m1h", "tests", { test: "m1", part: "hoeren" }, "Modelltest 1: Hören", "Deneme sınavı 1: dinleme.", count("t.m1.h", 8)),
        S("m1l", "tests", { test: "m1", part: "lesen" }, "Modelltest 1: Lesen", "Deneme sınavı 1: okuma.", count("t.m1.l", 8)),
        S("m1s", "tests", { test: "m1", part: "schreiben" }, "Modelltest 1: Schreiben", "Deneme sınavı 1: yazma.", null),
        S("m1p", "tests", { test: "m1", part: "sprechen" }, "Modelltest 1: Sprechen", "Deneme sınavı 1: konuşma.", null),
        S("werte2", "werte", {}, "Werte & Orientierung: Modelltest + offizielle ÖIF-Übungen und Modelltests", "Deneme testi + resmî ÖIF alıştırmaları ve deneme testleri.", null),
        S("vids", "videos", {}, "Videos: die restlichen Tipps ansehen", "Kalan ipucu videolarını izle.", null),
      ] },
    { title: "6 · Feinschliff", tr: "Son rötuşlar.",
      why: "Ab hier wählst du selbst, was noch wackelt. Die offiziellen ÖIF-Tests sind die beste Generalprobe.",
      steps: [
        S("m2", "tests", { test: "m2", part: "hoeren" }, "Modelltest 2 (alle Teile)", "Deneme sınavı 2 (tüm bölümler).", null),
        S("off", "tests", { official: 1 }, "Offizielle ÖIF-Übungstests", "Resmî ÖIF deneme sınavları.", null),
        S("gmore", "grammatik", {}, "Grammatik: Themen, die noch wackeln (z. B. Adjektivendungen, Relativsätze)", "Hâlâ zorlandığın gramer konuları.", null),
        S("wmore", "schreiben", {}, "Schreiben: 3 weitere Briefe auf Stufe 3 oder 4", "3 mektup daha, Stufe 3 veya 4.", null),
        S("calm", "sprechen", {}, "Vor der Prüfung: Ruhe-Tipps und Rettungssätze noch einmal lesen", "Sınavdan önce: sakinlik ipuçları ve kalıp cümleler.", null),
      ] },
  ];
  const ALL = STAGES.flatMap(s => s.steps);
  const P = () => (APP.D.path = APP.D.path || {});
  const isDone = s => !!P()[s.id] || !!(s.auto && s.auto());
  APP.nextStep = () => ALL.find(s => !isDone(s));

  function stepRow(s, isNext) {
    const d = isDone(s), auto = !!(s.auto && s.auto());
    return '<div class="pstep' + (d ? " done" : "") + (isNext ? " next" : "") + '">' +
      '<label class="pchk" title="' + (auto ? "Schon geübt ✓" : "Erledigt? Selbst abhaken") + '"><input type="checkbox" data-tick="' + s.id + '"' + (d ? " checked" : "") + (auto ? " disabled" : "") + "></label>" +
      '<button class="plink" data-step="' + s.id + '"><b>' + U.esc(s.title) + "</b>" + (APP.S.hintsTR !== false ? '<small>🇹🇷 ' + U.esc(s.tr) + "</small>" : "") + "</button></div>";
  }

  APP.section("lernweg", {
    title: "Lernweg", icon: "🧭", blurb: "Schritt für Schritt: was als Nächstes?",
    render(st) {
      const next = APP.nextStep(), n = ALL.filter(isDone).length;
      st.innerHTML = '<div class="wrap">' +
        '<div class="card soft"><b>Dein Lernweg</b><p class="small" style="margin:6px 0">Eine Reihenfolge, die zu dir passt: zuerst deine Stärken (Hören, Lesen), dann Satzbau, dann Briefe, dann Sprechen zu zweit, zum Schluss Modelltests. ' +
        "Du musst nicht alles machen und nichts hat ein Datum. Überspringen ist erlaubt — hak einfach ab.</p>" +
        (APP.S.hintsTR !== false ? '<p class="small dim" style="margin:0">🇹🇷 Sana uygun bir sıra: önce güçlü yanların, sonra cümle yapısı, mektuplar, konuşma, en son deneme sınavları. Tarih yok, baskı yok — istediğini atlayabilirsin.</p>' : "") + "</div>" +
        (next ? '<div class="card pnext"><span class="dim small">Nächster Schritt · ' + n + " von " + ALL.length + ' erledigt</span><button class="b primary" data-step="' + next.id + '">▶ ' + U.esc(next.title) + "</button></div>"
              : '<div class="card pnext"><b>Alles erledigt! 🌸</b> Du bist bereit. Wiederhole einfach, was dir Spaß macht.</div>') +
        STAGES.map(sg => {
          const dn = sg.steps.filter(isDone).length, open = sg.steps.includes(next) || (!next && sg === STAGES[STAGES.length - 1]);
          return '<details class="card pstage"' + (open ? " open" : "") + "><summary><b>" + U.esc(sg.title) + '</b> <span class="dim small">' + dn + " / " + sg.steps.length + (dn === sg.steps.length ? " ✓" : "") + "</span>" +
            (APP.S.hintsTR !== false ? '<br><small class="dim">🇹🇷 ' + U.esc(sg.tr) + "</small>" : "") + "</summary>" +
            '<p class="small dim" style="margin:6px 0">' + U.esc(sg.why) + "</p>" + sg.steps.map(s => stepRow(s, s === next)).join("") + "</details>";
        }).join("") + "</div>";
      $$("[data-step]", st).forEach(b => b.addEventListener("click", () => { const s = ALL.find(x => x.id === b.dataset.step); APP.go(s.view, s.sub); }));
      $$("[data-tick]", st).forEach(c => c.addEventListener("change", () => {
        if (c.checked) P()[c.dataset.tick] = 1; else delete P()[c.dataset.tick];
        APP.saveSoon(); APP.render();
      }));
    }
  });
})(window.APP);
