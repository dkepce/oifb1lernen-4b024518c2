/* Sprechen: calm tips, Teil 1 (own introduction, saved), examiner questions, Teil 2 pictures, Teil 3 planning,
   phrase lists, and a simple recorder (stays in the browser, nothing is uploaded or saved). */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const SP = () => APP.DATA.speaking;

  /* recorder: record yourself, listen back */
  function recorderHTML() { return '<div class="rec card soft"><span class="dot"></span><button class="b" data-rec>🎙 Aufnehmen</button><audio controls hidden></audio><span class="dim small">Nur für dich: Die Aufnahme bleibt im Browser und wird nicht gespeichert.</span></div>'; }
  function wireRecorder(root) {
    const box = $(".rec", root); if (!box) return;
    const btn = $("[data-rec]", box), audio = $("audio", box); let mr = null, chunks = [];
    btn.addEventListener("click", async () => {
      if (mr && mr.state === "recording") { mr.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mr = new MediaRecorder(stream); chunks = [];
        mr.ondataavailable = e => chunks.push(e.data);
        mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); audio.src = URL.createObjectURL(new Blob(chunks)); audio.hidden = false; btn.textContent = "🎙 Neu aufnehmen"; box.classList.remove("on"); };
        mr.start(); btn.textContent = "■ Stopp"; box.classList.add("on");
      } catch (e) { APP.toast("Das Mikrofon ist nicht erlaubt oder nicht vorhanden."); }
    });
  }
  const phraseList = arr => "<ul>" + arr.map(p => "<li>" + UI.md(p) + " " + UI.sayBtn(p.replace(/\*\*/g, "")) + "</li>").join("") + "</ul>";

  const views = {
    intro(st) {
      const txt = APP.D.notes.intro || SP().introTemplate;
      st.innerHTML = '<div class="wrap">' + UI.backBtn() + "<h3>Teil 1A · Sich vorstellen</h3>" +
        '<div class="card soft"><ul>' + SP().introTips.map(t => "<li>" + UI.md(t) + "</li>").join("") + "</ul></div>" +
        '<div class="card"><p class="dim small">Schreib hier deinen eigenen Text. Er wird automatisch gespeichert.</p><textarea id="intro" rows="10">' + U.esc(txt) + '</textarea>' +
        '<div class="row" style="margin-top:8px"><button class="b" id="readIt">🔊 Meinen Text vorlesen</button><button class="b" id="hideIt">🙈 Text verstecken (frei sprechen)</button><button class="ghost" id="resetIt">Vorlage zurücksetzen</button></div></div>' +
        recorderHTML() + '<p class="dim small">Übung: 1) Text laut lesen. 2) Text verstecken und frei sprechen (Timer: ca. 1–2 Minuten). 3) Aufnehmen und anhören.</p></div>';
      UI.showTimer(true, 2);
      const ta = $("#intro");
      ta.addEventListener("input", () => { APP.D.notes.intro = ta.value; APP.saveSoon(); });
      $("#readIt").addEventListener("click", () => UI.say(ta.value.replace(/…/g, "")));
      $("#hideIt").addEventListener("click", e => { ta.style.filter = ta.style.filter ? "" : "blur(6px)"; e.target.textContent = ta.style.filter ? "👁 Text zeigen" : "🙈 Text verstecken (frei sprechen)"; });
      $("#resetIt").addEventListener("click", () => { if (confirm("Deinen Text durch die Vorlage ersetzen?")) { APP.D.notes.intro = ""; APP.save(); APP.render(); } });
      wireRecorder(st);
    },
    questions(st) {
      const qs = SP().questions;
      let i = Math.floor(Math.random() * qs.length);
      st.innerHTML = '<div class="wrap">' + UI.backBtn() + "<h3>Teil 1B / 2B · Fragen der Prüferin</h3>" +
        '<div class="card soft" style="font-size:1.2em;text-align:center;padding:26px" id="qq"></div>' +
        '<div class="row" style="justify-content:center"><button class="b" id="qSay">🔊 Frage hören</button><button class="b primary" id="qNext">Nächste Frage →</button>' + UI.hintHTML("x", "Antwort-Hilfe") + "</div>" +
        '<div class="card"><div class="hint" hidden>' + UI.md(SP().qFrame) + (APP.S.hintsTR !== false ? "<br>🇹🇷 " + U.esc(SP().qFrameTR) : "") + "</div></div>" + recorderHTML() + "</div>";
      UI.showTimer(true, 1);
      const show = () => { $("#qq").textContent = qs[i]; };
      show();
      $("#qSay").addEventListener("click", () => UI.say(qs[i]));
      $("#qNext").addEventListener("click", () => { i = (i + 1 + Math.floor(Math.random() * (qs.length - 1))) % qs.length; show(); UI.say(qs[i]); });
      UI.wireHints(st); wireRecorder(st);
    },
    pictures(st, sub) {
      const ps = SP().pictures, p = ps.find(x => x.id === sub.pic) || ps[Math.floor(Math.random() * ps.length)];
      st.innerHTML = '<div class="wrap">' + UI.backBtn() + "<h3>Teil 2A · Über ein Bild sprechen</h3>" +
        '<div class="card soft" style="text-align:center"><div style="font-size:64px">' + p.icon + "</div><b>" + U.esc(p.title) + '</b><p>' + U.esc(p.scene) + '</p><p class="dim small">(In der Prüfung siehst du ein Foto. Stell dir das Bild vor.)</p></div>' +
        '<div class="card"><b>Dein Satz-Gerüst</b>' + phraseList(SP().pictureFrame) + "</div>" +
        '<div class="card"><b>Danach fragt die Prüferin (Teil 2B):</b><ul>' + p.q.map(q => "<li>" + U.esc(q) + " " + UI.sayBtn(q) + "</li>").join("") + "</ul></div>" +
        recorderHTML() + '<div class="row"><button class="b primary" id="nextPic">Anderes Bild →</button></div></div>';
      UI.showTimer(true, 2);
      $("#nextPic").addEventListener("click", () => { const o = ps.filter(x => x !== p); APP.sub({ v: "pictures", pic: o[Math.floor(Math.random() * o.length)].id }); });
      wireRecorder(st);
    },
    plan(st, sub) {
      const ps = SP().plan, p = ps.find(x => x.id === sub.plan) || ps[0];
      st.innerHTML = '<div class="wrap">' + UI.backBtn() + "<h3>Teil 3 · Gemeinsam etwas planen</h3>" +
        '<div class="row" style="margin-bottom:10px">' + ps.map(x => '<button class="b' + (x === p ? " primary" : "") + '" data-plan="' + x.id + '">' + U.esc(x.title) + "</button>").join("") + "</div>" +
        '<div class="card soft"><b>Situation:</b> ' + U.esc(p.situation) + " " + UI.sayBtn(p.situation) + "<p><b>Aufgabe:</b> Planen Sie gemeinsam. Notizen:</p><ul>" + p.points.map(x => "<li>" + U.esc(x) + "</li>").join("") + "</ul></div>" +
        '<div class="card"><b>Redemittel</b> ' + UI.hintHTML("x", "anzeigen") + '<div class="hint" hidden>' +
        Object.keys(SP().planPhrases).map(k => "<p><b>" + U.esc(k) + "</b></p>" + phraseList(SP().planPhrases[k])).join("") + "</div></div>" +
        '<div class="card"><b>So übst du:</b> Ihr (du und dein Mann / eine Freundin) sprecht abwechselnd. Jeder macht zu jedem Punkt einen Vorschlag, der andere reagiert. Am Ende fasst eine Person zusammen. Ca. 4–5 Minuten.</div>' + recorderHTML() + "</div>";
      UI.showTimer(true, 5);
      $$("[data-plan]").forEach(b => b.addEventListener("click", () => APP.sub({ v: "plan", plan: b.dataset.plan })));
      UI.wireHints(st); wireRecorder(st);
    },
    phrases(st) {
      st.innerHTML = '<div class="wrap">' + UI.backBtn() + "<h3>Rettungssätze & Redemittel</h3>" +
        '<div class="card soft"><b>Wenn du nicht weiterweißt</b>' + phraseList(SP().rescue) + "</div>" +
        Object.keys(SP().planPhrases).map(k => '<div class="card"><b>' + U.esc(k) + "</b>" + phraseList(SP().planPhrases[k]) + "</div>").join("") +
        '<div class="card"><b>Meinung sagen</b>' + phraseList(["Ich finde, dass …", "Meiner Meinung nach …", "Ich bin (nicht) sicher, ob …", "Für mich ist wichtig, dass …", "Einerseits …, andererseits …"]) + "</div></div>";
    }
  };

  APP.section("sprechen", {
    title: "Sprechen", icon: "🗣", blurb: "Satz-Bausteine, Prüferfragen, Bilder, Planen + Aufnahme",
    render(st, sub) {
      if (sub.v && views[sub.v]) { views[sub.v](st, sub); return; }
      const tiles = [
        { id: "intro", title: "Teil 1A · Mich vorstellen", sub: "Dein eigener Text — auswendig lernen" },
        { id: "questions", title: "Teil 1B/2B · Prüferfragen", sub: SP().questions.length + " typische Fragen, zufällig" },
        { id: "pictures", title: "Teil 2A · Über ein Bild sprechen", sub: SP().pictures.length + " Situationen + Satz-Gerüst" },
        { id: "plan", title: "Teil 3 · Gemeinsam planen", sub: SP().plan.length + " Aufgaben + Redemittel" },
        { id: "phrases", title: "Rettungssätze & Redemittel", sub: "Wenn du hängst: diese Sätze helfen" }
      ];
      st.innerHTML = '<div class="wrap"><div class="card soft"><b>Ruhig bleiben — so geht es</b> ' + UI.hintHTML("x", "Tipps gegen Prüfungsangst") + '<div class="hint" hidden><ul>' + SP().calm.map(c => "<li>" + UI.md(c) + "</li>").join("") + "</ul>" + (APP.S.hintsTR !== false ? '<p class="small">🇹🇷 ' + U.esc(SP().calmTR) + "</p>" : "") + "</div>" +
        '<p class="small" style="margin:6px 0 0">Die mündliche Prüfung dauert ca. <b>16 Minuten</b>, zu zweit. Bewertet werden: Aufgabe erfüllt, <b>Aussprache</b> (deine Stärke!), Flüssigkeit, Korrektheit, Wortschatz.</p></div>' +
        UI.tiles(tiles, "data-v") + "</div>";
      UI.wireHints(st);
      $$("[data-v]").forEach(b => b.addEventListener("click", () => APP.sub({ v: b.dataset.v })));
    }
  });
})(window.APP);
