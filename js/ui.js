/* OIF_B1_Lernen — shared building blocks: exercise engine, hint toggles, timer, read-aloud (text-to-speech).
   Exercise item formats (data files use these):
     {t:"mc",   q, o:[...], a:index, h:"hint", s:"short explanation shown after checking"}
     {t:"tf",   q, a:true|false, h, s}
     {t:"gap",  q:"Ich bleibe zu Hause, [[weil]] ich krank [[bin]].", h, s}   typed gaps; [[a/b]] = several right answers, [[a|tip]] = own tip for this gap
     {t:"order",w:"Am Montag gehe ich zum Arzt.", h, s}                      build the sentence from shuffled words
     {t:"open", q, m:"model answer", h}                                     free answer, she compares with a model
   Hints never give the answer; the solution only appears after she pressed "Prüfen" once. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$;
  const UI = (APP.UI = {});

  /* ---------- small helpers ---------- */
  UI.norm = s => String(s || "").toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[„“"'.,!?;:()]/g, " ").replace(/\s+/g, " ").trim();
  UI.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  UI.pick = (a, n) => UI.shuffle(a).slice(0, n);
  /* tiny markup for teaching texts: **bold**, _italic_, `kbd`, line breaks */
  UI.md = s => U.esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/_(.+?)_/g, "<i>$1</i>").replace(/`(.+?)`/g, '<span class="kbd">$1</span>').replace(/\n/g, "<br>");
  UI.hintHTML = (h, label) => h ? '<button class="ghost hintbtn" type="button">💡 ' + (label || "Tipp") + '</button>' : "";
  UI.wireHints = root => $$(".hintbtn", root).forEach(b => {
    if (b._w) return; b._w = 1;
    b.addEventListener("click", () => {
      const box = b.closest(".ex,.card,.part").querySelector(".hint");
      if (box) box.hidden = !box.hidden;
    });
  });
  UI.mark = (key, ok) => { if (!key) return; const D = APP.D.done; if (D[key] !== 1) D[key] = ok ? 1 : 0; APP.saveSoon(); };
  UI.countDone = prefix => Object.keys(APP.D.done).filter(k => k.startsWith(prefix) && APP.D.done[k] === 1).length;

  /* ---------- per-gap tips ----------
     [[answer/alt|tip]] gives a gap its own tip. Items with autoTips get a tip guessed from the answer's word type
     (never the word itself; a second tap adds the first letter). */
  const gapParts = m => { const [a, t] = m.slice(2, -2).split("|"); return { ans: a.split("/"), tip: t || "" }; };
  const W = (list, de, tr) => ({ set: new Set(list.split(" ")), de, tr });
  const KINDS = [
    W("weil denn", "Ein Verbinder für einen **Grund** (warum?).", "Bir **neden** bağlacı (neden?)."),
    W("deshalb darum deswegen daher", "Ein Verbinder für eine **Folge** — danach kommt sofort das Verb.", "Bir **sonuç** bağlacı — hemen ardından fiil gelir."),
    W("ob", "Eine **indirekte Ja/Nein-Frage** beginnt hier („ich möchte fragen, …“).", "Burada **dolaylı evet/hayır sorusu** başlıyor."),
    W("dass", "Ein Verbinder nach „sagen, denken, hoffen, wissen …“ — das Verb geht ans Ende.", "„söylemek, düşünmek, ummak …“ sonrası bağlaç — fiil sona gider."),
    W("aber obwohl trotzdem sondern", "Ein Verbinder für einen **Gegensatz**.", "Bir **zıtlık** bağlacı."),
    W("und oder", "Ein kleiner Verbinder, der zwei Teile verbindet.", "İki parçayı bağlayan küçük bir bağlaç."),
    W("wenn als damit falls bevor nachdem während", "Ein Verbinder für **Zeit, Bedingung oder Ziel** — das Verb geht ans Ende.", "**Zaman, koşul veya amaç** bağlacı — fiil sona gider."),
    W("wann wie was wo warum wer welche welcher welches woher wohin", "Ein **Fragewort** (W-Wort).", "Bir **soru kelimesi** (W-kelimesi)."),
    W("am im um für mit bei beim zum zur von vom ab an auf in nach seit aus zu über vor bis ohne gegen durch unter", "Eine kleine **Präposition** (Zeit oder Ort?).", "Küçük bir **edat** (zaman mı, yer mi?)."),
    W("der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner", "Ein **Artikel** — welcher Fall (Kasus) passt hier?", "Bir **artikel** — burada hangi hâl (Kasus) uyar?"),
    W("ihnen sie ich mir mich dich dir uns euch ihm ihr sich es er wir mein meine meinen meinem unser unsere ihre ihren", "Ein **Pronomen** — wer ist gemeint?", "Bir **zamir** — kim kastediliyor?"),
    W("muss müssen kann können könnte könnten möchte möchten darf dürfen soll sollen will wollen sollte würde würden", "Ein **Modalverb** (müssen, können, möchten …) oder „würde“.", "Bir **modal fiil** (müssen, können, möchten …) veya „würde“."),
    W("bin ist sind war waren bist habe hat haben hatte hatten hätte wäre wird werde", "Eine Form von **sein, haben oder werden**.", "**sein, haben veya werden** fiilinin bir hâli."),
    W("sehr nicht noch schon auch immer oft gern gerne leider bitte hier dort jetzt", "Ein kleines **Adverb** (sehr, schon, leider …).", "Küçük bir **zarf** (sehr, schon, leider …)."),
  ];
  function autoTip(a) {
    const w = a.trim(), lw = w.toLowerCase();
    const k = KINDS.find(k => k.set.has(lw));
    if (k) return { de: k.de, tr: k.tr };
    if (w.includes(" ")) return { de: "Hier fehlen **mehrere Wörter**.", tr: "Burada **birden fazla kelime** eksik." };
    if (/^[A-ZÄÖÜ]/.test(w)) return { de: "Ein **Nomen** (groß geschrieben). Welches Ding oder welche Person passt?", tr: "Bir **isim** (büyük harfle). Hangi şey veya kişi uyar?" };
    if (/zu/.test(lw.slice(1, -2)) && /en$/.test(lw)) return { de: "Ein Verb im **Infinitiv mit „zu“** (z. B. an-zu-rufen) — nach „um …“ oder „ich bitte Sie, …“.", tr: "**„zu“lu mastar** (ör. an-zu-rufen) — „um …“ veya „ich bitte Sie, …“ sonrası." };
    if (/^ge.+(t|en)$/.test(lw)) return { de: "Ein **Partizip II** (Perfekt: habe/bin … ge…t/en). Das Verb steht am Satzende.", tr: "Bir **Partizip II** (Perfekt: habe/bin … ge…t/en). Fiil cümle sonunda." };
    if (/en$/.test(lw)) return { de: "Ein **Verb** — wahrscheinlich im Infinitiv am Satzende (nach Modalverb) oder in der wir/sie-Form.", tr: "Bir **fiil** — muhtemelen cümle sonunda mastar (modal fiilden sonra) ya da wir/sie hâli." };
    return { de: "Ein **Verb, Adjektiv oder Adverb**. Fehlt dem Satz noch ein Verb? Sonst: wie ist etwas?", tr: "Bir **fiil, sıfat veya zarf**. Cümlede fiil eksik mi? Değilse: bir şey nasıl?" };
  }
  function gapTip(it, p) {
    const t = p.tip ? { de: p.tip, tr: "" } : it.autoTips ? autoTip(p.ans[0]) : null;
    if (!t) return "";
    const TR = APP.S.hintsTR !== false && t.tr ? '<span class="tr">🇹🇷 ' + UI.md(t.tr) + "</span>" : "";
    const first = it.autoTips ? '<span class="more" hidden>Beginnt mit „' + U.esc(p.ans[0].charAt(0)) + "…“ · " + p.ans[0].length + " Buchstaben</span>" : "";
    return '<button type="button" class="gtip" title="Tipp für dieses Wort">💡</button><span class="gtipbox" hidden>' + UI.md(t.de) + TR + first + "</span>";
  }

  /* ---------- the exercise engine ---------- */
  function itemHTML(it, n) {
    let body = "";
    if (it.t === "mc") {
      body = '<div class="q">' + UI.md(it.q) + '</div><div class="opts' + (it.inline ? " inline" : "") + '">' +
        it.o.map((o, i) => '<label class="opt"><input type="radio" name="r' + n + '" value="' + i + '"><span>' + (it.letters === false ? "" : "<b>" + "abcdefghij"[i] + ".</b> ") + UI.md(o) + "</span></label>").join("") + "</div>";
    } else if (it.t === "tf") {
      body = '<div class="q">' + UI.md(it.q) + '</div><div class="opts inline">' +
        '<label class="opt"><input type="radio" name="r' + n + '" value="1"><span>richtig</span></label>' +
        '<label class="opt"><input type="radio" name="r' + n + '" value="0"><span>falsch</span></label></div>';
    } else if (it.t === "gap") {
      let g = 0;
      body = '<div class="q gaptext">' + it.q.split(/(\[\[.+?\]\])/).map(seg => {
        if (!/^\[\[/.test(seg)) return U.esc(seg);
        const p = gapParts(seg), w = Math.max(70, Math.min(220, p.ans[0].length * 11 + 24));
        return '<span class="gapw"><input class="gap" data-g="' + (g++) + '" style="width:' + w + 'px" autocomplete="off" spellcheck="false">' + gapTip(it, p) + "</span>";
      }).join("").replace(/\n/g, "<br>") + "</div>";
    } else if (it.t === "order") {
      const words = it.w.replace(/[.?!]$/, "").split(/\s+/);
      body = '<div class="q">' + (it.q ? UI.md(it.q) : "Bilde den Satz:") + '</div><div class="chips target"></div><div class="chips pool">' +
        UI.shuffle(words).map(w => '<button type="button" class="chip">' + U.esc(w) + "</button>").join("") + "</div>";
    } else if (it.t === "open") {
      body = '<div class="q">' + UI.md(it.q) + '</div><textarea rows="3" placeholder="Deine Antwort…"></textarea>';
    }
    return '<div class="ex" data-n="' + n + '"><span class="n">' + (it.num || n + 1) + "</span>" + body +
      '<div class="exbar"><button type="button" class="b chk">' + (it.t === "open" ? "Musterlösung" : "Prüfen") + "</button>" + UI.hintHTML(it.h) +
      '<button type="button" class="ghost solbtn" hidden>Lösung zeigen</button><span class="fb"></span></div>' +
      (it.h ? '<div class="hint" hidden>' + UI.md(it.h) + UI.trBtn(it.h, it.htr) + "</div>" : "") + '<div class="solbox"></div></div>';
  }
  function answerText(it) {
    if (it.t === "mc") return "abcdefghij"[it.a] + ". " + it.o[it.a];
    if (it.t === "tf") return it.a ? "richtig" : "falsch";
    if (it.t === "gap") return (it.q.match(/\[\[(.+?)\]\]/g) || []).map(m => gapParts(m).ans[0]).join(" · ");
    if (it.t === "order") return it.w;
    return it.m || "";
  }
  function check(it, el) {
    if (it.t === "mc" || it.t === "tf") {
      const r = $("input:checked", el); if (!r) return null;
      const want = it.t === "mc" ? String(it.a) : (it.a ? "1" : "0");
      $$(".opt", el).forEach(o => o.classList.remove("right", "wrong"));
      r.closest(".opt").classList.add(r.value === want ? "right" : "wrong");
      return r.value === want;
    }
    if (it.t === "gap") {
      const answers = (it.q.match(/\[\[(.+?)\]\]/g) || []).map(m => gapParts(m).ans);
      let all = true, any = false;
      $$("input.gap", el).forEach((inp, i) => {
        if (inp.value.trim()) any = true;
        const ok = answers[i].some(a => UI.norm(a) === UI.norm(inp.value));
        inp.classList.toggle("right", ok); inp.classList.toggle("wrong", !ok); if (!ok) all = false;
      });
      return any ? all : null;
    }
    if (it.t === "order") {
      const got = $$(".target .chip", el).map(c => c.textContent).join(" ");
      if (!got) return null;
      const okList = [it.w].concat(it.alt || []);
      return okList.some(w => UI.norm(w) === UI.norm(got));
    }
    return true;
  }
  /* render a list of items into el. opts: {key:"g.v2", onScore(right,total), checkAll:true} */
  UI.exercises = function (el, items, opts) {
    opts = opts || {};
    el.innerHTML = items.map((it, i) => itemHTML(it, i)).join("") +
      (opts.checkAll === false ? "" : '<div class="row"><button type="button" class="b primary allchk">Alle prüfen</button><span class="spacer"></span><span class="score" hidden></span></div>');
    $$(".ex", el).forEach(ex => {
      const it = items[+ex.dataset.n], key = opts.key ? opts.key + "." + (it.id || ex.dataset.n) : null;
      if (it.t === "order") {
        const target = $(".target", ex), pool = $(".pool", ex);
        pool.addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c) return; const t = c.cloneNode(true); t._src = c; c.classList.add("used"); target.appendChild(t); ex.classList.remove("ok", "no"); });
        target.addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c) return; c._src.classList.remove("used"); c.remove(); ex.classList.remove("ok", "no"); });
      }
      if (it.t === "gap") $$("input.gap", ex).forEach(inp => inp.addEventListener("keydown", e => { if (e.key === "Enter") $(".chk", ex).click(); }));
      /* per-gap 💡: first tap shows the tip, second tap adds the first letter, third closes */
      $$(".gtip", ex).forEach(b => b.addEventListener("click", () => {
        const box = b.nextElementSibling, more = $(".more", box);
        if (box.hidden) { $$(".gtipbox", ex).forEach(x => x.hidden = true); box.hidden = false; }
        else if (more && more.hidden) more.hidden = false;
        else box.hidden = true;
      }));
      $(".chk", ex).addEventListener("click", () => {
        const fb = $(".fb", ex), sol = $(".solbtn", ex);
        if (it.t === "open") { $(".solbox", ex).innerHTML = '<div class="sol"><b>Musterlösung:</b><br>' + UI.md(it.m || "") + "</div>"; UI.mark(key, true); return; }
        const r = check(it, ex);
        if (r === null) { fb.textContent = "Bitte zuerst antworten."; return; }
        ex.classList.toggle("ok", r); ex.classList.toggle("no", !r);
        fb.innerHTML = r ? "✓ Richtig!" + (it.s ? " " + UI.md(it.s) : "") : ($(".gtip", ex) ? "Noch nicht ganz. Tippe auf 💡 neben einem roten Feld." : "Noch nicht ganz. Schau dir den Tipp an oder versuch es nochmal.");
        sol.hidden = r; ex._res = r; UI.mark(key, r);
      });
      $(".solbtn", ex).addEventListener("click", () => {
        $(".solbox", ex).innerHTML = '<div class="sol"><b>Lösung:</b> ' + U.esc(answerText(it)) + (it.autoTips ? '<br><span class="dim small">Manchmal passt auch ein anderes Wort. Wenn deins anders ist, aber Sinn ergibt, frag jemanden — es kann trotzdem richtig sein.</span>' : "") + (it.s ? "<br>" + UI.md(it.s) : "") + "</div>";
      });
    });
    UI.wireHints(el);
    const all = $(".allchk", el);
    if (all) all.addEventListener("click", () => {
      let right = 0, total = 0;
      $$(".ex", el).forEach(ex => { const it = items[+ex.dataset.n]; if (it.t === "open") return; total++; $(".chk", ex).click(); if (ex._res) right++; });
      const sc = $(".score", el); sc.hidden = false;
      sc.textContent = right + " von " + total + " richtig" + (right === total ? " — wunderbar! 🌸" : right >= total * 0.6 ? " — gut gemacht!" : " — jeder Versuch hilft. 🌱");
      if (opts.onScore) opts.onScore(right, total);
    });
  };

  /* ---------- timer: stopwatch (+) or countdown (−), lives in the top bar ---------- */
  const T = (UI.timer = { mode: "up", sec: 0, min: 10, run: false, h: null });
  function fmt(s) { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }
  function chime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523, 659, 784].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; o.type = "sine";
        g.gain.setValueAtTime(0, ctx.currentTime + i * .25); g.gain.linearRampToValueAtTime(.12, ctx.currentTime + i * .25 + .05);
        g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + i * .25 + 1.2);
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * .25); o.stop(ctx.currentTime + i * .25 + 1.3);
      });
    } catch (e) { }
  }
  function paint() {
    const box = $("#timerSlot .timer"); if (!box) return;
    $(".tv", box).textContent = fmt(T.mode === "up" ? T.sec : T.min * 60 - T.sec);
    $(".go", box).textContent = T.run ? "Pause" : "Start";
    $(".tmin", box).hidden = T.mode === "up";
  }
  function tick() {
    T.sec++;
    if (T.mode === "down" && T.sec >= T.min * 60) { stop(); chime(); $("#timerSlot .timer").classList.add("end"); APP.toast("Die Zeit ist um. Kein Stress — du kannst in Ruhe fertig machen."); }
    paint();
  }
  function stop() { T.run = false; clearInterval(T.h); paint(); }
  UI.showTimer = function (on, preset) {
    const slot = $("#timerSlot");
    if (!on) { slot.innerHTML = ""; return; }
    if (preset) { stop(); T.mode = "down"; T.min = preset; T.sec = 0; }
    slot.innerHTML = '<div class="timer" title="Stoppuhr oder Countdown — ganz wie du willst"><span>⏱</span>' +
      '<select class="tmode"><option value="up">Stoppuhr ＋</option><option value="down">Countdown −</option></select>' +
      '<input class="tmin" type="number" min="1" max="120" value="' + T.min + '" title="Minuten"><span class="tv">00:00</span>' +
      '<button class="go">Start</button><button class="rs" title="Zurücksetzen">↺</button></div>';
    const box = $(".timer", slot); $(".tmode", box).value = T.mode;
    $(".tmode", box).addEventListener("change", e => { stop(); T.mode = e.target.value; T.sec = 0; box.classList.remove("end"); paint(); });
    $(".tmin", box).addEventListener("change", e => { T.min = Math.max(1, +e.target.value || 1); if (!T.run) T.sec = 0; paint(); });
    $(".go", box).addEventListener("click", () => { if (T.run) stop(); else { if (T.mode === "down" && T.sec >= T.min * 60) T.sec = 0; box.classList.remove("end"); T.run = true; T.h = setInterval(tick, 1000); paint(); } });
    $(".rs", box).addEventListener("click", () => { stop(); T.sec = 0; box.classList.remove("end"); paint(); });
    paint();
  };

  /* ---------- read aloud (the browser's own German voices; used for Hören and vocabulary) ---------- */
  const synth = window.speechSynthesis;
  UI.voices = () => synth ? synth.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => (/AT/i.test(b.lang) - /AT/i.test(a.lang))) : [];
  if (synth) synth.onvoiceschanged = () => { UI._v = UI.voices(); };
  function voice(which) {
    const vs = UI.voices(); if (!vs.length) return null;
    const pref = vs.find(v => v.name === APP.S.voice);
    if (which === 1) return pref || vs[0];
    const other = vs.filter(v => v !== (pref || vs[0]));
    return other[0] || pref || vs[0];
  }
  UI.canSpeak = () => !!synth || !!(APP.DATA && APP.DATA.audioKeys);
  /* pre-recorded MP3s (audio/<key>.mp3, list in data/audio_index.js); key = hash of the spoken lines */
  UI.audioKey = lines => { const s = lines.map(l => (l.s || "A") + ":" + l.t).join("|"); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(16); };
  UI.playMp3 = function (lines, onEnd) {
    const keys = APP.DATA && APP.DATA.audioKeys; if (!keys) return false;
    const k = UI.audioKey(lines); if (!keys.has(k)) return false;
    UI.stop(); const a = new Audio("audio/" + k + ".mp3"); a.playbackRate = Math.max(0.7, Math.min(1.2, (APP.S.rate || 0.9) / 0.9));
    if (onEnd) a.onended = onEnd; a.play().catch(() => APP.toast("Audio konnte nicht abgespielt werden.")); UI._audio = a; return true;
  };
  UI.stop = () => { if (synth) synth.cancel(); if (UI._audio) { UI._audio.pause(); UI._audio = null; } };
  /* lines: string or [{s:"A"|"B"|"N", t:"..."}]; speakers A/N use voice 1, B uses voice 2 (or a different pitch) */
  UI.say = function (lines, onEnd) {
    if (typeof lines === "string") lines = [{ s: "A", t: lines }];
    if (UI.playMp3 && UI.playMp3(lines, onEnd)) return;          /* pre-recorded audio if it exists */
    if (!synth) { APP.toast("Dein Browser kann leider nicht vorlesen."); return; }
    if (!UI.voices().length) { APP.toast("Keine deutsche Stimme auf diesem Computer gefunden. Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → Deutsch (Anna) laden. Windows: Einstellungen → Zeit und Sprache → Sprache → Deutsch → Sprachausgabe."); return; }
    synth.cancel();
    setTimeout(() => lines.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(l.t.replace(/^[A-ZÄÖÜa-zäöü .]+:\s/, ""));
      const v = voice(l.s === "B" ? 2 : 1); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "de-DE";
      u.rate = APP.S.rate || 0.9; u.pitch = l.s === "B" && voice(2) === voice(1) ? 1.25 : 1;
      if (i === lines.length - 1 && onEnd) u.onend = onEnd;
      synth.speak(u);
    }), 120);   /* Chrome/Brave drop an utterance spoken right after cancel() */
  };
  UI.sayBtn = text => '<button type="button" class="say" data-say="' + U.esc(text) + '" title="Vorlesen">🔊</button>';
  document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) UI.say(b.dataset.say); });

  /* ---------- reading texts with clickable vocabulary: {{Wort|Bedeutung}} ---------- */
  UI.glossText = function (s) {
    return U.esc(s).replace(/\{\{(.+?)\|(.+?)\}\}/g, (m, w, g) => '<span class="vw" data-w="' + w + '" data-g="' + g + '">' + w + "</span>");
  };
  UI.glossList = s => { const out = []; String(s).replace(/\{\{(.+?)\|(.+?)\}\}/g, (m, w, g) => { out.push([w, g]); }); return out; };
  UI.plain = s => String(s).replace(/\{\{(.+?)\|(.+?)\}\}/g, "$1");
  document.addEventListener("click", e => {
    const w = e.target.closest(".vw"); if (!w) return;
    e.stopPropagation(); UI.wordPopup(w.dataset.w, e.clientX, e.clientY, "", w.dataset.g);
  });
  /* add a word to her cards (used from reading glossaries) */
  UI.addCard = function (de, en, ex, tr, extra) {
    extra = extra || {};
    const m = de.match(/^(der|die|das)\s+(.+)$/i);
    const c = { id: U.uid(), de: m ? m[2] : de, art: m ? m[1].toLowerCase() : "", pl: extra.pl || "", forms: extra.forms || "", en: en, tr: tr || "", ex: ex || "", own: true, src: "text", box: 0 };
    const loc = UI.lookupLocal(c.de); if (loc) { c.pl = c.pl || loc.pl || ""; c.forms = c.forms || loc.forms || ""; c.art = c.art || loc.art || ""; c.tr = c.tr || loc.tr || ""; c.en = c.en || loc.en; }
    if (APP.D.cards.some(k => UI.norm(k.de) === UI.norm(c.de))) { APP.toast("„" + c.de + "“ ist schon in deinen Karten."); return; }
    APP.D.cards.push(c); APP.save(); APP.toast("„" + c.de + "“ zu deinen Karten hinzugefügt. 🌱");
  };

  /* ---------- translation: local first (vocab pool, her cards, text glossaries), then MyMemory online.
     Only the selected word/hint text is sent; results are cached in localStorage. ---------- */
  const TKEY = "oifb1lernen.tr";
  let tcache = {}; try { tcache = JSON.parse(localStorage.getItem(TKEY) || "{}"); } catch (e) { }
  UI.translateFrom = async function (text, from, to) {
    const k = from + to + "|" + text; if (tcache[k]) return tcache[k];
    const r = await fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text.slice(0, 480)) + "&langpair=" + from + "|" + to);
    const j = await r.json(); let t = j && j.responseData && j.responseData.translatedText || "";
    if (/MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(t)) t = "";
    if (t) { tcache[k] = t; try { localStorage.setItem(TKEY, JSON.stringify(tcache)); } catch (e) { } }
    return t;
  };
  UI.translate = (text, lang) => UI.translateFrom(text, "de", lang);
  UI.lookupLocal = function (w) {
    const n = UI.norm(w).replace(/^(der|die|das) /, "");
    const tr = APP.DATA.vocabTR || {}, fm = APP.DATA.vocabForms || {};
    const c = (APP.D.cards || []).find(x => UI.norm(x.de) === n);
    if (c) return { de: c.de, en: c.en, tr: c.tr || tr[c.de] || "", ex: c.ex, art: c.art, pl: c.pl, forms: c.forms || fm[c.de] || "", have: true };
    const p = (APP.DATA.vocab || []).find(x => UI.norm(x.de) === n || UI.norm(x.pl) === n);
    if (p) return { de: p.de, en: p.en, tr: tr[p.de] || "", ex: p.ex, art: p.art, pl: p.pl, forms: fm[p.de] || "" };
    return null;
  };
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  UI.wordPopup = async function (word, x, y, sentence, presetEn) {
    closePop();
    word = word.trim().replace(/^[„"'(]+|[.,;:!?“"')]+$/g, ""); if (!word) return;
    pop = document.createElement("div"); pop.className = "wpop";
    pop.style.left = Math.max(8, Math.min(x, innerWidth - 360)) + "px"; pop.style.top = Math.max(8, Math.min(y + 8, innerHeight - 420)) + "px";
    document.body.appendChild(pop);
    const me = pop, loc = UI.lookupLocal(word);
    const st = { loading: true, r: null, sent: { tr: "", en: "" } };
    const paint = () => {
      if (pop !== me) return;
      const r = st.r || {}, lemma = (loc && loc.de) || r.lemma || word, art = (loc && loc.art) || r.art || "", pl = (loc && loc.pl) || r.pl || "";
      const formsC = (loc && loc.forms) || (r.prt && r.pp ? r.prt + " · " + (r.aux ? r.aux + " " : "") + r.pp : "");   /* compact: verschob · hat verschoben */
      const forms = formsC ? formsC.replace(/^(.*?) · (.*)$/, "Präteritum: $1 · Perfekt: $2") : "";
      const enList = (r.en || []).slice(0, 5), trD = r.trDict || [];
      const enDefault = (loc && loc.en) || presetEn || enList.slice(0, 2).map(s => s.replace(/\(.*?\)/g, "").trim()).join("; ");
      const trTerms = trD.concat(r.trMT ? [r.trMT] : []).join(";").split(/[;,]/).map(x => x.trim()).filter((x, i, a) => x && a.indexOf(x) === i);
      const trDefault = (loc && loc.tr) || trTerms.slice(0, 6).join(", ");
      const keepEn = $("#wpEn", me), keepTr = $("#wpTr", me);
      const enVal = keepEn && keepEn.dataset.touched ? keepEn.value : enDefault, trVal = keepTr && keepTr.dataset.touched ? keepTr.value : trDefault;
      me.innerHTML = '<div class="row"><b style="font-size:1.1em">' + U.esc((art ? art + " " : "") + lemma) + "</b>" + UI.sayBtn((art ? art + " " : "") + lemma) + '<span class="spacer"></span><button class="ghost" data-x>✕</button></div>' +
        (r.base && !loc ? '<div class="dim small">„' + U.esc(word) + '“ → Grundform: <b>' + U.esc(r.base) + "</b></div>" : "") +
        (pl ? '<div class="small">Plural: ' + U.esc(pl) + "</div>" : "") +
        (forms ? '<div class="small"><b>' + U.esc(forms) + "</b></div>" : "") +
        (enList.length ? '<div class="small" style="margin-top:6px">🇬🇧 <b>Bedeutungen</b><ol style="margin:2px 0;padding-left:20px">' + enList.map(s => "<li>" + U.esc(s) + "</li>").join("") + "</ol></div>" : "") +
        (trD.length ? '<div class="small">🇹🇷 <b>Sözlük</b> (Wiktionary): ' + U.esc(trD.join("; ")) + "</div>" : "") +
        (r.trMT ? '<div class="small">🇹🇷 <b>makine çevirisi</b>: ' + U.esc(r.trMT) + "</div>" : "") +
        (st.sent.tr || st.sent.en ? '<div class="small" style="margin-top:6px;border-top:1px dashed var(--line);padding-top:4px"><b>Im Satz:</b> <i>' + U.esc(sentence) + "</i>" + (st.sent.tr ? "<br>🇹🇷 " + U.esc(st.sent.tr) : "") + (st.sent.en ? "<br>🇬🇧 " + U.esc(st.sent.en) : "") + "</div>" : "") +
        (st.loading ? '<div class="dim small" style="margin:6px 0">Suche im Wörterbuch …</div>' : (!loc && r && !r.found ? '<div class="dim small" style="margin:6px 0">Im Wörterbuch nicht gefunden.</div>' : "")) +
        (loc && loc.have ? '<div class="dim small" style="margin-top:8px">✓ schon in deinen Karten</div>' :
          '<div style="margin-top:8px;border-top:1px solid var(--line);padding-top:8px"><div class="dim small">Für die Karte (du kannst es ändern):</div>' +
          '<div class="row" style="margin-top:4px">🇬🇧 <input type="text" id="wpEn" value="' + U.esc(enVal) + '" style="flex:1"></div>' +
          '<div class="row" style="margin-top:4px">🇹🇷 <input type="text" id="wpTr" value="' + U.esc(trVal) + '" style="flex:1"></div>' +
          '<div class="row" style="margin-top:6px"><button class="b primary" data-save>＋ Als Karte speichern</button></div></div>') +
        '<div class="dim" style="font-size:11px;margin-top:6px">Quellen: ' + (loc ? "App-Wortschatz, " : "") + 'Wiktionary (CC BY-SA)' + (r.trMT || st.sent.tr ? ", MyMemory (maschinell)" : "") + "</div>";
      ["#wpEn", "#wpTr"].forEach(id => { const i = $(id, me); if (i) i.addEventListener("input", () => { i.dataset.touched = 1; }); });
      if (keepEn && keepEn.dataset.touched && $("#wpEn", me)) $("#wpEn", me).dataset.touched = 1;
      if (keepTr && keepTr.dataset.touched && $("#wpTr", me)) $("#wpTr", me).dataset.touched = 1;
      const s = $("[data-save]", me);
      if (s) s.addEventListener("click", () => {
        UI.addCard((art ? art + " " : "") + lemma, $("#wpEn", me).value.trim(), sentence || (loc && loc.ex) || "", $("#wpTr", me).value.trim(), { pl, forms: formsC });
        closePop();
      });
      $("[data-x]", me).addEventListener("click", closePop);
    };
    paint();
    const jobs = [];
    if (APP.LOOK) jobs.push(APP.LOOK.lookup(word).then(r => { st.r = r; }).catch(() => { }));
    if (sentence && sentence.split(" ").length > 2) {
      jobs.push(UI.translateFrom(sentence, "de", "tr").then(t => { st.sent.tr = t; paint(); }).catch(() => { }));
      jobs.push(UI.translateFrom(sentence, "de", "en").then(t => { st.sent.en = t; paint(); }).catch(() => { }));
    }
    await Promise.all(jobs); st.loading = false; paint();
  };
  /* right-click on a highlighted word anywhere in the app */
  document.addEventListener("contextmenu", e => {
    if (e.target.closest("input,textarea")) return;
    if (e.target.closest(".postit,.cmenu,.wpop")) return;
    const sel = String(window.getSelection() || "").trim();
    e.preventDefault();
    let sentence = "";
    if (sel) try { const t = window.getSelection().anchorNode.textContent || ""; const m = t.match(new RegExp("[^.!?\\n]*" + sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^.!?\\n]*[.!?]?")); sentence = m ? m[0].trim().slice(0, 160) : ""; } catch (er) { }
    if (APP.NOTES) APP.NOTES.menu(e, sel, sentence); else if (sel) UI.wordPopup(sel, e.clientX, e.clientY, sentence);
  });
  document.addEventListener("mousedown", e => { if (pop && !e.target.closest(".wpop")) closePop(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
  /* Turkish for a hint: hand-written if the item has "htr", otherwise translated on demand */
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-trh]"); if (!b) return;
    const box = b.closest(".hint"), out = $(".trout", box); if (!out) return;
    if (!out.hidden && out.textContent) { out.hidden = true; return; }
    out.hidden = false;
    if (b.dataset.tr) { out.textContent = "🇹🇷 " + b.dataset.tr; return; }
    out.textContent = "🇹🇷 …";
    try { const t = await UI.translate(b.dataset.trh, "tr"); out.textContent = "🇹🇷 " + (t || "(çeviri bulunamadı)"); }
    catch (er) { out.textContent = "🇹🇷 (çevrimdışı — internet gerekli)"; }
  });
  UI.trBtn = (de, tr) => APP.S.hintsTR === false ? "" : ' <button type="button" class="ghost small" data-trh="' + U.esc(String(de).replace(/\*\*|_|`/g, "")) + '"' + (tr ? ' data-tr="' + U.esc(tr) + '"' : "") + '>🇹🇷 Türkçe</button><div class="trout" hidden></div>';

  /* ---------- simple list/tile helpers for the section screens ---------- */
  UI.tiles = (list, attr) => '<div class="grid">' + list.map(x => '<button class="tile" ' + attr + '="' + x.id + '"><span class="done">' + (x.done || "") + "</span><b>" + U.esc(x.title) + "</b><small>" + U.esc(x.sub || "") + "</small></button>").join("") + "</div>";
  UI.backBtn = label => '<button class="b back" data-back>← ' + (label || "Zurück") + "</button>";
})(window.APP);
