/* Collects every text the app reads aloud and prints [{key, lines:[{s,t}]}] as JSON.
   Keys use the same hash as UI.audioKey in js/ui.js. Run: node tools/collect.js > tools/texts.json */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
["vocab", "vocab_tr", "tr_help", "grammar", "grammar2", "grammar3", "reading", "listening", "speaking", "writing", "werte_b1", "tests"]
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8"), ctx));
const D = ctx.APP.DATA;
const key = lines => { const s = lines.map(l => (l.s || "A") + ":" + l.t).join("|"); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(16); };
const out = new Map();
const add = lines => { if (typeof lines === "string") lines = [{ s: "A", t: lines }]; lines = lines.map(l => ({ s: l.s || "A", t: l.t })); out.set(key(lines), lines); };
const plain = s => String(s).replace(/\{\{(.+?)\|(.+?)\}\}/g, "$1");
D.listening.forEach(set => set.clips.forEach(c => add(c.lines)));
D.tests.forEach(T => { const H = T.hoeren; [].concat(H.t1, H.t2, H.t3, H.t4.clips).forEach(c => add(c.lines)); });
D.vocab.forEach(p => { const full = (p.art ? p.art + " " : "") + p.de; add(full); add(full + ". " + (p.ex || "")); });
D.grammar.forEach(t => (t.examples || []).forEach(e => add(e.replace(/\*\*|_|`/g, ""))));
D.reading.filter(r => r.kind === "plus").forEach(r => add(plain(r.text)));
const S = D.speaking;
[].concat(S.rescue, S.pictureFrame, ...Object.values(S.planPhrases), ["Ich finde, dass …", "Meiner Meinung nach …", "Ich bin (nicht) sicher, ob …", "Für mich ist wichtig, dass …", "Einerseits …, andererseits …"])
  .forEach(p => add(p.replace(/\*\*/g, "")));
S.questions.forEach(add); S.pictures.forEach(p => p.q.forEach(add)); S.plan.forEach(p => add(p.situation));
add("Grüß Gott! Schön, dass du heute übst.");
process.stdout.write(JSON.stringify([...out].map(([k, lines]) => ({ key: k, lines }))));
