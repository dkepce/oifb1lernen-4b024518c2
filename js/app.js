/* OIF_B1_Lernen — the frame: sidebar, sections, themes, settings, start screen.
   Each section file calls APP.section(id, {title, icon, color, render(stage, sub)}).
   Navigation: APP.go(view, sub) — sub is a small object like {topic:"v2"} that says where inside the section she is. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;

  APP.THEMES = {
    pastel: { name: "Pastell", dark: false, banner: "#a9cdd2", colors: ["#b9d6dc", "#c4e6c8", "#dccbe3", "#f6c7a0", "#f3adb9", "#eadc8e", "#f7b2a6"] },
    lavender: { name: "Lavendel", dark: false, banner: "#b7a9d8", colors: ["#cdd6f5", "#d6e9f7", "#d8cdf0", "#e9c9ee", "#f3c9e3", "#e4d3f2", "#d1c4ea"] },
    sage: { name: "Salbei", dark: false, banner: "#9fbfa8", colors: ["#bcd9d3", "#c5dcc9", "#d6e2c8", "#ebd5b8", "#e2e6bc", "#d9d0b4", "#cfe3d8"] },
    ocean: { name: "Meer", dark: false, banner: "#8fb8cc", colors: ["#c3dcef", "#bfe7d9", "#c9d3f0", "#b5e0e6", "#cfe4f7", "#b7d7e8", "#d3e6ee"] },
    candy: { name: "Zuckerwatte", dark: false, banner: "#e7a9c4", colors: ["#c9e4f9", "#d5f0d0", "#e3d1f5", "#fcd0c0", "#f9c6de", "#fbe9b0", "#bfeee6"] },
    night: { name: "Nacht", dark: true, banner: "#4b6a73", colors: ["#7fb2c6", "#86c9a4", "#a995d6", "#e3a574", "#d98fb3", "#d9c36a", "#e58f8f"] }
  };
  const ORDER = ["hoeren", "wortschatz", "grammatik", "sprechen", "schreiben", "tests", "werte", "videos", "notizen"];
  APP.sections = {};
  APP.section = (id, def) => { APP.sections[id] = def; };
  APP.colorOf = id => { const th = APP.THEMES[APP.S.theme] || APP.THEMES.pastel, i = ORDER.indexOf(id); return i < 0 ? th.banner : th.colors[i % th.colors.length]; };

  function applyTheme() {
    const th = APP.THEMES[APP.S.theme] || APP.THEMES.pastel;
    document.body.classList.toggle("dark", !!th.dark);
    document.documentElement.style.setProperty("--banner", th.banner);
    document.documentElement.style.setProperty("--fs", (APP.S.fs || 15) + "px");
  }

  function nav() {
    const items = [{ id: "home", title: "Start", icon: "🌿" }].concat(APP.sections.lernweg ? [Object.assign({ id: "lernweg" }, APP.sections.lernweg)] : []).concat(ORDER.filter(id => APP.sections[id]).map(id => Object.assign({ id }, APP.sections[id])));
    $("#nav").innerHTML = items.map(s => '<button class="navbtn' + (APP.ui.view === s.id ? " on" : "") + '" data-go="' + s.id + '" style="--nc:' + APP.colorOf(s.id) + '"><span class="ic">' + s.icon + "</span>" + U.esc(s.title) + "</button>").join("");
  }

  APP.render = function () {
    applyTheme(); nav();
    const id = APP.ui.view, sec = APP.sections[id], st = $("#stage");
    document.documentElement.style.setProperty("--c", APP.colorOf(id));
    $("#title").textContent = sec ? sec.title : "Start";
    UI.stop(); UI.showTimer(false);
    st.scrollTop = 0;
    if (sec) sec.render(st, APP.ui.sub || {}); else home(st);
    UI.wireHints(st);
    if (APP.NOTES) APP.NOTES.pane();
  };
  APP.go = function (view, sub) { APP.ui.view = view; APP.ui.sub = sub || null; APP.saveUI(); $("#side").classList.remove("open"); APP.render(); };
  APP.sub = function (sub) { APP.go(APP.ui.view, sub); };

  function home(st) {
    const n = Object.values(APP.D.done).filter(v => v === 1).length;
    const tiles = ORDER.filter(id => APP.sections[id]).map(id => '<button class="tile" data-go="' + id + '" style="--c:' + APP.colorOf(id) + '"><b>' + APP.sections[id].icon + " " + U.esc(APP.sections[id].title) + "</b><small>" + U.esc(APP.sections[id].blurb || "") + "</small></button>").join("");
    st.innerHTML = '<div class="wrap">' +
      '<div class="card soft"><h3>Willkommen 🌿</h3><p>Hier übst du in deinem eigenen Tempo für die <b>ÖIF Integrationsprüfung B1</b>. Es gibt keine Termine und keinen Druck. Such dir einfach aus, worauf du heute Lust hast — auch 15 Minuten helfen.</p>' +
      '<p class="dim small">Here you practise at your own pace. No dates, no pressure — pick whatever feels good today.</p>' +
      (n ? '<p class="small">Du hast schon <b>' + n + "</b> Übungen richtig gelöst. 🌸</p>" : "") + "</div>" +
      nextCard() +
      saveCard() +
      '<h3>Bereiche</h3><div class="grid">' + tiles + "</div>" +
      '<h3>Was bei der Prüfung zählt</h3><div class="card"><p>Für <b>B1 gesamt</b> brauchst du:</p><ul><li><b>Sprechen</b> auf B1-Niveau, <b>und</b></li><li><b>Hören &amp; Lesen</b> <i>oder</i> <b>Schreiben</b> auf B1-Niveau.</li></ul>' +
      '<p class="dim small">Dazu kommt der Teil <b>Werte- und Orientierungswissen</b>. Deine Stärken (Hören, Lesen, Aussprache) zählen also schon viel! Schreiben ist dein Sicherheitsnetz.</p></div>' +
      '<h3>Ein ruhiger Gedanke</h3><div class="card">' + U.esc(UI.pick(CALM, 1)[0]) + "</div></div>";
  }
  function nextCard() {
    if (!APP.nextStep) return "";
    const s = APP.nextStep();
    return '<div class="card pnext"><span class="dim small">🧭 Dein Lernweg · nächster Schritt</span>' +
      (s ? '<button class="b primary" data-go="lernweg">▶ ' + U.esc(s.title) + "</button>" : '<button class="b" data-go="lernweg">Alles erledigt 🌸 — Lernweg ansehen</button>') + "</div>";
  }
  function saveCard() {
    const F = APP.file;
    if (F.dir && F.state === "ok") return '<div class="card small">💾 Dein Fortschritt wird automatisch in <b>' + U.esc(F.name) + '/OIF_B1_Lernen.b1l</b> gespeichert.</div>';
    if (F.dir) return '<div class="card soft small">💾 Der Ordner <b>' + U.esc(F.name) + '</b> muss wieder verbunden werden. <button class="b primary" data-file="reconnect">Wieder verbinden</button></div>';
    return '<div class="card soft small"><b>💾 Wo wird gespeichert?</b><br>Im Moment nur in diesem Browser. Wie bei Hedgehog kannst du einen <b>Ordner wählen</b> (z. B. in iCloud oder Google Drive) — dann wird alles automatisch in die Datei <b>OIF_B1_Lernen.b1l</b> gespeichert.' +
      '<div class="row" style="margin-top:8px">' + (F.ok ? '<button class="b primary" data-file="choose">📁 Ordner wählen</button>' : '<span class="dim">Ordner-Speichern ist in diesem Browser ausgeschaltet (Brave: <code>brave://flags/#file-system-access-api</code> → Enabled, dann neu starten).</span>') +
      '<button class="b" data-file="backup">⬇ Backup herunterladen</button></div></div>';
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-file]"); if (!b) return;
    if (b.dataset.file === "choose") await APP.chooseFolder(); else if (b.dataset.file === "reconnect") await APP.reconnect(); else APP.downloadBackup();
    if (APP.ui.view === "home") APP.render();
  });
  const CALM = [
    "Fehler sind beim Lernen ganz normal. Jeder Fehler zeigt dir, was du als Nächstes übst.",
    "Atme vor einer Übung dreimal ruhig ein und aus. Dein Kopf denkt dann klarer.",
    "Kurze, einfache Sätze sind bei B1 völlig in Ordnung — und oft besser als lange.",
    "Du lebst seit über zehn Jahren in Österreich. Du kannst schon viel mehr, als du denkst.",
    "Wenn du ein Wort nicht weißt: Sag es anders. Das ist eine Stärke, keine Schwäche.",
    "Lieber jeden Tag ein bisschen als selten sehr viel.",
    "Bei der Prüfung darfst du nachfragen: „Können Sie das bitte wiederholen?“ — das zählt sogar als gute Kommunikation."
  ];

  /* ---------- settings ---------- */
  function settings() {
    const vs = UI.voices();
    $("#settingsBody").innerHTML =
      '<div class="setrow"><label>Farben</label><div class="swatches">' + Object.keys(APP.THEMES).map(k => '<button class="swatch' + (APP.S.theme === k ? " on" : "") + '" data-theme="' + k + '">' + APP.THEMES[k].colors.slice(0, 5).map(c => '<i style="background:' + c + '"></i>').join("") + " " + APP.THEMES[k].name + "</button>").join("") + "</div></div>" +
      '<div class="setrow"><label>Schriftgröße</label><input type="range" min="13" max="20" value="' + (APP.S.fs || 15) + '" id="setFs"></div>' +
      '<div class="setrow"><label>Vorlese-Tempo</label><input type="range" min="0.6" max="1.2" step="0.05" value="' + (APP.S.rate || 0.9) + '" id="setRate"><span id="rateV">' + (APP.S.rate || 0.9) + '</span></div>' +
      '<div class="setrow"><label>Stimme</label><select id="setVoice"><option value="">automatisch' + (vs.length ? "" : " (keine deutsche Stimme gefunden)") + "</option>" + vs.map(v => '<option' + (v.name === APP.S.voice ? " selected" : "") + ">" + U.esc(v.name) + "</option>").join("") + '</select><button class="b" id="testVoice">🔊 Test</button></div>' +
      '<div class="setrow"><label>Hilfen</label><label><input type="checkbox" id="setEN"' + (APP.S.hintsEN !== false ? " checked" : "") + '> 🇬🇧 Englisch</label><label><input type="checkbox" id="setTR"' + (APP.S.hintsTR !== false ? " checked" : "") + "> 🇹🇷 Türkçe</label></div>" +
      '<p class="dim small">Wort nachschlagen: Wort markieren → Rechtsklick (Mac: mit zwei Fingern klicken). Bekannte Wörter kommen aus der App, andere werden online übersetzt (nur das markierte Wort wird gesendet).</p>' +
      '<p class="dim small">Rechtsklick irgendwo → 📝 Post-it hinzufügen, 📓 Markierung ins Notizbuch, ◧ Notizen neben jedem Bereich.</p>' +
      '<p class="dim small">Tipp für den Mac: Unter Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme kannst du weitere deutsche Stimmen (z. B. „Anna“) laden.</p>';
    $$("[data-theme]").forEach(b => b.addEventListener("click", () => { APP.S.theme = b.dataset.theme; APP.save(); APP.render(); settings(); }));
    $("#setFs").addEventListener("input", e => { APP.S.fs = +e.target.value; applyTheme(); APP.saveSoon(); });
    $("#setRate").addEventListener("input", e => { APP.S.rate = +e.target.value; $("#rateV").textContent = e.target.value; APP.saveSoon(); });
    $("#setVoice").addEventListener("change", e => { APP.S.voice = e.target.value; APP.save(); });
    $("#testVoice").addEventListener("click", () => UI.say("Grüß Gott! Schön, dass du heute übst."));
    $("#setEN").addEventListener("change", e => { APP.S.hintsEN = e.target.checked; APP.save(); APP.render(); });
    $("#setTR").addEventListener("change", e => { APP.S.hintsTR = e.target.checked; APP.save(); APP.render(); });
  }

  /* top-bar pill that shows where the data is saved */
  APP.onFileState = function () {
    const b = $("#btnFile"), F = APP.file; if (!b) return;
    const map = {
      local: ["Im Browser gespeichert", ""], none: ["Im Browser gespeichert · Ordner wählen?", ""],
      ok: ["Gespeichert in " + F.name + "/", ""], saving: ["Speichert…", ""],
      needs: ["Klicken: " + F.name + "/ wieder verbinden", "warn"], error: ["Speichern ging nicht: " + (F.msg || "Fehler"), "err"]
    };
    const m = map[F.state] || map.local; b.textContent = "💾 " + m[0]; b.className = "pill " + m[1];
    if (APP.ui.view === "home" && APP.sections && $("#stage") && APP._started) { const sc = $("#stage .wrap > .card:nth-child(2)"); if (sc && /Fortschritt|gespeichert|Ordner/.test(sc.textContent)) sc.outerHTML = saveCard(); }
    const info = $("#fileInfo"); if (info) info.textContent = F.dir ? "Alles wird automatisch in " + F.name + "/OIF_B1_Lernen.b1l gespeichert." : "Im Moment sind deine Karten und Notizen nur in diesem Browser. Wenn du einen Ordner wählst (z. B. in Google Drive oder iCloud), speichert die App alles in eine Datei dort — als Sicherung und für einen zweiten Computer.";
  };

  APP.start = function () {
    document.addEventListener("click", e => {
      const g = e.target.closest("[data-go]"); if (g) { APP.go(g.dataset.go); return; }
      if (e.target.closest("[data-back]")) { const s = APP.ui.sub || {}; APP.sub(s.parent || (s.tab && !s.topic ? { tab: s.tab } : null)); }
    });
    $("#btnMenu").addEventListener("click", () => $("#side").classList.toggle("open"));
    const dlg = $("#dlgFile");
    $("#btnFile").addEventListener("click", () => { APP.onFileState(); if (APP.file.state === "needs") APP.reconnect(); else dlg.showModal(); });
    $("#btnChoose").addEventListener("click", async () => { await APP.chooseFolder(); dlg.close(); });
    $("#btnReconnect").addEventListener("click", async () => { await APP.reconnect(); dlg.close(); });
    $("#btnBackup").addEventListener("click", APP.downloadBackup);
    $("#fileRestore").addEventListener("change", e => { if (e.target.files[0]) APP.restoreFrom(e.target.files[0]); e.target.value = ""; dlg.close(); });
    $("#btnUnlink").addEventListener("click", async () => { await APP.unlinkFolder(); dlg.close(); });
    $("#btnCloseFile").addEventListener("click", () => dlg.close());
    const ds = $("#dlgSettings");
    $("#btnSettings").addEventListener("click", () => { settings(); ds.showModal(); });
    $("#btnCloseSettings").addEventListener("click", () => ds.close());
    document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); APP.save(); APP.writeFileNow(); } });
    APP.render(); APP._started = true;
  };
})(window.APP);
