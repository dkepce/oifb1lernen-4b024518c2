/* Grammar topics, part 3: the rest of the B1 inventory. Original exercises. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.grammar = (APP.DATA.grammar || []).concat([
{
  id: "doppel", title: "22 · je … desto, entweder … oder …", sub: "Zweiteilige Verbinder",
  teach: "**je + Komparativ … desto/umso + Komparativ**: Der je-Teil ist ein Nebensatz (Verb am Ende), der desto-Teil hat das **Verb direkt nach dem Komparativ**.\n_**Je** mehr ich übe, **desto besser** **spreche** ich._\n\n**entweder … oder** = eins von zwei · **sowohl … als auch** = beides · **weder … noch** = keins von beiden · **nicht nur … sondern auch** = beides (mit Betonung) · **zwar … aber** = Einschränkung.\n_Ich trinke **weder** Kaffee **noch** Tee._ _Sie spricht **nicht nur** Deutsch, **sondern auch** Englisch._",
  table: [["Verbinder", "Bedeutung", "Beispiel"], ["je … desto", "the more … the more", "Je früher wir fahren, desto weniger Stau gibt es."], ["entweder … oder", "either … or", "Entweder nehmen wir den Bus oder wir gehen zu Fuß."], ["sowohl … als auch", "both … and", "Sie hat sowohl Kinder als auch Enkel."], ["weder … noch", "neither … nor", "Er hat weder Zeit noch Geld."], ["nicht nur … sondern auch", "not only … but also", "Das Hotel war nicht nur schön, sondern auch billig."], ["zwar … aber", "admittedly … but", "Die Wohnung ist zwar klein, aber sehr hell."]],
  en: "je + comparative (verb at end), desto + comparative + verb immediately. entweder…oder = either/or; sowohl…als auch = both; weder…noch = neither/nor; nicht nur…sondern auch = not only…but also; zwar…aber = admittedly…but.",
  ex: [
    { t: "gap", q: "[[Je]] länger ich in Wien wohne, [[desto/umso]] besser gefällt mir die Stadt.", h: "the longer … the better" },
    { t: "order", w: "Je mehr ich lese, desto größer wird mein Wortschatz.", h: "je-Teil: Verb am Ende. desto + Komparativ + Verb." },
    { t: "order", w: "Je früher du kommst, desto mehr Zeit haben wir.", h: "Nach „desto mehr Zeit“ kommt sofort das Verb." },
    { t: "gap", q: "Wir fahren [[entweder]] im Juli [[oder]] im August in den Urlaub.", h: "Eins von zwei Möglichkeiten." },
    { t: "gap", q: "Ich habe [[weder]] Hunger [[noch]] Durst.", h: "Keins von beiden." },
    { t: "gap", q: "Sie spricht [[sowohl]] Türkisch [[als]] auch Deutsch.", h: "Beides." },
    { t: "gap", q: "Der Kurs ist [[nicht]] nur interessant, [[sondern]] auch kostenlos.", h: "not only … but also" },
    { t: "gap", q: "Das Auto ist [[zwar]] alt, [[aber]] es fährt noch sehr gut.", h: "Einschränkung + Gegensatz." },
    { t: "mc", q: "Je mehr Sport du machst, ___", o: ["desto fitter du bist.", "desto fitter bist du.", "desto du bist fitter."], a: 1, h: "Nach „desto + Komparativ“ steht sofort das Verb." },
    { t: "mc", q: "Er isst ___ Fleisch ___ Fisch. Er ist Vegetarier.", o: ["entweder … oder", "weder … noch", "sowohl … als auch"], a: 1, h: "Ein Vegetarier isst beides nicht." },
    { t: "mc", q: "Die Wohnung ist ___ teuer, ___ sie liegt sehr zentral.", o: ["zwar … aber", "weder … noch", "je … desto"], a: 0, h: "Etwas Negatives, dann etwas Positives." },
    { t: "open", q: "Schreib einen Satz mit „je … desto“ über das Deutschlernen.", m: "Je öfter ich Deutsch spreche, desto weniger Angst habe ich vor Fehlern.", h: "Je öfter ich …, desto … ich …" }
  ]
},
{
  id: "gen", title: "23 · Genitiv: wegen, trotz, während", sub: "des/der, wegen des Regens",
  teach: "Der **Genitiv** zeigt Besitz: _das Auto **meines** Bruder**s**, die Tasche **der** Frau._ Im Alltag sagt man oft **von + Dativ**: _das Auto von meinem Bruder_ — das ist auch richtig.\n\nWichtig für B1 sind die **Präpositionen mit Genitiv** (in Briefen und Texten): **wegen** (Grund), **trotz** (Gegensatz), **während** (Zeit), **statt/anstatt**, **innerhalb**, **außerhalb**.\nMaskulin/neutral: **des** + Nomen**-(e)s**; feminin und Plural: **der**.",
  table: [["", "mask.", "fem.", "neutr.", "Plural"], ["Genitiv", "des Mann**es** / eines Mann**es**", "der Frau / einer Frau", "des Kind**es** / eines Kind**es**", "der Kinder"]],
  examples: ["**Wegen des** Schnees fährt der Bus heute nicht.", "**Trotz der** Kälte gehen wir spazieren.", "**Während der** Arbeit darf ich nicht telefonieren."],
  en: "Genitive shows possession (des/der; masculine/neuter nouns add -s/-es). In speech von + dative is fine. Important prepositions with genitive: wegen, trotz, während, statt, innerhalb, außerhalb.",
  ex: [
    { t: "gap", q: "[[Wegen]] des Streiks fahren heute keine Züge.", h: "Grund." },
    { t: "gap", q: "[[Trotz]] des schlechten Wetters war das Fest schön.", h: "Gegensatz." },
    { t: "gap", q: "[[Während]] des Urlaubs habe ich viel gelesen.", h: "Zeit." },
    { t: "gap", q: "Wegen [[des]] Regens bleiben wir zu Hause. (der Regen)", h: "maskulin → des … -s" },
    { t: "gap", q: "Trotz [[der]] Hitze arbeiten die Bauarbeiter. (die Hitze)", h: "feminin → ?" },
    { t: "gap", q: "Das ist das Fahrrad [[meines]] Sohnes.", h: "mein + maskulin Genitiv." },
    { t: "gap", q: "Bitte bezahlen Sie [[innerhalb]] von 14 Tagen.", h: "in der Zeit von … (nicht später)." },
    { t: "mc", q: "___ einer Erkältung konnte ich nicht kommen.", o: ["Trotz", "Wegen", "Während"], a: 1, h: "Die Erkältung ist der Grund." },
    { t: "mc", q: "Das ist die Wohnung ___ Eltern.", o: ["meinen", "meiner", "meines"], a: 1, h: "Plural Genitiv." },
    { t: "mc", q: "Welche Form ist im Alltag auch richtig?", o: ["das Auto von meinem Vater", "das Auto von meines Vaters", "das Auto meinem Vater"], a: 0, h: "von + Dativ." },
    { t: "order", w: "Wegen der Baustelle ist die Straße gesperrt.", h: "Präposition + Genitiv auf Position 1, dann das Verb." }
  ]
},
{
  id: "plusq", title: "24 · Plusquamperfekt", sub: "hatte gemacht, war gegangen",
  teach: "Das Plusquamperfekt beschreibt etwas, das **noch früher** passiert ist als eine andere Sache in der Vergangenheit — oft mit **nachdem**.\nForm: **hatte/war** (Präteritum) + **Partizip II**. Die Wahl haben/sein ist wie beim Perfekt.\n\n_**Nachdem** ich gegessen **hatte**, **bin** ich spazieren gegangen._\n_Als ich zum Bahnhof kam, **war** der Zug schon **abgefahren**._",
  table: [["Perfekt", "Plusquamperfekt"], ["ich habe gegessen", "ich **hatte** gegessen"], ["ich bin gefahren", "ich **war** gefahren"], ["wir haben gewartet", "wir **hatten** gewartet"]],
  en: "Past perfect = hatte/war + past participle, for something that happened before another past event (often with nachdem).",
  ex: [
    { t: "gap", q: "Nachdem ich die Hausübung gemacht [[hatte]], habe ich ferngesehen.", h: "machen → haben, Vergangenheit." },
    { t: "gap", q: "Als wir ankamen, [[war]] der Film schon zu Ende.", h: "Hier ist es „sein“ als Vollverb im Präteritum." },
    { t: "gap", q: "Der Zug [[war]] schon abgefahren, als ich zum Bahnsteig kam.", h: "abfahren → sein." },
    { t: "gap", q: "Sie hatte den Schlüssel zu Hause [[vergessen]]. (vergessen)", h: "Partizip II (ver- → ohne ge-)." },
    { t: "gap", q: "Nachdem wir lange [[gewartet]] hatten, kam endlich der Arzt. (warten)", h: "Partizip II von warten." },
    { t: "mc", q: "Nachdem er nach Österreich ___ , hat er Deutsch gelernt.", o: ["gekommen ist", "gekommen war", "kam"], a: 1, h: "Nach „nachdem“: die frühere Handlung." },
    { t: "mc", q: "Ich konnte nicht in die Wohnung, weil ich meinen Schlüssel ___ .", o: ["verloren hatte", "verliere", "verloren werde"], a: 0, h: "Das Verlieren war vorher." },
    { t: "order", w: "Nachdem ich die Prüfung bestanden hatte, habe ich gefeiert.", h: "Nebensatz: hatte am Ende. Dann Verb – Komma – Verb." }
  ]
},
{
  id: "praet2", title: "25 · Präteritum aller Verben", sub: "ging, kam, sagte — zum Lesen und Erzählen",
  teach: "In **Zeitungen, Geschichten und Briefen** steht oft das Präteritum. Du musst die Formen vor allem **erkennen**.\n\n**Regelmäßig:** Stamm + **-te**: sagen → ich sag**te**, wir sag**ten** · arbeiten → arbeit**ete**.\n**Unregelmäßig:** neuer Vokal, ich/er ohne Endung: gehen → **ging**, kommen → **kam**, sehen → **sah**, geben → **gab**, nehmen → **nahm**, finden → **fand**, bleiben → **blieb**, schreiben → **schrieb**, sprechen → **sprach**, fahren → **fuhr**, essen → **aß**, trinken → **trank**, wissen → **wusste**, denken → **dachte**, bringen → **brachte**, werden → **wurde**.",
  table: [["", "sagen", "gehen", "fahren", "wissen"], ["ich", "sagte", "ging", "fuhr", "wusste"], ["du", "sagtest", "gingst", "fuhrst", "wusstest"], ["er/sie", "sagte", "ging", "fuhr", "wusste"], ["wir/sie", "sagten", "gingen", "fuhren", "wussten"]],
  en: "Simple past is common in written texts. Regular: stem + -te. Irregular: vowel change, no ending for ich/er (ging, kam, sah, fuhr…). Mostly you need to recognise it.",
  ex: [
    { t: "gap", q: "Gestern [[ging]] ich früh schlafen. (gehen)", h: "unregelmäßig: e → i, ohne Endung." },
    { t: "gap", q: "Sie [[kam]] um acht Uhr nach Hause. (kommen)", h: "o → a." },
    { t: "gap", q: "Er [[sagte]], dass er keine Zeit hat. (sagen)", h: "regelmäßig: -te." },
    { t: "gap", q: "Wir [[fuhren]] mit dem Zug nach Salzburg. (fahren)", h: "a → u, wir: -en." },
    { t: "gap", q: "Ich [[wusste]] die Antwort nicht. (wissen)", h: "Mischverb: wuss-te." },
    { t: "gap", q: "Das Kind [[schrieb]] einen Brief an die Oma. (schreiben)", h: "ei → ie." },
    { t: "mc", q: "„Er nahm den Bus.“ Infinitiv?", o: ["nennen", "nehmen", "nähen"], a: 1, h: "nahm ← ?" },
    { t: "mc", q: "„Sie fand die Wohnung schön.“ Infinitiv?", o: ["finden", "fahren", "fangen"], a: 0, h: "fand ← ?" },
    { t: "mc", q: "„Wir aßen im Restaurant.“ Infinitiv?", o: ["essen", "assen", "lassen"], a: 0, h: "aß ← ?" },
    { t: "mc", q: "„Es wurde kalt.“ Was bedeutet „wurde“?", o: ["became (werden)", "wanted (wollen)", "was (sein)"], a: 0, h: "Präteritum von werden." },
    { t: "tf", q: "„Ich arbeitete“ ist die Präteritum-Form von „arbeiten“.", a: true, h: "Stamm auf -t → -ete." }
  ]
},
{
  id: "futur", title: "26 · Zukunft & werden", sub: "Präsens, Futur I, Vermutung",
  teach: "Für die Zukunft benutzt man meistens einfach das **Präsens + Zeitangabe**: _**Morgen fahre** ich nach Graz._\n\n**Futur I** = **werden** + Infinitiv (am Ende): für Pläne, Versprechen und **Vermutungen**:\n_Ich **werde** dich anrufen. (Versprechen)_ _Er **wird** wohl krank **sein**. (Vermutung)_\n\n**werden** als Vollverb = become: _Sie **wird** Ärztin. Es **wird** kalt._",
  table: [["", "werden"], ["ich", "werde"], ["du", "wirst"], ["er/sie/es", "wird"], ["wir/sie/Sie", "werden"], ["ihr", "werdet"]],
  en: "Future: usually present tense + time word. Futur I (werden + infinitive) for promises, plans and guesses (er wird wohl … sein). werden alone = to become.",
  ex: [
    { t: "gap", q: "Ich [[werde]] dir morgen helfen, versprochen!", h: "werden, ich." },
    { t: "gap", q: "Es ist schon spät. Sie [[wird]] wohl im Stau stehen.", h: "Vermutung, sie (Singular)." },
    { t: "gap", q: "Was [[wirst]] du nach dem Studium machen?", h: "werden, du." },
    { t: "gap", q: "Mein Sohn möchte Polizist [[werden]].", h: "become." },
    { t: "gap", q: "Im Herbst [[wird]] es früher dunkel.", h: "es + werden." },
    { t: "mc", q: "Welcher Satz beschreibt die Zukunft auch richtig?", o: ["Nächste Woche ich fahre nach Linz.", "Nächste Woche fahre ich nach Linz.", "Nächste Woche fuhr ich nach Linz."], a: 1, h: "Präsens + Zeitangabe, Verb auf Position 2." },
    { t: "mc", q: "„Er wird wohl schon schlafen.“ Das bedeutet:", o: ["Er schläft sicher.", "Ich glaube, er schläft.", "Er will schlafen."], a: 1, h: "„wohl“ + Futur = Vermutung." },
    { t: "order", w: "Ich werde nächstes Jahr die Prüfung machen.", h: "werden auf Position 2, Infinitiv am Ende." }
  ]
},
{
  id: "lassen", title: "27 · lassen & Infinitiv ohne zu", sub: "Ich lasse das Auto reparieren.",
  teach: "**lassen + Infinitiv** = jemand anderer macht es für mich: _Ich **lasse** meine Haare **schneiden**._ (Ich schneide sie nicht selbst.)\n**lassen** = erlauben: _Meine Eltern **lassen** mich allein reisen._\n**lassen** = nicht mitnehmen: _Ich **lasse** den Schirm zu Hause._\n\nFormen: ich lasse, du **lässt**, er **lässt**, wir lassen. Perfekt: ich habe das Auto reparieren **lassen**.\n\n**Infinitiv ohne zu** auch nach **gehen, kommen, bleiben, hören, sehen, lernen**: _Ich **gehe einkaufen**. Er **bleibt sitzen**. Ich **höre** die Kinder **lachen**._",
  examples: ["Ich **lasse** meinen Mantel reinigen.", "Wir **gehen** am Samstag **schwimmen**.", "Kannst du mich bitte **in Ruhe lassen**?"],
  en: "lassen + infinitive = have something done (or allow). No 'zu' after modal verbs, lassen, gehen, kommen, bleiben, hören, sehen, lernen.",
  ex: [
    { t: "gap", q: "Mein Auto ist kaputt. Ich [[lasse]] es in der Werkstatt reparieren.", h: "Jemand anderer repariert es. ich + lassen." },
    { t: "gap", q: "Er [[lässt]] sich die Haare schneiden.", h: "er + lassen (Umlaut!)." },
    { t: "gap", q: "Wir gehen heute Abend [[essen]].", h: "gehen + Infinitiv ohne zu." },
    { t: "gap", q: "Ich habe meinen Regenschirm im Büro [[gelassen]].", h: "lassen = nicht mitnehmen, Perfekt." },
    { t: "gap", q: "Meine Eltern [[ließen]] mich als Kind nie allein in die Stadt fahren.", h: "Präteritum von lassen, Plural." },
    { t: "mc", q: "„Ich lasse den Computer reparieren.“ Wer repariert?", o: ["ich", "ein Techniker", "niemand"], a: 1, h: "lassen = jemand anderer macht es." },
    { t: "mc", q: "Welcher Satz ist richtig?", o: ["Ich gehe zu einkaufen.", "Ich gehe einkaufen.", "Ich gehe einzukaufen."], a: 1, h: "Nach gehen: Infinitiv ohne zu." },
    { t: "order", w: "Wir lassen die Wohnung vor dem Einzug streichen.", h: "lassen auf Position 2, Infinitiv am Ende." },
    { t: "order", w: "Am Sonntag gehen wir im Wald spazieren.", h: "gehen + spazieren am Ende." }
  ]
},
{
  id: "poss", title: "28 · mein, dein, sein, ihr … & Pronomen", sub: "Possessivartikel und Personalpronomen",
  teach: "**Possessivartikel:** ich → **mein**, du → **dein**, er/es → **sein**, sie → **ihr**, wir → **unser**, ihr → **euer**, sie → **ihr**, Sie → **Ihr**.\nDie Endungen sind wie bei **ein/kein**: _mein Bruder, meine Schwester, mein**en** Bruder (Akk.), mit mein**em** Bruder, mit mein**er** Schwester._\n\nAchtung: **sein** = von ihm, **ihr** = von ihr: _Tom und **seine** Frau. Anna und **ihr** Mann._\n\n**Personalpronomen** (wen? / wem?): mich/mir, dich/dir, ihn/ihm, sie/ihr, es/ihm, uns, euch, sie/ihnen, Sie/Ihnen.",
  table: [["", "Nom.", "Akk.", "Dat."], ["ich", "ich", "mich", "mir"], ["du", "du", "dich", "dir"], ["er", "er", "ihn", "ihm"], ["sie", "sie", "sie", "ihr"], ["wir", "wir", "uns", "uns"], ["ihr", "ihr", "euch", "euch"], ["sie/Sie", "sie/Sie", "sie/Sie", "ihnen/Ihnen"]],
  en: "Possessives (mein, dein, sein, ihr, unser, euer, ihr, Ihr) take the same endings as ein/kein. sein = his, ihr = her/their. Pronouns: mich/mir, dich/dir, ihn/ihm, sie/ihr …",
  ex: [
    { t: "gap", q: "Anna wohnt mit [[ihrem]] Mann in Graz.", h: "von Anna, mit + Dativ maskulin." },
    { t: "gap", q: "Tom besucht heute [[seine]] Eltern.", h: "von Tom, Plural Akkusativ." },
    { t: "gap", q: "Wir haben [[unsere]] Wohnung gestern geputzt.", h: "wir, die Wohnung." },
    { t: "gap", q: "Habt ihr [[euren]] Hund mitgebracht?", h: "ihr, der Hund, Akkusativ." },
    { t: "gap", q: "Frau Novak, ist das [[Ihre]] Tasche?", h: "höflich, die Tasche." },
    { t: "gap", q: "Ich gebe [[dir]] meine Telefonnummer.", h: "du, Dativ." },
    { t: "gap", q: "Kennst du Herrn Berger? — Ja, ich kenne [[ihn]] gut.", h: "er, Akkusativ." },
    { t: "gap", q: "Die Kinder sind müde. Ich lese [[ihnen]] noch eine Geschichte vor.", h: "sie (Plural), Dativ." },
    { t: "mc", q: "Maria hat ___ Schlüssel verloren.", o: ["seinen", "ihren", "ihr"], a: 1, h: "von Maria, der Schlüssel, Akkusativ." },
    { t: "mc", q: "Ich fahre mit ___ Freundin nach Wien.", o: ["meine", "meiner", "meinem"], a: 1, h: "mit + Dativ feminin." }
  ]
},
{
  id: "indef", title: "29 · man, jemand, niemand, etwas …", sub: "Indefinitpronomen",
  teach: "**man** = Menschen allgemein (Verb wie er/sie): _Hier **darf man** nicht rauchen._\n**jemand** (somebody) ↔ **niemand** (nobody) · **etwas** (something) ↔ **nichts** (nothing) · **alle** (all) · **viele, einige, wenige** (many, some, few).\n**einer/eine/eins** — **keiner/keine/keins** ersetzen ein Nomen: _Hast du einen Stift? — Ja, ich habe **einen**. / Nein, ich habe **keinen**._\n**welche** im Plural: _Haben wir noch Eier? — Ja, im Kühlschrank sind noch **welche**._",
  en: "man = people in general. jemand/niemand, etwas/nichts. einer/keiner replace a noun ('one'/'none'); welche = some (plural/uncountable).",
  ex: [
    { t: "gap", q: "In Österreich trennt [[man]] den Müll.", h: "Menschen allgemein." },
    { t: "gap", q: "Hat [[jemand]] meinen Schlüssel gesehen?", h: "somebody" },
    { t: "gap", q: "Ich habe geklingelt, aber [[niemand]] hat aufgemacht.", h: "nobody" },
    { t: "gap", q: "Möchtest du [[etwas]] trinken?", h: "something" },
    { t: "gap", q: "Ich verstehe [[nichts]]. Können Sie das bitte wiederholen?", h: "nothing" },
    { t: "gap", q: "Brauchst du einen Regenschirm? — Nein danke, ich habe [[einen]].", h: "der Schirm → ich habe …" },
    { t: "gap", q: "Gibt es hier eine Apotheke? — Nein, hier gibt es [[keine]].", h: "die Apotheke, verneint." },
    { t: "gap", q: "Haben wir noch Tomaten? — Ja, es sind noch [[welche]] da.", h: "Plural: some" },
    { t: "mc", q: "Wie sagt ___ das auf Deutsch?", o: ["man", "mann", "men"], a: 0, h: "Menschen allgemein — klein, ein n." },
    { t: "mc", q: "Ist ___ zu Hause? Ich höre keine Antwort.", o: ["niemand", "jemand", "nichts"], a: 1, h: "Frage nach einer Person." }
  ]
},
{
  id: "mittel", title: "30 · Satzglieder ordnen", sub: "Wann? Warum? Wie? Wo? — und Dativ vor Akkusativ",
  teach: "Wenn ein Satz viele Teile hat, hilft die Reihenfolge **te – ka – mo – lo**:\n**te**mporal (wann?) – **ka**usal (warum?) – **mo**dal (wie?) – **lo**kal (wo/wohin?).\n_Ich fahre **morgen** (te) **wegen der Arbeit** (ka) **mit dem Zug** (mo) **nach Linz** (lo)._\n\n**Objekte:** Zwei Nomen → **Dativ vor Akkusativ**: _Ich gebe **dem Kind** **den Ball**._\nAkkusativ-**Pronomen** zuerst: _Ich gebe **ihn** dem Kind. Ich gebe **ihn ihm**._\n\n**nicht** steht meistens vor der Ortsangabe oder am Ende: _Ich fahre heute **nicht** nach Linz._",
  examples: ["Wir fahren **am Samstag mit dem Auto an den See**.", "Ich schenke **meiner Mutter Blumen**.", "Ich schenke **sie** meiner Mutter."],
  en: "Order in the middle of the sentence: time – reason – manner – place (te-ka-mo-lo). Two nouns: dative before accusative; an accusative pronoun comes first.",
  ex: [
    { t: "order", w: "Ich fahre morgen mit dem Zug nach Linz.", h: "wann – wie – wohin" },
    { t: "order", w: "Wir gehen heute Abend zusammen ins Kino.", h: "wann – wie – wohin" },
    { t: "order", w: "Sie arbeitet seit drei Jahren in einer Apotheke.", h: "wie lange – wo" },
    { t: "order", w: "Ich gebe dem Nachbarn den Schlüssel.", h: "Dativ (Person) vor Akkusativ (Sache)." },
    { t: "order", w: "Ich gebe ihn dem Nachbarn.", h: "Akkusativ-Pronomen zuerst." },
    { t: "order", w: "Er ist wegen des Regens mit dem Bus zur Arbeit gefahren.", h: "warum – wie – wohin, Partizip am Ende." },
    { t: "mc", q: "Welcher Satz ist am natürlichsten?", o: ["Ich fahre nach Graz morgen mit dem Bus.", "Ich fahre morgen mit dem Bus nach Graz.", "Ich fahre mit dem Bus nach Graz morgen."], a: 1, h: "te – mo – lo" },
    { t: "mc", q: "Welcher Satz ist richtig?", o: ["Ich schicke die E-Mail Ihnen.", "Ich schicke Ihnen die E-Mail.", "Ich schicke Ihnen sie."], a: 1, h: "Dativ (Ihnen) vor Akkusativ-Nomen." },
    { t: "mc", q: "Welcher Satz ist richtig?", o: ["Ich habe nicht heute Zeit.", "Ich habe heute keine Zeit.", "Ich habe heute Zeit nicht."], a: 1, h: "Zeit ohne Artikel → kein." }
  ]
},
{
  id: "wechselv", title: "31 · legen/liegen, stellen/stehen …", sub: "Wohin? und Wo?",
  teach: "Diese Verben-Paare verwechselt man leicht:\n\n**Wohin? (Bewegung, + Akkusativ, regelmäßig):** **legen, stellen, setzen, hängen** (hängte)\n**Wo? (Position, + Dativ, unregelmäßig):** **liegen, stehen, sitzen, hängen** (hing)\n\n_Ich **lege** das Buch **auf den** Tisch. → Das Buch **liegt auf dem** Tisch._\n_Ich **stelle** die Flasche **in den** Kühlschrank. → Die Flasche **steht im** Kühlschrank._\n\n**legen/liegen** = flach (Buch, Handy) · **stellen/stehen** = aufrecht (Flasche, Vase) · **setzen/sitzen** = Person · **hängen** = an der Wand.",
  table: [["Wohin? (Akk.)", "Perfekt", "Wo? (Dat.)", "Perfekt"], ["legen", "hat gelegt", "liegen", "hat gelegen"], ["stellen", "hat gestellt", "stehen", "hat gestanden"], ["setzen", "hat gesetzt", "sitzen", "hat gesessen"], ["hängen", "hat gehängt", "hängen", "hat gehangen"]],
  en: "Movement (wohin?, accusative): legen, stellen, setzen, hängen. Position (wo?, dative): liegen, stehen, sitzen, hängen.",
  ex: [
    { t: "gap", q: "Ich [[lege]] das Handy auf den Tisch.", h: "Bewegung, flach." },
    { t: "gap", q: "Das Handy [[liegt]] auf dem Tisch.", h: "Position, flach." },
    { t: "gap", q: "Kannst du die Milch in den Kühlschrank [[stellen]]?", h: "Bewegung, aufrecht." },
    { t: "gap", q: "Die Vase [[steht]] auf dem Fensterbrett.", h: "Position, aufrecht." },
    { t: "gap", q: "Die Kinder [[sitzen]] schon am Tisch.", h: "Position, Personen." },
    { t: "gap", q: "Ich habe das Bild an die Wand [[gehängt]].", h: "Bewegung, Perfekt (regelmäßig)." },
    { t: "mc", q: "Wo ist mein Schlüssel? — Er ___ in der Küche.", o: ["legt", "liegt", "gelegt"], a: 1, h: "Wo? → Position." },
    { t: "mc", q: "Ich stelle die Tasche ___ Boden.", o: ["auf den", "auf dem", "am"], a: 0, h: "Wohin? → Akkusativ." },
    { t: "mc", q: "Die Jacke hängt ___ Schrank.", o: ["in den", "im", "in die"], a: 1, h: "Wo? → Dativ." }
  ]
},
{
  id: "nvv", title: "32 · Feste Ausdrücke (Nomen + Verb)", sub: "eine Entscheidung treffen, Bescheid geben …",
  teach: "In Briefen und bei Ämtern hört man viele **feste Verbindungen**. Lerne sie als Ganzes:\n\n**eine Entscheidung treffen** (entscheiden) · **eine Frage stellen** (fragen) · **einen Antrag stellen** (beantragen) · **Bescheid geben/sagen** (informieren) · **eine Rolle spielen** (wichtig sein) · **Hilfe leisten** (helfen) · **in Kontakt bleiben** · **Kontakt aufnehmen** · **zur Verfügung stehen** (da sein, verfügbar) · **in Ordnung sein** · **Rücksicht nehmen auf** · **einen Termin vereinbaren/ausmachen** · **Platz nehmen** (sich setzen) · **eine Prüfung ablegen** (machen) · **Angst haben vor** · **Spaß machen**.",
  en: "Fixed noun–verb phrases are very common in formal German. Learn them as one unit: eine Entscheidung treffen, einen Antrag stellen, Bescheid geben, zur Verfügung stehen …",
  ex: [
    { t: "gap", q: "Darf ich Ihnen eine Frage [[stellen]]?", h: "eine Frage …" },
    { t: "gap", q: "Wir müssen bis Freitag eine Entscheidung [[treffen]].", h: "eine Entscheidung …" },
    { t: "gap", q: "Bitte geben Sie mir [[Bescheid]], wenn das Paket ankommt.", h: "informieren = … geben" },
    { t: "gap", q: "Für Fragen stehe ich Ihnen gern zur [[Verfügung]].", h: "Ich bin für Sie da." },
    { t: "gap", q: "Der Preis spielt für uns keine große [[Rolle]].", h: "ist nicht so wichtig" },
    { t: "gap", q: "Ich möchte einen Termin [[vereinbaren/ausmachen]].", h: "einen Termin …" },
    { t: "gap", q: "Bitte nehmen Sie [[Platz]].", h: "Setzen Sie sich." },
    { t: "gap", q: "Im Bus soll man Rücksicht auf ältere Menschen [[nehmen]].", h: "Rücksicht …" },
    { t: "mc", q: "Ich möchte einen Antrag auf Familienbeihilfe ___ .", o: ["machen", "stellen", "geben"], a: 1, h: "beantragen = einen Antrag …" },
    { t: "mc", q: "Die Arbeit ___ mir viel Spaß.", o: ["macht", "hat", "gibt"], a: 0, h: "Spaß …" }
  ]
},
{
  id: "ndekl", title: "33 · n-Deklination", sub: "der Kollege → den Kollegen",
  teach: "Einige **maskuline** Nomen bekommen in **Akkusativ, Dativ und Genitiv** die Endung **-(e)n**:\n_Ich kenne den Kolleg**en**. Ich helfe dem Nachbar**n**. Ich frage den Student**en**._\n\nTypisch: maskuline Wörter auf **-e** (der Kollege, der Junge, der Kunde, der Löwe, der Deutsche), auf **-ent, -ant, -ist** (der Student, der Praktikant, der Polizist, der Tourist) und einige andere: **der Mensch, der Herr (→ Herrn), der Nachbar, der Bauer, der Name (→ Namen)**.",
  examples: ["Kennst du **den neuen Kollegen**?", "Ich spreche mit **Herrn** Huber.", "Der Arzt untersucht **den Patienten**."],
  en: "Some masculine nouns add -(e)n in all cases except nominative singular: der Kollege → den/dem Kollegen, der Herr → Herrn, der Mensch → Menschen.",
  ex: [
    { t: "gap", q: "Ich habe den neuen Kolleg[[en]] noch nicht kennengelernt.", h: "der Kollege, Akkusativ." },
    { t: "gap", q: "Sehr geehrter Herr Wagner, … — Ich schreibe Herr[[n]] Wagner eine E-Mail.", h: "der Herr, Dativ." },
    { t: "gap", q: "Die Polizei hat dem Tourist[[en]] geholfen.", h: "der Tourist, Dativ." },
    { t: "gap", q: "Wir haben unseren Nachbar[[n]] zum Essen eingeladen.", h: "der Nachbar, Akkusativ." },
    { t: "gap", q: "Der Verkäufer berät den Kund[[en]].", h: "der Kunde, Akkusativ." },
    { t: "mc", q: "Der Arzt spricht mit dem ___ .", o: ["Patient", "Patienten", "Patiente"], a: 1, h: "der Patient, Dativ." },
    { t: "mc", q: "Welche Form ist richtig?", o: ["Ich frage den Student.", "Ich frage den Studenten.", "Ich frage dem Student."], a: 1, h: "fragen + Akkusativ, n-Deklination." },
    { t: "tf", q: "„der Mensch“ hat im Akkusativ die Form „den Menschen“.", a: true, h: "der Mensch gehört zur n-Deklination." }
  ]
},
{
  id: "wort", title: "34 · Wörter bauen", sub: "-ung, -heit, -lich, -bar, un-, Partizip als Adjektiv",
  teach: "Mit ein paar Regeln verstehst du **viele neue Wörter** beim Lesen:\n\n**Verb → Nomen:** **-ung** (immer _die_): wohnen → die Wohn**ung**, bestellen → die Bestell**ung** · Infinitiv als Nomen (_das_): essen → das Essen.\n**Adjektiv → Nomen:** **-heit/-keit** (_die_): frei → die Frei**heit**, möglich → die Möglich**keit**.\n**Nomen → Adjektiv:** **-lich, -ig, -isch**: der Freund → freund**lich**, die Sonne → sonn**ig**, Österreich → österreich**isch**.\n**Verb → Adjektiv:** **-bar** = man kann es: trinken → trink**bar**, erreichen → erreich**bar**.\n**un-** = Gegenteil: freundlich → **un**freundlich · **-los** = ohne: arbeits**los**, kosten**los**.\n**Zusammengesetzte Nomen:** das letzte Wort bestimmt den Artikel: der Kinder**garten**, die Haus**tür**.\n**Partizip als Adjektiv:** das gekocht**e** Essen (= das Essen, das gekocht wurde), das weinend**e** Kind (= das Kind, das weint).",
  en: "Word building: verb + -ung = feminine noun; adjective + -heit/-keit = feminine noun; -lich/-ig/-isch make adjectives; -bar = can be done; un- = opposite; -los = without. In compound nouns the last word gives the article.",
  ex: [
    { t: "gap", q: "bestellen → die [[Bestellung]]", h: "Verb + -ung" },
    { t: "gap", q: "möglich → die [[Möglichkeit]]", h: "Adjektiv + -keit" },
    { t: "gap", q: "gesund → die [[Gesundheit]]", h: "Adjektiv + -heit" },
    { t: "gap", q: "Das Wasser kann man trinken. Es ist [[trinkbar]].", h: "Verb + -bar" },
    { t: "gap", q: "Der Kurs kostet nichts. Er ist [[kostenlos]].", h: "Nomen + -los" },
    { t: "gap", q: "Der Verkäufer war nicht freundlich, er war [[unfreundlich]].", h: "un- + Adjektiv" },
    { t: "mc", q: "Welcher Artikel? ___ Haustür", o: ["der", "die", "das"], a: 1, h: "Das letzte Wort bestimmt: die Tür." },
    { t: "mc", q: "Welcher Artikel? ___ Wohnungsschlüssel", o: ["der", "die", "das"], a: 0, h: "der Schlüssel." },
    { t: "mc", q: "„Die reparierte Waschmaschine“ bedeutet:", o: ["Die Waschmaschine repariert etwas.", "Jemand hat die Waschmaschine repariert.", "Die Waschmaschine ist kaputt."], a: 1, h: "Partizip II als Adjektiv = passiv, schon passiert." },
    { t: "mc", q: "Was ist der Artikel von „Erfahrung“?", o: ["der", "die", "das"], a: 1, h: "-ung ist immer …" }
  ]
},
{
  id: "datum", title: "35 · Datum & Zeitangaben", sub: "am dritten Mai, seit, vor, vom … bis …",
  teach: "**Datum:** _Heute ist **der** dritt**e** Mai._ — _Ich komme **am** dritt**en** Mai._ (Ordinalzahlen: erste, zweite, dritte, vierte … siebte … zwanzigste)\nGeschrieben: **am 3. Mai** / **am 3.5.** · **vom 2. bis (zum) 9. Juli** · Jahreszahlen ohne „in“: _Ich bin **2015** nach Wien gekommen._ (oder: im Jahr 2015)\n\n**vor + Dativ** = in der Vergangenheit: _**vor** drei Jahr**en**_ · **seit + Dativ** = bis jetzt: _**seit** drei Jahr**en**_ · **in + Dativ** = Zukunft: _**in** zwei Wochen_ · **nach + Dativ**: _nach dem Essen_ · **ab** = von jetzt an: _ab Montag_ · **bis** = Ende: _bis Freitag_.\nÖsterreich: **Jänner** (= Januar), **heuer** (= dieses Jahr).",
  en: "Dates: der dritte Mai / am dritten Mai, vom 2. bis 9. Juli; no 'in' before a year. vor = ago, seit = since/for, in = in (future), ab = from, bis = until. Austrian: Jänner, heuer.",
  ex: [
    { t: "gap", q: "Ich bin [[vor]] zehn Jahren nach Österreich gekommen.", h: "In der Vergangenheit, abgeschlossen." },
    { t: "gap", q: "Ich wohne [[seit]] zehn Jahren in Wien.", h: "Bis heute." },
    { t: "gap", q: "Der Kurs beginnt [[in]] zwei Wochen.", h: "Zukunft." },
    { t: "gap", q: "Mein Termin ist am [[dritten]] März. (3.)", h: "am + Ordinalzahl + -en" },
    { t: "gap", q: "Heute ist der [[erste]] Dezember. (1.)", h: "der + Ordinalzahl + -e" },
    { t: "gap", q: "Wir sind [[vom]] 2. [[bis]] 9. August im Urlaub.", h: "Anfang … Ende" },
    { t: "gap", q: "[[Ab]] Montag gelten neue Öffnungszeiten.", h: "von Montag an" },
    { t: "mc", q: "Welcher Satz ist richtig?", o: ["Ich bin in 2015 nach Wien gekommen.", "Ich bin 2015 nach Wien gekommen.", "Ich bin am 2015 nach Wien gekommen."], a: 1, h: "Jahreszahl ohne Präposition (oder „im Jahr 2015“)." },
    { t: "mc", q: "„Heuer fahren wir nicht weg.“ heuer =", o: ["dieses Jahr", "heute", "im Herbst"], a: 0, h: "Österreichisches Wort." },
    { t: "mc", q: "Welcher Monat ist „Jänner“?", o: ["Januar", "Juni", "Juli"], a: 0, h: "Der erste Monat." }
  ]
}
]);
