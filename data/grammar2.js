/* Grammar topics, part 2: B1 structures that lift writing and speaking. Original exercises. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.grammar = (APP.DATA.grammar || []).concat([
{
  id: "konj", title: "13 · Konjunktiv II: höflich & Wünsche", sub: "würde, könnte, hätte, wäre, sollte",
  teach: "Der Konjunktiv II macht Sätze **höflich** — perfekt für Briefe, Ämter und die Sprechprüfung.\n\n**Höfliche Bitte:** _**Könnten** Sie mir bitte helfen? **Würden** Sie mir das schicken?_\n**Wunsch:** _Ich **hätte** gern einen Termin. Ich **würde** gern Krankenschwester werden._\n**Ratschlag:** _Du **solltest** mehr schlafen. An deiner Stelle **würde** ich zum Arzt gehen._\n**Vorschlag (Teil 3!):** _Wir **könnten** am Samstag einkaufen gehen._\n**Irreal:** _Wenn ich mehr Zeit **hätte**, **würde** ich mehr lesen._",
  table: [["", "haben", "sein", "können", "werden", "sollen"], ["ich", "hätte", "wäre", "könnte", "würde", "sollte"], ["du", "hättest", "wärst", "könntest", "würdest", "solltest"], ["er/sie", "hätte", "wäre", "könnte", "würde", "sollte"], ["wir/sie/Sie", "hätten", "wären", "könnten", "würden", "sollten"]],
  examples: ["**Könnten** Sie das bitte wiederholen?", "Ich **hätte** gern zwei Kilo Äpfel.", "Wir **könnten** zusammen kochen. Was meinst du?"],
  en: "Konjunktiv II = polite requests (Könnten Sie…?), wishes (Ich hätte gern…), advice (Du solltest…) and suggestions (Wir könnten…). Very useful in the speaking exam.",
  ex: [
    { t: "gap", q: "[[Könnten]] Sie mir bitte sagen, wo der Ausgang ist?", h: "Höfliche Bitte mit „können“." },
    { t: "gap", q: "Ich [[hätte]] gern einen Termin am Dienstag.", h: "Höflicher Wunsch mit „haben“." },
    { t: "gap", q: "Du [[solltest]] mehr Wasser trinken.", h: "Ein Ratschlag, du." },
    { t: "gap", q: "Wir [[könnten]] am Samstag zusammen einkaufen gehen.", h: "Ein Vorschlag, wir." },
    { t: "gap", q: "Wenn ich mehr Geld [[hätte]], [[würde]] ich ein Haus kaufen.", h: "Irreal: haben + werden im Konjunktiv II." },
    { t: "gap", q: "Es [[wäre]] schön, wenn du mitkommst.", h: "sein im Konjunktiv II." },
    { t: "gap", q: "[[Würden]] Sie mir bitte die Unterlagen per E-Mail schicken?", h: "werden, höflich, Sie." },
    { t: "mc", q: "Welcher Satz ist am höflichsten?", o: ["Geben Sie mir den Schlüssel!", "Könnten Sie mir bitte den Schlüssel geben?", "Ich will den Schlüssel."], a: 1, h: "Konjunktiv II + bitte." },
    { t: "mc", q: "An deiner Stelle ___ ich mit dem Vermieter sprechen.", o: ["werde", "würde", "wurde"], a: 1, h: "Ratschlag, Konjunktiv II." },
    { t: "mc", q: "Wenn ich du ___ , würde ich den Kurs machen.", o: ["bin", "wäre", "war"], a: 1, h: "Irreal: sein → ?" },
    { t: "order", w: "Könnten Sie mir bitte einen neuen Termin geben?", h: "Ja/Nein-Frage: Verb zuerst." },
    { t: "order", w: "Wir könnten zuerst einkaufen gehen.", h: "Vorschlag, Infinitiv am Ende." },
    { t: "open", q: "Gib deiner Freundin einen Rat: Sie schläft schlecht. (2 Sätze)", m: "Du solltest am Abend nicht so viel Kaffee trinken. An deiner Stelle würde ich vor dem Schlafen spazieren gehen.", h: "Benutze „Du solltest …“ und „An deiner Stelle würde ich …“." }
  ]
},
{
  id: "adj", title: "14 · Adjektivendungen", sub: "ein großer Tisch, der große Tisch",
  teach: "Keine Panik — bei B1 reichen die **häufigsten Muster**:\n\n**Nach der/die/das** (bestimmt): fast immer **-e** (Nominativ) oder **-en** (sonst): _der neu**e** Job, mit dem neu**en** Job_.\n**Nach ein/eine** (unbestimmt), Nominativ: das Adjektiv zeigt das Genus: _ein neu**er** Job, eine neu**e** Wohnung, ein neu**es** Auto_.\n**Akkusativ maskulin:** immer **-en**: _Ich suche einen neu**en** Job._\n**Dativ und Plural (mit Artikel):** **-en**: _in einer groß**en** Stadt, die neu**en** Nachbarn_.\n\nFaustregel: Unsicher? **-en** ist am häufigsten richtig.",
  table: [["", "maskulin", "feminin", "neutral", "Plural"], ["Nom.", "ein klein**er** Hund", "eine klein**e** Katze", "ein klein**es** Kind", "die klein**en** Kinder"], ["Akk.", "einen klein**en** Hund", "eine klein**e** Katze", "ein klein**es** Kind", "die klein**en** Kinder"], ["Dat.", "einem klein**en** Hund", "einer klein**en** Katze", "einem klein**en** Kind", "den klein**en** Kindern"]],
  en: "After der/die/das: -e or -en. After ein: the ending shows the gender (-er/-e/-es). Accusative masculine, dative and plural with article: -en. When unsure, -en is most often right.",
  ex: [
    { t: "gap", q: "Wir suchen eine groß[[e]] Wohnung.", h: "eine + feminin, Akkusativ = Nominativ." },
    { t: "gap", q: "Ich habe einen neu[[en]] Job.", h: "Akkusativ maskulin." },
    { t: "gap", q: "Das ist ein schön[[es]] Foto.", h: "ein + neutral, Nominativ: Adjektiv zeigt das Genus." },
    { t: "gap", q: "Der alt[[e]] Mann wohnt im ersten Stock.", h: "der + Nominativ." },
    { t: "gap", q: "Wir wohnen in einer ruhig[[en]] Straße.", h: "Dativ." },
    { t: "gap", q: "Ich trinke gern heiß[[en]] Tee.", h: "Akkusativ maskulin ohne Artikel." },
    { t: "gap", q: "Mit den neu[[en]] Nachbarn verstehen wir uns gut.", h: "Dativ Plural." },
    { t: "gap", q: "Das ist ein gut[[er]] Vorschlag.", h: "ein + maskulin, Nominativ." },
    { t: "mc", q: "Ich wünsche dir einen schön___ Tag!", o: ["-e", "-en", "-er"], a: 1, h: "Akkusativ maskulin." },
    { t: "mc", q: "Sie hat ein klein___ Kind.", o: ["-es", "-e", "-en"], a: 0, h: "ein + neutral (das Kind)." },
    { t: "mc", q: "Die freundlich___ Ärztin hat mir geholfen.", o: ["-e", "-en", "-er"], a: 0, h: "die + Nominativ." }
  ]
},
{
  id: "komp", title: "15 · Vergleiche", sub: "größer als, so groß wie, am größten",
  teach: "**Komparativ:** Adjektiv + **-er** + **als**: _Wien ist größer **als** Graz._\n**Gleich:** **so** + Adjektiv + **wie**: _Mein Bruder ist **so** groß **wie** ich._\n**Superlativ:** **am** + Adjektiv + **-sten**: _Im Winter ist es **am kältesten**._\n\nOft mit Umlaut: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer.\nUnregelmäßig: **gut → besser → am besten**, **viel → mehr → am meisten**, **gern → lieber → am liebsten**, **hoch → höher → am höchsten**.",
  table: [["", "Komparativ", "Superlativ"], ["schnell", "schneller", "am schnellsten"], ["alt", "älter", "am ältesten"], ["gut", "besser", "am besten"], ["gern", "lieber", "am liebsten"], ["viel", "mehr", "am meisten"]],
  en: "Comparative: -er + als. Equal: so … wie. Superlative: am …-sten. Irregular: gut/besser/am besten, gern/lieber/am liebsten, viel/mehr/am meisten.",
  ex: [
    { t: "gap", q: "Der Zug ist schnell[[er]] [[als]] der Bus.", h: "Komparativ + Vergleichswort." },
    { t: "gap", q: "Ich trinke [[lieber]] Tee als Kaffee. (gern)", h: "gern ist unregelmäßig." },
    { t: "gap", q: "Meine Schwester ist genauso alt [[wie]] ich.", h: "Gleich → so … ?" },
    { t: "gap", q: "Im Juli ist es am [[wärmsten]]. (warm)", h: "Superlativ mit Umlaut." },
    { t: "gap", q: "Hier ist das Gemüse [[billiger]] als im Supermarkt. (billig)", h: "Komparativ." },
    { t: "gap", q: "Was machst du am [[liebsten]] in deiner Freizeit?", h: "Superlativ von gern." },
    { t: "mc", q: "Heute geht es mir ___ als gestern.", o: ["gut", "besser", "am besten"], a: 1, h: "Vergleich mit „als“." },
    { t: "mc", q: "Wien ist ___ als Salzburg.", o: ["größer", "größte", "groß"], a: 0, h: "Komparativ." },
    { t: "mc", q: "Die Wohnung ist nicht so teuer ___ die andere.", o: ["als", "wie", "dann"], a: 1, h: "so … ?" },
    { t: "order", w: "Mit dem Fahrrad bin ich schneller als mit dem Auto.", h: "Komparativ + als." }
  ]
},
{
  id: "rel", title: "16 · Relativsätze", sub: "der Mann, der … / die Frau, die …",
  teach: "Ein Relativsatz erklärt ein Nomen genauer. Er ist ein **Nebensatz** → **Verb am Ende**.\nDas Relativpronomen hat das **Genus des Nomens** und den **Kasus aus dem Relativsatz**.\n\n_Das ist der Arzt, **der** sehr nett **ist**._ (Nom.)\n_Das ist der Arzt, **den** ich gut **finde**._ (Akk.)\n_Das ist der Arzt, **dem** ich vertraue._ (Dat.)\n_Die Wohnung, **in der** wir wohnen, ist hell._ (Präposition + Dativ)",
  table: [["", "mask.", "fem.", "neutr.", "Plural"], ["Nom.", "der", "die", "das", "die"], ["Akk.", "**den**", "die", "das", "die"], ["Dat.", "**dem**", "**der**", "**dem**", "**denen**"]],
  en: "Relative clauses are subordinate clauses (verb at the end). Gender/number from the noun, case from the role inside the relative clause.",
  ex: [
    { t: "gap", q: "Das ist die Nachbarin, [[die]] mir immer hilft.", h: "die Nachbarin, sie hilft → Nominativ." },
    { t: "gap", q: "Der Kurs, [[den]] ich besuche, ist sehr gut.", h: "der Kurs, ich besuche IHN → Akkusativ." },
    { t: "gap", q: "Das Kind, [[das]] dort spielt, ist mein Neffe.", h: "das Kind, Nominativ." },
    { t: "gap", q: "Die Kollegen, mit [[denen]] ich arbeite, sind nett.", h: "mit + Dativ, Plural." },
    { t: "gap", q: "Der Mann, [[dem]] das Auto gehört, wohnt nebenan.", h: "gehören + Dativ, maskulin." },
    { t: "gap", q: "Die Stadt, in [[der]] ich geboren bin, liegt am Meer.", h: "in + Dativ (wo?), feminin." },
    { t: "mc", q: "Ich suche eine Wohnung, ___ einen Balkon hat.", o: ["der", "die", "das"], a: 1, h: "die Wohnung → Nominativ feminin." },
    { t: "mc", q: "Das ist das Buch, ___ ich dir empfohlen habe.", o: ["das", "den", "dem"], a: 0, h: "das Buch, Akkusativ neutral." },
    { t: "order", w: "Das ist die Ärztin, die mir sehr geholfen hat.", h: "Relativsatz: Verb (hat) ganz am Ende." },
    { t: "order", w: "Ich habe einen Job gefunden, der mir Spaß macht.", h: "Relativpronomen direkt nach dem Komma." }
  ]
},
{
  id: "zu", title: "17 · zu + Infinitiv, um … zu, damit", sub: "Ich habe Lust, … zu …",
  teach: "**zu + Infinitiv** nach bestimmten Ausdrücken: _Ich habe keine Zeit, **zu kochen**. Es ist schwer, eine Wohnung **zu finden**. Ich versuche, mehr **zu lernen**._\nTrennbar: **anzurufen, einzukaufen** (zu in der Mitte).\n\n**Ziel:** **um … zu** (gleiches Subjekt): _Ich lerne Deutsch, **um** die Prüfung **zu schaffen**._\n**damit** (anderes Subjekt oder auch gleich, mit Verb am Ende): _Ich erkläre es langsam, **damit** du es **verstehst**._",
  examples: ["Vergiss nicht, die Tür **abzusperren**!", "Ich spare Geld, **um** in den Urlaub **zu fahren**.", "Wir sprechen leise, **damit** das Baby **schläft**."],
  en: "zu + infinitive after: Zeit/Lust haben, versuchen, vergessen, anfangen, es ist wichtig/schwer… Purpose: um…zu (same subject) or damit + verb at the end.",
  ex: [
    { t: "gap", q: "Ich habe heute keine Lust, [[zu]] kochen.", h: "Nach „Lust haben“." },
    { t: "gap", q: "Vergiss nicht, die Oma [[anzurufen]]! (anrufen)", h: "Trennbar: zu in der Mitte." },
    { t: "gap", q: "Es ist wichtig, jeden Tag ein bisschen [[zu]] lernen.", h: "Nach „Es ist wichtig“." },
    { t: "gap", q: "Ich gehe in den Kurs, [[um]] besser Deutsch [[zu]] sprechen.", h: "Ziel, gleiches Subjekt." },
    { t: "gap", q: "Ich schreibe die Adresse auf, [[damit]] du sie nicht vergisst.", h: "Ziel, anderes Subjekt (du)." },
    { t: "gap", q: "Wir haben angefangen, die Wohnung [[aufzuräumen]]. (aufräumen)", h: "Trennbar." },
    { t: "mc", q: "Ich spare Geld, ___ ein Auto zu kaufen.", o: ["damit", "um", "weil"], a: 1, h: "… zu kaufen → ?" },
    { t: "mc", q: "Ich spreche langsam, ___ mein Sohn mich versteht.", o: ["um", "damit", "dass"], a: 1, h: "Anderes Subjekt, Verb am Ende." },
    { t: "order", w: "Ich versuche, jeden Tag zwanzig Minuten zu lesen.", h: "zu + Infinitiv ganz am Ende." },
    { t: "order", w: "Sie geht früh schlafen, um morgen fit zu sein.", h: "um … zu sein." }
  ]
},
{
  id: "passiv", title: "18 · Passiv (erkennen)", sub: "wird gemacht, wurde gebaut",
  teach: "Das Passiv zeigt, **was passiert** — nicht wer es macht. Du findest es oft in Texten, Briefen von Ämtern und Hausordnungen.\n\n**Präsens:** **werden** + Partizip II: _Der Müll **wird** am Montag **abgeholt**._\n**Präteritum:** **wurde** + Partizip II: _Das Haus **wurde** 1900 **gebaut**._\n**Mit Modalverb:** _Das Formular **muss** unterschrieben **werden**._\n\nFür die Prüfung musst du es vor allem **verstehen** (Lesen!).",
  table: [["", "werden (Präsens)", "werden (Präteritum)"], ["ich", "werde", "wurde"], ["du", "wirst", "wurdest"], ["er/sie/es", "wird", "wurde"], ["wir/sie/Sie", "werden", "wurden"]],
  en: "Passive = werden + past participle (wurde for the past). In the exam you mainly need to recognise it in reading texts.",
  ex: [
    { t: "gap", q: "Die Post [[wird]] jeden Tag um 10 Uhr gebracht.", h: "Präsens, Singular." },
    { t: "gap", q: "Die Kirche [[wurde]] im 14. Jahrhundert gebaut.", h: "Vergangenheit." },
    { t: "gap", q: "Hier wird Deutsch [[gesprochen]]. (sprechen)", h: "Partizip II, unregelmäßig." },
    { t: "gap", q: "Der Antrag muss bis Freitag abgegeben [[werden]].", h: "Modalverb + Partizip + ?" },
    { t: "mc", q: "„Die Fenster werden geputzt.“ Was bedeutet das?", o: ["Jemand putzt die Fenster.", "Die Fenster putzen etwas.", "Die Fenster sind schon sauber."], a: 0, h: "Passiv: Die Handlung passiert, wer es macht, ist nicht wichtig." },
    { t: "mc", q: "„Rauchen ist verboten. Zigaretten müssen draußen geraucht werden.“ Wo darf man rauchen?", o: ["drinnen", "draußen", "nirgends"], a: 1, h: "Lies den zweiten Satz genau." },
    { t: "mc", q: "Welcher Satz ist Passiv?", o: ["Ich werde Lehrerin.", "Das Essen wird gekocht.", "Ich werde morgen kochen."], a: 1, h: "werden + Partizip II." },
    { t: "tf", q: "„Das Paket wurde gestern zugestellt.“ — Das Paket ist schon angekommen.", a: true, h: "„wurde“ = Vergangenheit." }
  ]
},
{
  id: "vpraep", title: "19 · Verben mit Präposition", sub: "warten auf, denken an, sich freuen über",
  teach: "Viele Verben haben eine **feste Präposition** — lerne sie zusammen wie ein Wort!\n\nwarten **auf** (Akk.) · denken **an** (Akk.) · sprechen **mit** (Dat.) / **über** (Akk.) · Angst haben **vor** (Dat.) · sich kümmern **um** · teilnehmen **an** (Dat.) · sich erinnern **an** · bitten **um** · fragen **nach** · träumen **von** · sich beschweren **über** · sich bewerben **um** · zufrieden sein **mit**.\n\n**Fragen:** Person → Präposition + wen/wem: _**Auf wen** wartest du?_ Sache → **wo(r)** + Präposition: _**Worauf** wartest du?_\n**Antwort mit Sache:** **da(r)** + Präposition: _Ich warte **darauf**._",
  table: [["Verb", "Frage (Sache)", "Antwort"], ["warten auf", "Worauf?", "darauf"], ["denken an", "Woran?", "daran"], ["sprechen über", "Worüber?", "darüber"], ["Angst haben vor", "Wovor?", "davor"], ["träumen von", "Wovon?", "davon"]],
  en: "Learn verbs together with their preposition. Questions about things use wo(r)+preposition (worauf?), answers use da(r)+preposition (darauf).",
  ex: [
    { t: "gap", q: "Ich warte schon seit zwanzig Minuten [[auf]] den Bus.", h: "warten + ?" },
    { t: "gap", q: "Denkst du bitte [[an]] den Termin morgen?", h: "denken + ?" },
    { t: "gap", q: "Mein Sohn hat Angst [[vor]] Hunden.", h: "Angst haben + ?" },
    { t: "gap", q: "Ich möchte mich [[über]] den Lärm beschweren.", h: "sich beschweren + ?" },
    { t: "gap", q: "Sie nimmt [[an]] einem Deutschkurs teil.", h: "teilnehmen + ?" },
    { t: "gap", q: "Wir sind sehr zufrieden [[mit]] der neuen Wohnung.", h: "zufrieden sein + ?" },
    { t: "gap", q: "[[Worauf]] freust du dich am meisten?", h: "Frage nach einer Sache mit „sich freuen auf“." },
    { t: "gap", q: "Hast du schon mit deinem Chef [[darüber]] gesprochen?", h: "Antwort/Hinweis auf eine Sache: da(r) + über." },
    { t: "mc", q: "Ich erinnere mich gern ___ meine Kindheit.", o: ["an", "auf", "von"], a: 0, h: "sich erinnern + ?" },
    { t: "mc", q: "Er bittet seinen Kollegen ___ Hilfe.", o: ["für", "um", "nach"], a: 1, h: "bitten + ?" },
    { t: "mc", q: "___ wartest du? — Auf meine Schwester.", o: ["Worauf", "Auf wen", "Wofür"], a: 1, h: "Die Antwort ist eine Person." },
    { t: "mc", q: "Interessierst du dich für Politik? — Nein, ich interessiere mich nicht ___ .", o: ["dafür", "für sie", "wofür"], a: 0, h: "Politik ist eine Sache." }
  ]
},
{
  id: "temp", title: "20 · Zeit: als, wenn, bevor, nachdem, während", sub: "Temporale Nebensätze",
  teach: "**als** = einmal in der Vergangenheit: _**Als** ich nach Wien kam, …_\n**wenn** = immer wieder (auch Vergangenheit) oder Zukunft: _**Wenn** ich nach Hause komme, koche ich._\n**bevor** = vorher · **nachdem** = danach (oft Perfekt/Plusquamperfekt) · **während** = gleichzeitig · **bis** = bis zu dem Zeitpunkt · **seit(dem)** = von da an bis jetzt.\n\nAlle: **Nebensatz → Verb am Ende**.",
  examples: ["**Bevor** ich zur Arbeit gehe, trinke ich Kaffee.", "**Während** ich koche, höre ich Radio.", "**Seit** ich in Wien wohne, fahre ich viel Rad."],
  en: "als = single event in the past; wenn = repeated or future; bevor = before; nachdem = after; während = while; bis = until; seit(dem) = since. All send the verb to the end.",
  ex: [
    { t: "gap", q: "[[Als]] ich 18 Jahre alt war, habe ich den Führerschein gemacht.", h: "Einmal, Vergangenheit." },
    { t: "gap", q: "Immer [[wenn]] es regnet, nehme ich den Bus.", h: "„Immer“ = wiederholt." },
    { t: "gap", q: "[[Bevor]] du gehst, mach bitte das Licht aus.", h: "Zuerst das Licht, dann gehen." },
    { t: "gap", q: "[[Nachdem]] wir gegessen hatten, sind wir spazieren gegangen.", h: "Zuerst essen, dann spazieren." },
    { t: "gap", q: "[[Während]] die Kinder schlafen, lese ich ein Buch.", h: "Gleichzeitig." },
    { t: "gap", q: "Warte bitte hier, [[bis]] ich zurückkomme.", h: "Bis zu einem Zeitpunkt." },
    { t: "gap", q: "[[Seit/Seitdem]] ich jeden Tag spazieren gehe, schlafe ich besser.", h: "Von einem Zeitpunkt bis jetzt." },
    { t: "mc", q: "___ ich klein war, hatte ich Angst vor Hunden.", o: ["Wenn", "Als", "Wann"], a: 1, h: "Eine Periode in der Vergangenheit, einmalig." },
    { t: "mc", q: "___ ich Zeit habe, besuche ich meine Freundin.", o: ["Als", "Wenn", "Nachdem"], a: 1, h: "Allgemein / immer wieder." },
    { t: "order", w: "Bevor ich schlafen gehe, lese ich immer ein bisschen.", h: "Nebensatz zuerst → Verb – Subjekt." },
    { t: "order", w: "Während meine Tochter Hausaufgaben macht, koche ich das Abendessen.", h: "Verb – Komma – Verb." }
  ]
},
{
  id: "neg", title: "21 · nicht oder kein?", sub: "Verneinung",
  teach: "**kein** verneint Nomen **ohne Artikel** oder mit **ein**: _Ich habe **kein** Auto. Ich habe **keine** Zeit._\n**nicht** verneint alles andere (Verben, Adjektive, Nomen mit der/die/das, Namen): _Ich komme **nicht**. Das ist **nicht** teuer. Ich finde den Schlüssel **nicht**._\n\n**nicht** steht meistens **am Ende** oder **vor** dem, was verneint wird: _Ich gehe **nicht** ins Kino. Das Essen ist **nicht** gut._",
  en: "kein = no/not a (nouns without article or with ein). nicht = everything else; usually at the end or before the negated part.",
  ex: [
    { t: "gap", q: "Ich habe heute [[keine]] Zeit.", h: "Nomen ohne Artikel, feminin." },
    { t: "gap", q: "Wir haben [[kein]] Auto.", h: "ein Auto → ?" },
    { t: "gap", q: "Das Wasser ist [[nicht]] kalt.", h: "Adjektiv verneinen." },
    { t: "gap", q: "Ich verstehe die Frage [[nicht]].", h: "Verb / Nomen mit „die“." },
    { t: "gap", q: "Er hat [[keinen]] Führerschein.", h: "Akkusativ maskulin." },
    { t: "gap", q: "Leider kann ich morgen [[nicht]] kommen.", h: "Verb verneinen." },
    { t: "mc", q: "Ich trinke ___ Alkohol.", o: ["nicht", "kein", "keinen"], a: 2, h: "der Alkohol, Akkusativ, ohne Artikel." },
    { t: "mc", q: "Das ist ___ meine Tasche.", o: ["kein", "nicht", "keine"], a: 1, h: "„meine“ ist ein Possessivartikel, kein „ein“." },
    { t: "order", w: "Ich habe leider keine Erfahrung in diesem Bereich.", h: "„keine“ direkt vor dem Nomen." }
  ]
}
]);
