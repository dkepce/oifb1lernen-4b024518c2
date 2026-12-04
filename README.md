# OIF_B1_Lernen

A calm, installable study app (PWA) for the ÖIF Integrationsprüfung B1. Plain HTML/CSS/JS, no build step, same family as Hedgehog / LabGorilla / Phoenix / Taupunkt. UI in German, help in English and Turkish.

## Run locally
```
python -m http.server 8141
```
Open http://localhost:8141/.

## Data
Everything she creates (vocabulary cards, ticks, her texts, test answers) lives in the browser (localStorage). Optionally she picks a folder and the app autosaves into `OIF_B1_Lernen.b1l` (JSON `{app, version, saved, settings, data}`), plus Backup/Restore. The repo holds code and study content only, never user data.

Online calls: right-click word lookup and the 🇹🇷 hint button send only the selected word/hint text to api.mymemory.translated.net (cached in localStorage). The Videos section embeds a YouTube playlist (youtube-nocookie). Official ÖIF material is linked, not copied.

## Files
| File | What |
|---|---|
| `index.html` | layout, script order |
| `style.css` | Hedgehog-style pastel theme (CSS variables) |
| `js/util.js` `js/store.js` | helpers, saving (localStorage + folder file) |
| `js/ui.js` | exercise engine (mc/tf/gap/order/open), hints, timer, read-aloud, word popup + translation |
| `js/app.js` | sidebar, themes, settings, start screen |
| `js/s_hoeren.js` | Hören & Lesen |
| `js/s_wortschatz.js` | flash cards (+N from pool, own cards, articles, typing) |
| `js/s_grammatik.js` | grammar topics: teaching + exercises |
| `js/s_sprechen.js` | speaking: intro, questions, pictures, planning, recorder |
| `js/s_schreiben.js` | letters in 4 levels |
| `js/notes.js` | Notizbuch + Post-its: section, side pane next to any tab, right-click menu |
| `js/notes_export.js` | export notes: PDF (print view), Word (.docx, hand-written ZIP), Apple Notizen (share sheet / clipboard) |
| `js/s_tests.js` | model tests, official ÖIF links + answer grid, Werte, Videos |
| `data/*.js` | all content (original; vocabulary, grammar, texts, scripts, tests, Turkish) |
| `sw.js` | network-first service worker (every script must be in SHELL) |
