/* Word lookup for the right-click popup.
   Sources, in this order:
   - English Wiktionary (German section): numbered English senses + the base form of inflected words (verschoben → verschieben)
   - German Wiktionary: verb table (Präteritum, Partizip II, Hilfsverb) and noun gender/plural
   - Turkish Wiktionary (Almanca section): Turkish meanings from a dictionary
   - MyMemory (machine translation): only to turn the English senses into Turkish when the Turkish dictionary has nothing,
     and to translate the sentence the word stands in. Results are cached in localStorage. Only the word / sentence is sent. */
(function (APP) {
  const L = (APP.LOOK = {});
  const CKEY = "oifb1lernen.look2";
  let cache = {}; try { cache = JSON.parse(localStorage.getItem(CKEY) || "{}"); } catch (e) { }
  const saveCache = () => { try { const k = Object.keys(cache); if (k.length > 600) k.slice(0, 200).forEach(x => delete cache[x]); localStorage.setItem(CKEY, JSON.stringify(cache)); } catch (e) { } };

  async function wikitext(lang, page) {
    const u = "https://" + lang + ".wiktionary.org/w/api.php?action=parse&prop=wikitext&format=json&formatversion=2&origin=*&redirects=1&page=" + encodeURIComponent(page);
    const r = await fetch(u); const j = await r.json();
    return j && j.parse ? j.parse.wikitext : "";
  }
  /* very small wiki-markup cleaner */
  function clean(s) {
    return String(s).replace(/^#+[:*]?\s*/, "")
      .replace(/<ref[\s\S]*?<\/ref>|<ref[^>]*\/>/g, "")
      .replace(/\{\{(?:gloss|gl)\|([^}]*)\}\}/g, "($1)")
      .replace(/\{\{lb\|[a-z]+\|([^}]*)\}\}/g, (m, a) => "(" + a.split("|").filter(x => !/^_$/.test(x)).join(", ") + ")")
      .replace(/\{\{K\|([^}]*)\}\}/g, (m, a) => "(" + a.split("|").filter(x => !x.includes("=")).join(", ") + ")")
      .replace(/\{\{[^{}]*\}\}/g, "")
      .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
      .replace(/'''?/g, "").replace(/\s+/g, " ").replace(/\(\s*\)/g, "").trim().replace(/^[,;:]\s*/, "");
  }
  function section(w, re) {
    const m = w.match(re); if (!m) return "";
    const rest = w.slice(m.index + m[0].length);
    const n = rest.search(/\n==[^=]/); return n < 0 ? rest : rest.slice(0, n);
  }
  /* English Wiktionary: senses + base form */
  async function english(word) {
    const w = await wikitext("en", word); if (!w) return null;
    const sec = section(w, /==German==/); if (!sec) return null;
    const lines = sec.split("\n").filter(l => /^# /.test(l));
    let base = null;
    for (const l of lines) {
      const m = l.match(/\{\{(?:past participle of|verb form of|inflection of|plural of|present participle of|infl of|de-verb form of|feminine (?:singular|plural) of|comparative of|superlative of|dative plural of|genitive singular of)\|de\|([^|}]+)/);
      if (m) { base = m[1]; break; }
    }
    const senses = lines.map(clean).filter(s => s && !/ of$/.test(s) && s.length > 1).slice(0, 6);
    const g = sec.match(/\{\{de-noun\|([mfn])/);
    return { senses, base, gender: g ? g[1] : "" };
  }
  /* German Wiktionary: verb table / noun table */
  async function german(word) {
    const w = await wikitext("de", word); if (!w) return {};
    const sec = section(w, /==[^\n]*\{\{Sprache\|Deutsch\}\}[^\n]*==/) || w;
    const get = (k) => { const m = sec.match(new RegExp("\\|" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*=\\s*([^\\n|]*)")); return m ? m[1].trim() : ""; };
    const out = {};
    if (/Deutsch Verb Übersicht/.test(sec)) {
      out.prt = get("Präteritum_ich"); out.pp = get("Partizip II");
      const aux = get("Hilfsverb"), aux2 = get("Hilfsverb*");
      out.aux = aux === "sein" ? "ist" : "hat"; if (aux2 && aux2 !== aux) out.aux = "hat/ist";
    }
    if (/Deutsch Substantiv Übersicht/.test(sec)) {
      const gen = get("Genus") || get("Genus 1");
      out.art = { m: "der", f: "die", n: "das" }[gen] || "";
      out.pl = get("Nominativ Plural") || get("Nominativ Plural 1");
      if (out.pl === "—" || out.pl === "-") out.pl = "";
    }
    const base = sec.match(/\{\{Grundformverweis[^|]*\|([^|}]+)/);
    if (base) out.base = base[1];
    return out;
  }
  /* Turkish Wiktionary: Almanca section */
  async function turkish(word) {
    const w = await wikitext("tr", word); if (!w) return [];
    const sec = section(w, /==\s*Almanca\s*==/); if (!sec) return [];
    return sec.split("\n").filter(l => /^# /.test(l)).map(clean).filter(Boolean).slice(0, 5);
  }

  /* main lookup: returns {word, base, art, pl, prt, pp, aux, en:[senses], trDict:[...], trMT:"..."} */
  L.lookup = async function (raw) {
    const word = raw.trim();
    if (cache[word]) return cache[word];
    const cands = [word, word.toLowerCase(), word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()].filter((x, i, a) => a.indexOf(x) === i);
    let en = null, used = word;
    for (const c of cands) { try { en = await english(c); } catch (e) { } if (en && (en.senses.length || en.base)) { used = c; break; } }
    let base = en && en.base;
    let de = {}; try { de = await german(base || used); } catch (e) { }
    if (!base && de.base) base = de.base;
    if (base && base !== used) {                                   /* inflected form: look up the base form */
      try { const e2 = await english(base); if (e2 && e2.senses.length) en = e2; } catch (e) { }
      if (!de.prt && !de.art) { try { de = await german(base); } catch (e) { } }
    }
    const lemma = base || used;
    let trDict = []; try { trDict = await turkish(lemma); } catch (e) { }
    let trMT = "";
    if (en && en.senses.length && trDict.length < 2) {
      try { trMT = await APP.UI.translateFrom(en.senses.slice(0, 4).map(s => s.replace(/\(.*?\)/g, "").trim()).join("; "), "en", "tr"); } catch (e) { }
    }
    const res = {
      word, lemma, base: base && base !== word ? base : "",
      art: de.art || (en && en.gender ? { m: "der", f: "die", n: "das" }[en.gender] : ""), pl: de.pl || "",
      prt: de.prt || "", pp: de.pp || "", aux: de.aux || "",
      en: en ? en.senses : [], trDict, trMT, found: !!((en && en.senses.length) || trDict.length || de.prt || de.art)
    };
    cache[word] = res; saveCache();
    return res;
  };
  L.formsText = r => r.prt || r.pp ? "Präteritum: " + (r.prt || "–") + " · Perfekt: " + (r.aux ? r.aux + " " : "") + (r.pp || "–") : "";
})(window.APP);
