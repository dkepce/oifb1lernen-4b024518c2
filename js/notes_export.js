/* OIF_B1_Lernen — export notebook pages / post-its. No library:
   PDF   = print view in a hidden frame → browser "Als PDF speichern"
   Word  = real .docx written by hand (3 XML files in an uncompressed ZIP)
   Apple Notizen = share sheet (Mac/iPhone: choose "Notizen"); without it: copied as formatted text to paste in Notes. */
(function (APP) {
  const U = APP.U, $ = U.$, N = APP.NOTES;
  const day = iso => (iso || "").slice(0, 10).split("-").reverse().join(".");

  /* editor HTML → lines {kind: p|h|li|chk, c: ticked, runs:[{text, b, i, hl}]} — one shape for PDF, Word and text */
  function richLines(h) {
    const t = document.createElement("template"); t.innerHTML = h || ""; const out = []; let cur = null;
    const start = k => { cur = { kind: k, c: false, runs: [] }; out.push(cur); return cur; };
    (function walk(node, f, list) {
      node.childNodes.forEach(n => {
        if (n.nodeType === 3) { const s = n.textContent.replace(/\s+/g, " "); if (!cur) { if (!s.trim()) return; start("p"); } cur.runs.push(Object.assign({ text: s }, f)); return; }
        if (n.nodeType !== 1) return;
        const tg = n.tagName, nf = Object.assign({}, f);
        if (tg === "BR") { if (cur && cur.runs.length) cur = null; else if (!cur) start("p"); return; }
        if (tg === "B" || tg === "STRONG") nf.b = 1;
        if (tg === "I" || tg === "EM") nf.i = 1;
        if (n.style && n.style.backgroundColor && n.style.backgroundColor !== "transparent") nf.hl = 1;
        if (tg === "UL" || tg === "OL") { if (cur && !cur.runs.length) out.splice(out.indexOf(cur), 1); cur = null; walk(n, nf, n.classList.contains("chk") ? "chk" : "li"); cur = null; return; }
        if (tg === "LI") { start(list || "li").c = n.getAttribute("data-c") === "1"; walk(n, nf, list); cur = null; return; }
        if (tg === "DIV" || tg === "P" || tg === "H3") {
          const k = tg === "H3" ? "h" : "p";
          if (cur && !cur.runs.length) { if (k === "h") cur.kind = "h"; } else start(k);   // nested block reuses the empty line
          walk(n, nf, list); cur = null; return;
        }
        walk(n, nf, list);
      });
    })(t.content, {}, null);
    out.forEach(l => { if (l.runs.length) l.runs[0].text = l.runs[0].text.replace(/^ /, ""); });
    return out;
  }
  const mark = l => l.kind === "li" ? "• " : l.kind === "chk" ? (l.c ? "☑ " : "☐ ") : "";
  const plain = l => mark(l) + l.runs.map(r => r.text).join("");
  function linesHTML(L) {
    let h = "", inUl = false;
    L.forEach(l => {
      const r = l.runs.map(r => { let s = U.esc(r.text); if (r.b) s = "<b>" + s + "</b>"; if (r.i) s = "<i>" + s + "</i>"; if (r.hl) s = '<span style="background:#fff176">' + s + "</span>"; return s; }).join("");
      if (l.kind === "li" && !inUl) { h += "<ul>"; inUl = true; } else if (l.kind !== "li" && inUl) { h += "</ul>"; inUl = false; }
      h += l.kind === "li" ? "<li>" + r + "</li>" : l.kind === "h" ? "<h3>" + r + "</h3>" : l.kind === "chk" ? '<p class="ck' + (l.c ? " on" : "") + '">' + mark(l) + r + "</p>" : "<p>" + (r || "&nbsp;") + "</p>";
    });
    return h + (inUl ? "</ul>" : "");
  }
  N._rich = { richLines, linesHTML, plain };

  /* what to export → list of blocks {t:"h1"|"h2"|"p"|"meta"|"note", ...} */
  function blocks(scope, pageId) {
    const D = APP.D, B = [], book = D.notebook || [], P = D.postits || [];
    const pages = scope === "page" ? book.filter(p => p.id === pageId) : scope === "postits" ? [] : book;
    if (pages.length && scope !== "page") B.push({ t: "h1", text: "📓 Notizbuch" });
    pages.forEach(p => {
      B.push({ t: scope === "page" ? "h1" : "h2", text: p.title || "Ohne Titel" }, { t: "meta", text: "Angelegt " + day(p.created) + (p.updated ? " · geändert " + day(p.updated) : "") });
      B.push({ t: "rich", lines: richLines(N.htmlOf(p)) });
    });
    if (scope === "postits" || scope === "all") {
      B.push({ t: "h1", text: "📝 Meine Post-its" });
      P.forEach(p => B.push({ t: "note", quote: p.quote, text: p.text, color: N.colOf(p.color), meta: ((p.ctx && p.ctx.label) || "") + " · " + day(p.created) }));
    }
    return B;
  }
  const fname = scope => "OIF_B1_" + ({ page: "Notiz", book: "Notizbuch", postits: "Post-its", all: "Notizen" }[scope] || "Notizen") + "_" + U.today();

  /* ---------- HTML (PDF + Apple Notes) ---------- */
  function html(B, title) {
    const body = B.map(b => b.t === "note"
      ? '<div class="pi" style="background:' + b.color + '">' + (b.quote ? "<i>„" + U.esc(b.quote) + "“</i><br>" : "") + U.esc(b.text).replace(/\n/g, "<br>") + '<div class="m">' + U.esc(b.meta) + "</div></div>"
      : b.t === "rich" ? linesHTML(b.lines) : b.t === "p" ? "<p>" + (U.esc(b.text) || "&nbsp;") + "</p>" : b.t === "meta" ? '<p class="m">' + U.esc(b.text) + "</p>" : "<" + b.t + ">" + U.esc(b.text) + "</" + b.t + ">").join("\n");
    return '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>' + U.esc(title) + "</title><style>" +
      "body{font:12pt/1.45 'Segoe UI',system-ui,sans-serif;color:#222;margin:18mm}h1{font-size:18pt;margin:18pt 0 6pt}h2{font-size:14pt;margin:14pt 0 2pt}h3{font-size:13pt;margin:6pt 0 2pt}p{margin:0}ul{margin:0;padding-left:6mm}.ck.on{color:#888;text-decoration:line-through}span{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
      ".m{color:#888;font-size:9pt;margin:2pt 0 6pt}.pi{display:inline-block;vertical-align:top;width:60mm;min-height:40mm;margin:0 4mm 4mm 0;padding:3mm;border-radius:1mm;box-shadow:0 1mm 2mm rgba(0,0,0,.2);break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
      "</style></head><body>" + body + "</body></html>";
  }
  function pdf(B, title) {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
    document.body.appendChild(f);
    const d = f.contentDocument; d.open(); d.write(html(B, title)); d.close();
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 250);
    APP.toast("🖨 Im Druckfenster „Als PDF speichern“ wählen");
  }

  /* ---------- plain text (Apple Notes fallback, share sheet) ---------- */
  const text = B => B.map(b => b.t === "note" ? "📝 " + (b.quote ? "„" + b.quote + "“ — " : "") + b.text + "\n   (" + b.meta + ")\n" : b.t === "h1" ? "\n" + b.text.toUpperCase() + "\n" : b.t === "h2" ? "\n" + b.text : b.t === "rich" ? b.lines.map(plain).join("\n") : b.text).join("\n").trim();
  async function apple(B, title) {
    const t = text(B);
    if (navigator.share) {
      try { await navigator.share({ title, text: t }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    try {
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html(B, title)], { type: "text/html" }), "text/plain": new Blob([t], { type: "text/plain" }) })]);
      else await navigator.clipboard.writeText(t);
      APP.toast("📋 Kopiert — jetzt in Apple Notizen eine neue Notiz öffnen und ⌘V drücken");
    } catch (e) { APP.toast("Kopieren ging nicht in diesem Browser."); }
  }

  /* ---------- Word .docx ---------- */
  const x = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const run = (t, o) => "<w:r><w:rPr>" + (o && o.b ? "<w:b/>" : "") + (o && o.i ? "<w:i/>" : "") + (o && o.c ? '<w:color w:val="' + o.c + '"/>' : "") + (o && o.sz ? '<w:sz w:val="' + o.sz + '"/>' : "") + (o && o.hl ? '<w:highlight w:val="yellow"/>' : "") + '</w:rPr><w:t xml:space="preserve">' + x(t) + "</w:t></w:r>";
  const para = (runs, ppr) => "<w:p><w:pPr>" + (ppr || "") + "</w:pPr>" + runs + "</w:p>";
  function docXml(B) {
    const body = B.map(b => {
      if (b.t === "h1") return para(run(b.text, { b: 1, sz: 36 }), '<w:spacing w:before="360" w:after="120"/>');
      if (b.t === "h2") return para(run(b.text, { b: 1, sz: 28 }), '<w:spacing w:before="240" w:after="40"/>');
      if (b.t === "meta") return para(run(b.text, { c: "888888", sz: 18 }), '<w:spacing w:after="120"/>');
      if (b.t === "p") return para(run(b.text));
      if (b.t === "rich") return b.lines.map(l => {
        const h = l.kind === "h", runs = (mark(l) ? run(mark(l), { b: h }) : "") + l.runs.map(r => run(r.text, { b: r.b || h, i: r.i, hl: r.hl, sz: h ? 28 : 0, c: l.kind === "chk" && l.c ? "888888" : "" })).join("");
        return para(runs, (l.kind === "li" || l.kind === "chk" ? '<w:ind w:left="360" w:hanging="240"/>' : "") + (h ? '<w:spacing w:before="160" w:after="40"/>' : ""));
      }).join("");
      const shd = '<w:shd w:val="clear" w:color="auto" w:fill="' + b.color.slice(1).toUpperCase() + '"/><w:ind w:left="200" w:right="200"/>';
      return (b.quote ? para(run("„" + b.quote + "“", { i: 1 }), '<w:spacing w:before="200" w:after="0"/>' + shd) : "") +
        (b.text || "").split("\n").map((l, i) => para(run(l), (!b.quote && i === 0 ? '<w:spacing w:before="200" w:after="0"/>' : '<w:spacing w:after="0"/>') + shd)).join("") +
        para(run(b.meta, { c: "777777", sz: 16 }), '<w:spacing w:after="120"/>' + shd);
    }).join("");
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
  }
  const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = a => { let c = 0xffffffff; for (let i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {   // [{name, data:Uint8Array}] → Blob, stored (no compression)
    const parts = [], cen = []; let off = 0;
    const le = (n, b) => { const a = new Uint8Array(b); for (let i = 0; i < b; i++) a[i] = (n >>> (8 * i)) & 255; return a; };
    files.forEach(f => {
      const nm = new TextEncoder().encode(f.name), c = crc32(f.data), sz = f.data.length;
      const common = [le(20, 2), le(0, 2), le(0, 2), le(0, 2), le(0x21, 2), le(c, 4), le(sz, 4), le(sz, 4), le(nm.length, 2), le(0, 2)];
      const head = [le(0x04034b50, 4)].concat(common, [nm]);
      cen.push([le(0x02014b50, 4), le(20, 2)].concat(common, [le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4), nm]));
      head.concat([f.data]).forEach(p => { parts.push(p); off += p.length; });
    });
    let cs = 0; cen.flat().forEach(p => { parts.push(p); cs += p.length; });
    parts.push(le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(cs, 4), le(off, 4), le(0, 2));
    return new Blob(parts, { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function docx(B, title) {
    const e = s => new TextEncoder().encode(s);
    const blob = zip([
      { name: "[Content_Types].xml", data: e('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>') },
      { name: "_rels/.rels", data: e('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>') },
      { name: "word/document.xml", data: e(docXml(B)) }
    ]);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = title + ".docx";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  /* ---------- the export row in the Notizen section ---------- */
  N.exportBar = function (scope, pageId) {
    const o = [["page", "Diese Seite"], ["book", "Ganzes Notizbuch"], ["postits", "Alle Post-its"], ["all", "Notizbuch + Post-its"]].filter(k => k[0] !== "page" || pageId);
    return '<div class="row expbar"><span class="dim small">⬇ Exportieren:</span><select data-expscope data-page="' + (pageId || "") + '">' +
      o.map(k => '<option value="' + k[0] + '"' + (k[0] === scope ? " selected" : "") + ">" + k[1] + "</option>").join("") + "</select>" +
      '<button class="b" data-exp="pdf">PDF</button><button class="b" data-exp="docx">Word</button><button class="b" data-exp="apple">🍎 Apple Notizen</button></div>';
  };
  N._exp = { blocks, docXml, zip, text, html };   // for the test harness
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-exp]"); if (!b) return;
    const s = $("[data-expscope]"), scope = s.value, B = blocks(scope, s.dataset.page);
    if (B.length < 2) { APP.toast("Da ist noch nichts zum Exportieren."); return; }
    const t = fname(scope);
    ({ pdf, docx, apple })[b.dataset.exp](B, t);
  });
})(window.APP);
