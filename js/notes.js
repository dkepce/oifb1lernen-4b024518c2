/* OIF_B1_Lernen — Notizbuch + Post-its.
   D.notebook: [{id, title, text, created, updated}]   her notebook pages
   D.postits:  [{id, text, quote, color, ctx:{view, sub, label}, created}]   small coloured notes
   Three places show them: the section "Notizen", the side pane (#npane, next to any tab) and the
   right-click menu (anywhere: lookup, new post-it, selection into the notebook, pane on/off).
   Every textarea/input carries data-nb / data-nbt / data-pi = id; one delegated handler saves and
   keeps the other open copies of the same note in sync. */
(function (APP) {
  const U = APP.U, $ = U.$, $$ = U.$$, UI = APP.UI;
  const N = (APP.NOTES = {});
  const COLORS = { gelb: "#fff59d", rosa: "#f8bbd0", gruen: "#c5e1a5", blau: "#b3e5fc", orange: "#ffcc80", lila: "#d1c4e9" };
  N.COLORS = COLORS;
  const FIXED = ["gelb", "rosa", "gruen", "blau", "orange"];   // last slot = her own colour (picker) + her saved colours in APP.S.postitSaved
  const colOf = c => COLORS[c] || (/^#[0-9a-f]{6}$/i.test(c || "") ? c : COLORS.gelb);
  N.colOf = colOf;
  const saved = () => (APP.S.postitSaved = APP.S.postitSaved || []);
  /* colour row: 5 fixed dots, her saved colours (double-click removes), 🎨 picker, 💾 save current colour */
  function dots(cur, id) {
    const d = (k, extra) => '<button class="pdot' + (k === cur ? " on" : "") + '" style="background:' + colOf(k) + '" data-pc="' + k + '"' + (extra || "") + "></button>";
    const own = /^#/.test(cur || "") ? cur : (saved()[0] || "#ffffff");
    return '<span class="pdots"' + (id ? ' data-pdid="' + id + '"' : "") + ">" + FIXED.map(k => d(k)).join("") +
      saved().map(k => d(k, ' data-csaved title="Gespeicherte Farbe · Doppelklick: entfernen"')).join("") +
      '<label class="pdot pick' + (/^#/.test(cur || "") && saved().indexOf(cur) < 0 ? " on" : "") + '" title="Eigene Farbe wählen" style="background:' + own + '"><input type="color" data-pcc value="' + own + '"></label>' +
      '<button class="ghost px psave" data-psave title="Diese Farbe speichern">💾</button></span>';
  }
  function saveColor(c) {
    if (!/^#/.test(c || "")) { APP.toast("Wähle zuerst mit 🎨 eine eigene Farbe."); return false; }
    if (saved().indexOf(c) < 0) { saved().push(c); if (saved().length > 8) saved().shift(); APP.save(); APP.toast("🎨 Farbe gespeichert"); }
    return true;
  }
  const D = () => APP.D;
  const fixed = () => { D().notebook = D().notebook || []; D().postits = D().postits || []; };
  const now = () => new Date().toISOString();
  const day = iso => (iso || "").slice(0, 10).split("-").reverse().join(".");
  const page = id => D().notebook.find(p => p.id === id);
  const pit = id => D().postits.find(p => p.id === id);
  function ctxNow() {
    const sec = APP.sections[APP.ui.view];
    const h = APP.ui.sub && $("#stage h3"), t = h ? h.textContent.trim().slice(0, 40) : "";
    return { view: APP.ui.view, sub: APP.ui.sub || null, label: (sec ? sec.icon + " " + sec.title : "🌿 Start") + (t ? " · " + t : "") };
  }
  function newPage(title, text) {
    fixed();
    const p = { id: U.uid(), title: title || "Seite " + (D().notebook.length + 1), text: text || "", created: now(), updated: now() };
    D().notebook.unshift(p); APP.save(); return p;
  }
  function lastPage() { fixed(); return D().notebook.slice().sort((a, b) => (b.updated || "").localeCompare(a.updated || ""))[0]; }

  /* ---------- HTML pieces ---------- */
  /* page content: p.html (formatted, from the editor) + p.text (plain copy for previews/old files).
     Old pages have only p.text → shown as one line per <div>. sanitize keeps only the tags the toolbar makes. */
  const KEEP = { B: 1, STRONG: 1, I: 1, EM: 1, H3: 1, UL: 1, OL: 1, LI: 1, DIV: 1, P: 1, BR: 1, SPAN: 1 };
  function sanitize(html) {
    const t = document.createElement("template"); t.innerHTML = html || "";
    (function clean(el) {
      Array.from(el.childNodes).forEach(n => {
        if (n.nodeType === 3) return;
        if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(n.tagName)) { n.remove(); return; }
        clean(n);
        if (!KEEP[n.tagName]) { n.replaceWith(...n.childNodes); return; }
        const bg = n.style && n.style.backgroundColor, cls = n.tagName === "UL" && n.classList.contains("chk"), c = n.tagName === "LI" && n.getAttribute("data-c");
        Array.from(n.attributes).forEach(a => n.removeAttribute(a.name));
        if (bg && bg !== "transparent" && !/rgba\(.*,\s*0\)/.test(bg)) n.style.backgroundColor = bg;
        if (cls) n.className = "chk"; if (c) n.setAttribute("data-c", c === "1" ? "1" : "0");
      });
    })(t.content);
    return t.innerHTML;
  }
  N.htmlOf = p => p.html != null ? sanitize(p.html) : (p.text || "").split("\n").map(l => "<div>" + (U.esc(l) || "<br>") + "</div>").join("");
  N.sanitize = sanitize;
  const TOOLS = [["h", "Überschrift", "<b>H</b>"], ["b", "Fett (Strg+B)", "<b>B</b>"], ["i", "Kursiv (Strg+I)", "<i>I</i>"], ["hl", "Markieren", "🖍"], ["ul", "Aufzählung", "•≡"], ["chk", "Checkliste", "☑"]];
  function pageEditor(p, small) {
    return '<input type="text" class="nbtitle" data-nbt="' + p.id + '" value="' + U.esc(p.title) + '" placeholder="Titel">' +
      '<div class="nbtools">' + TOOLS.map(t => '<button type="button" class="b" data-fmt="' + t[0] + '" title="' + t[1] + '">' + t[2] + "</button>").join("") + "</div>" +
      '<div class="nbtext rich' + (small ? " sm" : "") + '" contenteditable="true" data-nb="' + p.id + '" data-ph="Schreib hier deine Notizen … (wird automatisch gespeichert)">' + N.htmlOf(p) + "</div>" +
      '<div class="row dim small"><span>Angelegt ' + day(p.created) + "</span><span class=\"spacer\"></span><button class=\"ghost small\" data-nbdel=\"" + p.id + '">🗑 Seite löschen</button></div>';
  }
  function noteHTML(p, mini) {
    return '<div class="postit' + (mini ? " mini" : "") + '" style="--pc:' + colOf(p.color) + '" data-pid="' + p.id + '">' +
      '<div class="pbar">' + dots(p.color, p.id) +
      '<span class="spacer"></span><button class="ghost px" data-pidel="' + p.id + '" title="Löschen">🗑</button></div>' +
      (p.quote ? '<div class="pquote">„' + U.esc(p.quote) + "“</div>" : "") +
      '<textarea data-pi="' + p.id + '">' + U.esc(p.text) + "</textarea>" +
      '<div class="pfoot">' + (p.ctx ? '<button class="ghost plink" data-pgo="' + p.id + '" title="Dorthin gehen">' + U.esc(p.ctx.label || "") + "</button>" : "") + '<span>' + day(p.created) + "</span></div></div>";
  }

  /* ---------- section "Notizen" ---------- */
  APP.section("notizen", {
    title: "Notizen", icon: "📓", blurb: "Dein Notizbuch und deine Post-its",
    render(st, sub) {
      fixed();
      const tab = sub.tab || "buch", P = D().postits;
      st.innerHTML = '<div class="wrap"><div class="row" style="margin-bottom:12px">' +
        '<button class="b' + (tab === "buch" ? " primary" : "") + '" data-ntab="buch">📓 Notizbuch (' + D().notebook.length + ")</button>" +
        '<button class="b' + (tab === "postits" ? " primary" : "") + '" data-ntab="postits">📝 Meine Post-its (' + P.length + ")</button>" +
        '<span class="spacer"></span><button class="b" data-pane-toggle>◧ Neben jedem Bereich anzeigen</button></div><div id="nbody"></div></div>';
      $$("[data-ntab]", st).forEach(b => b.addEventListener("click", () => APP.sub({ tab: b.dataset.ntab })));
      const body = $("#nbody", st);
      if (tab === "postits") {
        body.innerHTML = '<p class="dim small">Neues Post-it: <b>Rechtsklick</b> irgendwo in der App → „Post-it hinzufügen“. Farbe oben ändern, Text direkt bearbeiten.</p>' +
          (P.length ? '<div class="board">' + P.map(p => noteHTML(p)).join("") + "</div>" : '<div class="card soft">Noch keine Post-its. Probier es: Rechtsklick auf ein Wort im Text → 📝 Post-it hinzufügen.</div>') +
          '<div class="row" style="margin-top:12px"><button class="b" data-newpi>＋ Leeres Post-it</button></div>' + (N.exportBar && P.length ? N.exportBar("postits") : "");
        const nb = $("[data-newpi]", body); nb.addEventListener("click", e => { const r = nb.getBoundingClientRect(); N.create(r.left, r.top - 260, ""); });
        return;
      }
      const sel = page(sub.page) || lastPage();
      body.innerHTML = '<div class="nbgrid"><div class="nblist"><button class="b primary" data-nbnew>＋ Neue Seite</button>' +
        D().notebook.map(p => '<button class="nbitem' + (sel && p.id === sel.id ? " on" : "") + '" data-nbopen="' + p.id + '"><b>' + U.esc(p.title || "Ohne Titel") + "</b><small>" + U.esc((p.text || "").slice(0, 50)) + "</small></button>").join("") +
        '</div><div class="card nbed">' + (sel ? pageEditor(sel) : '<p>Dein Notizbuch ist noch leer. Hier kannst du alles aufschreiben, was dir beim Lernen hilft: Regeln, Wörter, Sätze für die Prüfung …</p><p class="dim small">Your own notes while studying — saved automatically.</p>') + "</div></div>" + (N.exportBar && sel ? N.exportBar("page", sel.id) : "");
      $("[data-nbnew]", body).addEventListener("click", () => APP.sub({ tab: "buch", page: newPage().id }));
      $$("[data-nbopen]", body).forEach(b => b.addEventListener("click", () => APP.sub({ tab: "buch", page: b.dataset.nbopen })));
    }
  });

  /* ---------- side pane ---------- */
  N.pane = function () {
    fixed();
    const el = $("#npane"), on = !!APP.ui.pane;
    document.body.classList.toggle("paneon", on);
    const tb = $("#btnPane"); if (tb) tb.classList.toggle("on", on);
    if (!el) return; el.hidden = !on; if (!on) return;
    if (APP.ui.paneW) el.style.width = APP.ui.paneW + "px";
    const tab = APP.ui.paneTab || "buch";
    let html = '<div class="pgrip" title="Breite ziehen"></div><div class="row phead"><button class="b' + (tab === "buch" ? " primary" : "") + '" data-ptab="buch">📓 Notizbuch</button>' +
      '<button class="b' + (tab === "postits" ? " primary" : "") + '" data-ptab="postits">📝 Post-its</button><span class="spacer"></span><button class="ghost" data-pane-toggle title="Schließen">✕</button></div>';
    if (tab === "postits") {
      const here = APP.ui.paneHere, P = D().postits.filter(p => !here || (p.ctx && p.ctx.view === APP.ui.view));
      html += '<label class="small dim"><input type="checkbox" data-phere' + (here ? " checked" : "") + "> nur aus diesem Bereich</label>" +
        (P.length ? P.map(p => noteHTML(p, true)).join("") : '<p class="dim small">Keine Post-its' + (here ? " aus diesem Bereich" : "") + ". Rechtsklick → 📝 Post-it hinzufügen.</p>");
    } else {
      const p = page(APP.ui.panePage) || lastPage();
      html += '<div class="row"><select data-ppage style="flex:1;min-width:0">' + D().notebook.map(x => '<option value="' + x.id + '"' + (p && x.id === p.id ? " selected" : "") + ">" + U.esc(x.title || "Ohne Titel") + "</option>").join("") + '</select><button class="b" data-pnew title="Neue Seite">＋</button></div>' +
        (p ? pageEditor(p, true) : '<p class="dim small">Noch keine Seite. Drück ＋.</p>');
    }
    el.innerHTML = html;
    $$("[data-ptab]", el).forEach(b => b.addEventListener("click", () => { APP.ui.paneTab = b.dataset.ptab; APP.saveUI(); N.pane(); }));
    const ph = $("[data-phere]", el); if (ph) ph.addEventListener("change", () => { APP.ui.paneHere = ph.checked; APP.saveUI(); N.pane(); });
    const ps = $("[data-ppage]", el); if (ps) ps.addEventListener("change", () => { APP.ui.panePage = ps.value; APP.saveUI(); N.pane(); });
    const pn = $("[data-pnew]", el); if (pn) pn.addEventListener("click", () => { APP.ui.panePage = newPage().id; APP.saveUI(); N.pane(); refreshStage(); });
    grip($(".pgrip", el), el);
  };
  function grip(g, el) {
    g.addEventListener("pointerdown", e => {
      e.preventDefault(); g.setPointerCapture(e.pointerId);
      const x0 = e.clientX, w0 = el.offsetWidth;
      const mv = ev => { el.style.width = Math.max(240, Math.min(innerWidth * 0.6, w0 + x0 - ev.clientX)) + "px"; };
      g.addEventListener("pointermove", mv);
      g.addEventListener("pointerup", () => { g.removeEventListener("pointermove", mv); APP.ui.paneW = el.offsetWidth; APP.saveUI(); }, { once: true });
    });
  }
  N.togglePane = on => { APP.ui.pane = on == null ? !APP.ui.pane : on; APP.saveUI(); N.pane(); };
  function refreshStage() { if (APP.ui.view === "notizen") APP.render(); }
  function refreshAll() { N.pane(); refreshStage(); }

  /* ---------- typing / buttons anywhere (stage, pane, board) ---------- */
  document.addEventListener("input", e => {
    const t = e.target, id = t.dataset && (t.dataset.nb || t.dataset.nbt || t.dataset.pi); if (!id) return;
    const sel = t.dataset.nb ? "[data-nb" : t.dataset.nbt ? "[data-nbt" : "[data-pi";
    const o = t.dataset.pi ? pit(id) : page(id); if (!o) return;
    if (t.dataset.nb) {   // rich editor
      $$('ul.chk li[data-c="1"]', t).forEach(li => { if (!li.textContent.trim()) li.setAttribute("data-c", "0"); });   // Enter copies the tick → new item starts empty
      $$("ul:not(.chk) li[data-c]", t).forEach(li => li.removeAttribute("data-c"));
      $$("ul.chk li:not([data-c])", t).forEach(li => li.setAttribute("data-c", "0"));
      o.html = t.innerHTML; o.text = t.innerText; o.updated = now();
      $$(sel + '="' + id + '"]').forEach(x => { if (x !== t) x.innerHTML = o.html; });
      APP.saveSoon(); return;
    }
    if (t.dataset.nbt) o.title = t.value; else o.text = t.value;
    if (!t.dataset.pi) o.updated = now();
    $$(sel + '="' + id + '"]').forEach(x => { if (x !== t) x.value = t.value; });
    APP.saveSoon();
  });
  /* colour row on a saved post-it (board or pane); the floating new one handles its own row */
  const rowNote = el => { const r = el.closest("[data-pdid]"); return r ? pit(r.dataset.pdid) : null; };
  document.addEventListener("change", e => {
    const t = e.target; if (!t.dataset) return;
    if (t.dataset.nbt) refreshAll();   // title changed → lists
    if ("pcc" in t.dataset) { const p = rowNote(t); if (p) { p.color = t.value; APP.save(); refreshAll(); } }
  });
  document.addEventListener("dblclick", e => {
    const b = e.target.closest("[data-csaved]"); if (!b || b.closest(".floating")) return;
    APP.S.postitSaved = saved().filter(c => c !== b.dataset.pc); APP.save(); refreshAll();
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pane-toggle],[data-pc],[data-psave],[data-pidel],[data-nbdel],[data-pgo]"); if (!b || b.closest(".floating")) return;
    const d = b.dataset;
    if ("paneToggle" in d) return N.togglePane();
    if (d.pc) { const p = rowNote(b); if (p) { p.color = d.pc; APP.save(); refreshAll(); } return; }
    if ("psave" in d) { const p = rowNote(b); if (p && saveColor(p.color)) refreshAll(); return; }
    if (d.pidel) { if (confirm("Dieses Post-it löschen?")) { D().postits = D().postits.filter(p => p.id !== d.pidel); APP.save(); refreshAll(); } return; }
    if (d.nbdel) { const p = page(d.nbdel); if (p && confirm("Seite „" + (p.title || "Ohne Titel") + "“ löschen?")) { D().notebook = D().notebook.filter(x => x.id !== d.nbdel); APP.save(); if (APP.ui.view === "notizen") APP.sub({ tab: "buch" }); N.pane(); } return; }
    if (d.pgo) { const p = pit(d.pgo); if (p && p.ctx) APP.go(p.ctx.view, p.ctx.sub); }
  });

  /* ---------- formatting toolbar (execCommand: old but works in every browser, keeps undo) ---------- */
  const edOf = b => { const box = b.closest(".nbed,#npane"); return box && $(".rich", box); };
  const selEl = () => { const s = getSelection(); if (!s.rangeCount) return null; const n = s.anchorNode; return n && (n.nodeType === 1 ? n : n.parentElement); };
  const inside = (ed, el) => el && ed.contains(el);
  function fmt(ed, k) {
    ed.focus();
    const el = selEl(), li = inside(ed, el) && el.closest("li"), ul = li && li.parentElement;
    const cmd = (c, v) => document.execCommand(c, false, v);
    if (k === "b") cmd("bold"); else if (k === "i") cmd("italic");
    else if (k === "h") cmd("formatBlock", /^h3$/i.test(document.queryCommandValue("formatBlock")) ? "<div>" : "<h3>");
    else if (k === "hl") {
      const on = el && inside(ed, el) && (function f(x) { return x && x !== ed && ((x.style && x.style.backgroundColor && x.style.backgroundColor !== "transparent") || f(x.parentElement)); })(el);
      cmd("styleWithCSS", true); cmd("hiliteColor", on ? "transparent" : "#fff176"); cmd("styleWithCSS", false);
    } else if (k === "ul") { if (ul && ul.classList.contains("chk")) ul.classList.remove("chk"); else cmd("insertUnorderedList"); }
    else if (k === "chk") {
      if (ul && ul.classList.contains("chk")) cmd("insertUnorderedList");
      else { if (!ul || ul.tagName !== "UL") cmd("insertUnorderedList"); const e2 = selEl(), u2 = e2 && e2.closest("ul"); if (u2 && inside(ed, u2)) u2.classList.add("chk"); }
    }
    ed.dispatchEvent(new Event("input", { bubbles: true })); toolState();
  }
  document.addEventListener("mousedown", e => { if (e.target.closest("[data-fmt]")) e.preventDefault(); });   // keep her selection
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fmt]"); if (b) { const ed = edOf(b); if (ed) fmt(ed, b.dataset.fmt); return; }
    const li = e.target.closest(".rich ul.chk > li");   // tick box = the area left of the text
    if (li && e.clientX - li.getBoundingClientRect().left < 24) { li.setAttribute("data-c", li.getAttribute("data-c") === "1" ? "0" : "1"); li.closest(".rich").dispatchEvent(new Event("input", { bubbles: true })); }
  });
  document.addEventListener("paste", e => {   // paste as plain text, so web pages don't bring their fonts and colours
    if (!e.target.closest || !e.target.closest(".rich")) return;
    e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain"));
  });
  function toolState() {
    const el = selEl(), ed = el && el.closest(".rich"); if (!ed) return;
    const box = ed.closest(".nbed,#npane"), q = c => { try { return document.queryCommandState(c); } catch (er) { return false; } };
    const li = el.closest("li"), chk = !!(li && li.closest("ul.chk"));
    const st = { h: /^h3$/i.test(document.queryCommandValue("formatBlock")), b: q("bold"), i: q("italic"), ul: !!li && !chk, chk,
      hl: (function f(x) { return x && x !== ed && ((x.style && x.style.backgroundColor && x.style.backgroundColor !== "transparent") || f(x.parentElement)); })(el) };
    $$("[data-fmt]", box).forEach(b => b.classList.toggle("on", !!st[b.dataset.fmt]));
  }
  document.addEventListener("selectionchange", toolState);

  /* ---------- new post-it (floating, drag by the bar, ✔ saves) ---------- */
  N.create = function (x, y, quote, color) {
    fixed();
    const c = color || APP.S.postitColor || "gelb", ctx = ctxNow();
    const el = document.createElement("div");
    el.className = "postit floating"; el.style.setProperty("--pc", colOf(c));
    el.style.left = Math.max(8, Math.min(x, innerWidth - 270)) + "px"; el.style.top = Math.max(8, Math.min(y, innerHeight - 280)) + "px";
    el.innerHTML = '<div class="pbar" title="Ziehen zum Verschieben">' + dots(c) +
      '<span class="spacer"></span><button class="ghost px" data-ncancel title="Verwerfen">✕</button></div>' +
      (quote ? '<div class="pquote">„' + U.esc(quote) + "“</div>" : "") +
      '<textarea placeholder="Deine Notiz …"></textarea><div class="pfoot"><span>' + U.esc(ctx.label) + '</span><button class="pdone" data-napply title="Fertig — speichern">✔</button></div>';
    document.body.appendChild(el);
    const ta = $("textarea", el); ta.focus();
    let col = c;
    const setCol = k => { col = k; el.style.setProperty("--pc", colOf(k)); const r = $(".pdots", el); r.outerHTML = dots(k); };
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-pc],[data-psave]"); if (!b) return;
      if (b.dataset.pc) setCol(b.dataset.pc); else if (saveColor(col)) setCol(col);
    });
    el.addEventListener("input", e => { if ("pcc" in e.target.dataset) { col = e.target.value; el.style.setProperty("--pc", col); e.target.parentElement.style.background = col; } });
    el.addEventListener("change", e => { if ("pcc" in e.target.dataset) setCol(e.target.value); });
    el.addEventListener("dblclick", e => { const b = e.target.closest("[data-csaved]"); if (b) { APP.S.postitSaved = saved().filter(k => k !== b.dataset.pc); APP.save(); setCol(col); } });
    $("[data-ncancel]", el).addEventListener("click", () => { if (!ta.value.trim() || confirm("Post-it verwerfen?")) el.remove(); });
    $("[data-napply]", el).addEventListener("click", () => {
      if (!ta.value.trim() && !quote) { el.remove(); return; }
      D().postits.unshift({ id: U.uid(), text: ta.value.trim(), quote: quote || "", color: col, ctx, created: now() });
      APP.S.postitColor = col; APP.save(); el.remove();
      APP.toast("📝 In „Meine Post-its“ gespeichert"); refreshAll();
    });
    const bar = $(".pbar", el);
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      e.preventDefault(); bar.setPointerCapture(e.pointerId);
      const dx = e.clientX - el.offsetLeft, dy = e.clientY - el.offsetTop;
      const mv = ev => { el.style.left = ev.clientX - dx + "px"; el.style.top = ev.clientY - dy + "px"; };
      bar.addEventListener("pointermove", mv);
      bar.addEventListener("pointerup", () => bar.removeEventListener("pointermove", mv), { once: true });
    });
  };

  /* ---------- right-click menu (called from ui.js) ---------- */
  let menu = null;
  const closeMenu = () => { if (menu) { menu.remove(); menu = null; } };
  N.menu = function (e, sel, sentence) {
    closeMenu();
    const short = sel && sel.split(/\s+/).length <= 4 && sel.length <= 60;
    const items = [];
    if (short) items.push(["look", "🔎 „" + sel + "“ nachschlagen"]);
    items.push(["pi", "📝 Post-it hinzufügen"]);
    if (sel) items.push(["nb", "📓 Markierung ins Notizbuch"]);
    items.push(["pane", APP.ui.pane ? "◧ Notizen daneben ausblenden" : "◧ Notizen daneben anzeigen"]);
    menu = document.createElement("div"); menu.className = "cmenu";
    menu.innerHTML = items.map(i => '<button data-cm="' + i[0] + '">' + U.esc(i[1]) + "</button>").join("");
    document.body.appendChild(menu);
    menu.style.left = Math.min(e.clientX, innerWidth - menu.offsetWidth - 8) + "px";
    menu.style.top = Math.min(e.clientY, innerHeight - menu.offsetHeight - 8) + "px";
    const x = e.clientX, y = e.clientY;
    menu.addEventListener("click", ev => {
      const k = (ev.target.closest("[data-cm]") || {}).dataset; if (!k) return; closeMenu();
      if (k.cm === "look") UI.wordPopup(sel, x, y, sentence);
      else if (k.cm === "pi") N.create(x, y, sel ? sel.slice(0, 300) : "");
      else if (k.cm === "pane") N.togglePane();
      else if (k.cm === "nb") {
        const p = page(APP.ui.panePage) || lastPage() || newPage("Aus dem Unterricht");
        const lab = ctxNow().label;
        p.html = N.htmlOf(p) + "<div>„" + U.esc(sel) + "“ <i>(" + U.esc(lab) + ")</i></div>";
        p.text = (p.text ? p.text.replace(/\s+$/, "") + "\n" : "") + "„" + sel + "“ (" + lab + ")"; p.updated = now();
        APP.ui.panePage = p.id; APP.ui.paneTab = "buch"; APP.save(); N.togglePane(true); refreshStage();
        APP.toast("📓 In „" + (p.title || "Notizbuch") + "“ eingefügt");
      }
    });
  };
  document.addEventListener("mousedown", e => { if (menu && !e.target.closest(".cmenu")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  addEventListener("resize", closeMenu); addEventListener("blur", closeMenu);
})(window.APP);
