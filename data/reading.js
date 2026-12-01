/* Lesen: original texts in the ÖIF/DTÖ task types + longer B1 texts with {{Wort|meaning}} vocabulary.
   kind: "teil1" (directory), "teil2" (ads matching), "teil3" (letter/press: tf+mc), "teil4" (rules: tf), "teil5" (gap letter), "plus" (B1+ text). */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.reading = [
{
  id: "r1", kind: "teil1", title: "Ärztezentrum — Wegweiser", sub: "Teil 1 · Verzeichnis",
  text: "ÄRZTEZENTRUM DONAUSTADT — Wegweiser\n\n3. Stock: Augenarzt Dr. Weber · Hautärztin Dr. Lindner · Physiotherapie\n2. Stock: Kinderärztin Dr. Bauer · Frauenärztin Dr. Horvath · Labor (Blutabnahme Mo–Fr 7–10 Uhr)\n1. Stock: Allgemeinmedizin Dr. Novak · Zahnambulatorium · Röntgen\nErdgeschoss: Anmeldung · Apotheke · Café\nKeller: Garage (Einfahrt Hintergasse)",
  ex: [
    { t: "mc", q: "Ihr Sohn hat Fieber und Ausschlag. Wohin gehen Sie zuerst?", o: ["2. Stock", "3. Stock", "anderes Stockwerk"], a: 0, h: "Für Kinder gibt es eine eigene Ärztin." },
    { t: "mc", q: "Sie brauchen eine neue Brille.", o: ["1. Stock", "3. Stock", "anderes Stockwerk"], a: 1, h: "Welcher Arzt untersucht die Augen?" },
    { t: "mc", q: "Ihr Arzt möchte Ihr Blut untersuchen.", o: ["2. Stock", "Erdgeschoss", "anderes Stockwerk"], a: 0, h: "Blut wird im … abgenommen." },
    { t: "mc", q: "Sie haben Zahnschmerzen.", o: ["1. Stock", "3. Stock", "anderes Stockwerk"], a: 0, h: "Zahn = ?" },
    { t: "mc", q: "Sie haben ein Rezept und brauchen das Medikament.", o: ["Erdgeschoss", "1. Stock", "anderes Stockwerk"], a: 0, h: "Medikamente bekommt man in der …" },
    { t: "mc", q: "Sie haben Rückenschmerzen und der Arzt hat Ihnen Übungen verschrieben.", o: ["2. Stock", "Erdgeschoss", "anderes Stockwerk"], a: 2, h: "Übungen für den Körper macht man bei der Physiotherapie. Wo ist sie?" }
  ]
},
{
  id: "r2", kind: "teil1", title: "Volkshochschule — Kursprogramm", sub: "Teil 1 · Verzeichnis",
  text: "VOLKSHOCHSCHULE — Kursräume Herbst\n\nRaum 101–105 (1. Stock): Sprachen (Deutsch, Englisch, Italienisch, Arabisch)\nRaum 201–203 (2. Stock): Computer & Internet · Bewerbungstraining\nRaum 301 (3. Stock): Yoga · Rückengymnastik · Tanz\nKüche (Erdgeschoss): Kochkurse\nWerkstatt (Keller): Holzarbeiten · Fahrradreparatur\nSekretariat (Erdgeschoss): Anmeldung, Zahlung, Kursbestätigungen",
  ex: [
    { t: "mc", q: "Sie möchten lernen, wie man eine gute Bewerbung schreibt.", o: ["1. Stock", "2. Stock", "anderes Stockwerk"], a: 1, h: "Bewerbung → welcher Bereich?" },
    { t: "mc", q: "Sie brauchen eine Bestätigung, dass Sie den Kurs besucht haben.", o: ["Erdgeschoss", "1. Stock", "anderes Stockwerk"], a: 0, h: "Papiere und Bestätigungen gibt es im …" },
    { t: "mc", q: "Ihr Fahrrad hat einen Platten und Sie möchten lernen, es selbst zu reparieren.", o: ["Erdgeschoss", "3. Stock", "anderes Stockwerk"], a: 2, h: "Die Werkstatt ist nicht im Erdgeschoss oder 3. Stock." },
    { t: "mc", q: "Sie möchten Italienisch für den Urlaub lernen.", o: ["1. Stock", "2. Stock", "anderes Stockwerk"], a: 0, h: "Sprachen." },
    { t: "mc", q: "Sie sitzen viel im Büro und haben Rückenschmerzen.", o: ["2. Stock", "3. Stock", "anderes Stockwerk"], a: 1, h: "Gymnastik für den Rücken." }
  ]
},
{
  id: "r3", kind: "teil2", title: "Kleinanzeigen: Wohnen & Haushalt", sub: "Teil 2 · Anzeigen zuordnen",
  ads: [
    "a|Nachmieter gesucht! 2-Zimmer-Wohnung, 55 m², 15. Bezirk, ab 1. März. Miete 720 € inkl. Betriebskosten. Keine Haustiere. Tel. 0664 / 120 33 41",
    "b|Umzugshilfe mit Transporter — Studenten helfen günstig und schnell, auch am Wochenende. 25 € pro Stunde und Person. umzugsprofis@mail.at",
    "c|Verschenke Kinderbett (Holz, guter Zustand) und Kinderwagen. Nur Selbstabholung in Floridsdorf. Tel. 0699 / 233 18 70",
    "d|Reinigungskraft für Bürogebäude gesucht, Teilzeit, Montag bis Freitag 6–9 Uhr. Deutschkenntnisse A2. Bewerbung: office@sauberplus.at",
    "e|WG-Zimmer frei! Wir (2 Studentinnen, 24 und 26) suchen eine Mitbewohnerin. 18 m², 420 € warm, ruhige Lage nahe U6.",
    "f|Reparaturcafé jeden 1. Samstag im Monat: Wir reparieren kostenlos Toaster, Lampen, Kleidung und Fahrräder. Pfarrsaal St. Josef, 10–14 Uhr.",
    "g|Haus mit Garten in Mödling zu kaufen, 5 Zimmer, 140 m². Für Familien ideal. Preis auf Anfrage.",
    "h|Erfahrene Babysitterin (Studentin, Erste-Hilfe-Kurs) betreut Ihre Kinder abends und am Wochenende. 12 € / Stunde. Tel. 0676 / 445 90 12"
  ],
  ex: [
    { t: "mc", q: "Ihr Kollege (35) sucht eine kleine Wohnung für sich und seinen Hund.", o: ["a", "e", "g", "x (keine Anzeige passt)"], a: 3, h: "Lies bei a genau: Was ist nicht erlaubt? Und wen sucht die WG in e?" },
    { t: "mc", q: "Ihre Nachttischlampe funktioniert nicht mehr. Sie möchten sie reparieren lassen, aber kein Geld ausgeben.", o: ["b", "f", "d", "x"], a: 1, h: "Wo repariert man kostenlos?" },
    { t: "mc", q: "Sie ziehen um und brauchen Hilfe beim Tragen der Möbel.", o: ["b", "c", "f", "x"], a: 0, h: "Wer bietet Hilfe mit einem Transporter an?" },
    { t: "mc", q: "Ihre Nachbarin bekommt bald ein Baby und hat wenig Geld.", o: ["c", "h", "g", "x"], a: 0, h: "Etwas gratis für ein Baby." },
    { t: "mc", q: "Sie möchten am Samstagabend ins Theater gehen. Wer passt auf Ihre Kinder auf?", o: ["d", "e", "h", "x"], a: 2, h: "„betreut Kinder abends“." },
    { t: "mc", q: "Ihr Bruder sucht einen Job am frühen Morgen, damit er am Nachmittag Zeit für einen Kurs hat.", o: ["b", "d", "h", "x"], a: 1, h: "Arbeitszeit 6–9 Uhr." }
  ]
},
{
  id: "r4", kind: "teil2", title: "Kleinanzeigen: Freizeit & Kurse", sub: "Teil 2 · Anzeigen zuordnen",
  ads: [
    "a|Laufgruppe Prater: Wir laufen jeden Dienstag und Donnerstag um 18 Uhr, Anfänger willkommen! Treffpunkt Hauptallee. Kostenlos.",
    "b|Schwimmkurs für Erwachsene, die Angst vor dem Wasser haben. Kleine Gruppen, nur Frauen. 8 Termine, 96 €. Hallenbad Hietzing.",
    "c|Nähkurs für Anfänger: Lernen Sie, Ihre eigene Kleidung zu nähen. Nähmaschinen vorhanden. Samstag 9–13 Uhr.",
    "d|Gitarre zu verkaufen, kaum benutzt, mit Tasche. 80 €. Tel. 0650 / 811 22 39",
    "e|Mama-Baby-Treff: Jeden Mittwochvormittag im Familienzentrum. Spielen, Kaffee, Austausch. Freier Eintritt.",
    "f|Gartenhilfe gesucht: Rentnerin sucht jemanden für Rasenmähen und Gartenarbeit, 2× im Monat, gute Bezahlung.",
    "g|Konversationsrunde Deutsch B1: Wir sprechen über Alltagsthemen. Bücherei Ottakring, Freitag 17 Uhr, gratis, ohne Anmeldung.",
    "h|Fotokurs online: Schöne Fotos mit dem Handy! 4 Abende per Videokonferenz, 49 €."
  ],
  ex: [
    { t: "mc", q: "Sie möchten Ihr Deutsch beim Reden verbessern, aber nichts bezahlen.", o: ["c", "g", "h", "x"], a: 1, h: "Sprechen + gratis." },
    { t: "mc", q: "Ihre Freundin kann nicht schwimmen und fühlt sich mit Männern im Kurs unwohl.", o: ["a", "b", "e", "x"], a: 1, h: "„nur Frauen“." },
    { t: "mc", q: "Sie möchten Klavierunterricht nehmen.", o: ["d", "g", "c", "x"], a: 3, h: "Gibt es eine Anzeige über Klavier? Gitarre ist ein anderes Instrument." },
    { t: "mc", q: "Sie möchten nach der Arbeit gemeinsam mit anderen Sport machen.", o: ["a", "b", "f", "x"], a: 0, h: "Abends, in der Gruppe." },
    { t: "mc", q: "Sie möchten lernen, mit Ihrem Telefon bessere Bilder zu machen.", o: ["c", "h", "d", "x"], a: 1, h: "Handy + Fotos." },
    { t: "mc", q: "Sie haben ein kleines Kind und suchen am Vormittag Kontakt zu anderen Eltern.", o: ["e", "g", "a", "x"], a: 0, h: "Treffen für Eltern mit Babys." }
  ]
},
{
  id: "r5", kind: "teil3", title: "Brief der Hausverwaltung", sub: "Teil 3 · richtig/falsch + a/b/c",
  text: "Sehr geehrte Mieterinnen und Mieter!\n\nIn der Woche vom 14. bis 18. Oktober werden in unserem Haus die Wasserleitungen erneuert. Am Dienstag, dem 15. Oktober, gibt es von 8 bis 14 Uhr kein Wasser. Bitte füllen Sie sich am Montagabend einige Flaschen mit Trinkwasser.\n\nDie Handwerker müssen auch in jede Wohnung kommen, um die Wasserzähler zu tauschen. Das dauert etwa 15 Minuten. Wenn Sie am Mittwoch zwischen 9 und 12 Uhr nicht zu Hause sein können, geben Sie Ihren Schlüssel bitte bis Montag beim Hausbesorger ab oder vereinbaren Sie unter 01 / 402 18 90 einen anderen Termin.\n\nWir bitten um Ihr Verständnis.\nMit freundlichen Grüßen\nIhre Hausverwaltung Kramer & Söhne",
  ex: [
    { t: "tf", q: "Am 15. Oktober gibt es den ganzen Tag kein Wasser.", a: false, h: "Lies die Uhrzeit genau." },
    { t: "mc", q: "Was sollen die Mieter tun, wenn sie am Mittwochvormittag arbeiten?", o: ["Den Termin absagen.", "Den Schlüssel abgeben oder anrufen.", "Am Montagabend Wasser holen."], a: 1, h: "Lies den zweiten Absatz." }
  ]
},
{
  id: "r6", kind: "teil3", title: "Zeitungsartikel: Mehr Radwege", sub: "Teil 3 · richtig/falsch + a/b/c",
  text: "Mehr Platz für Radfahrer\n\nDie Stadt will bis Ende nächsten Jahres 40 Kilometer neue Radwege bauen. Besonders in den äußeren Bezirken fehlen sichere Wege, sagt die Verkehrsstadträtin. Eine Umfrage hat gezeigt, dass 60 Prozent der Befragten öfter mit dem Rad fahren würden, wenn es mehr Radwege gäbe. Viele nennen die Angst vor Unfällen als wichtigsten Grund, das Rad stehen zu lassen.\n\nNicht alle sind begeistert: Einige Geschäftsleute befürchten, dass Parkplätze verloren gehen und weniger Kunden kommen. Die Stadt verspricht, dass für jeden gestrichenen Parkplatz in der Nähe eine Alternative gesucht wird.",
  ex: [
    { t: "tf", q: "Viele Menschen fahren nicht mit dem Rad, weil sie es für gefährlich halten.", a: true, h: "„Angst vor Unfällen“." },
    { t: "mc", q: "Die Geschäftsleute …", o: ["wollen mehr Radwege.", "haben Angst, Kunden zu verlieren.", "bauen neue Parkplätze."], a: 1, h: "„befürchten“ = haben Angst, dass …" }
  ]
},
{
  id: "r7", kind: "teil3", title: "E-Mail vom Kindergarten", sub: "Teil 3 · richtig/falsch + a/b/c",
  text: "Liebe Eltern,\n\nam Freitag, dem 6. Juni, feiern wir unser Sommerfest! Es beginnt um 15 Uhr im Garten des Kindergartens. Bei Regen feiern wir im Turnsaal. Die Kinder zeigen einen kleinen Tanz, den sie mit Frau Petra geübt haben.\n\nWir freuen uns, wenn Sie etwas für das Buffet mitbringen — bitte keine Speisen mit Nüssen, weil zwei Kinder in der Gruppe allergisch sind. Geschwister und Großeltern sind herzlich eingeladen.\n\nAchtung: An diesem Tag schließt der Kindergarten schon um 13 Uhr. Bitte holen Sie Ihr Kind rechtzeitig ab.\n\nHerzliche Grüße\nIhr Kindergarten-Team Sonnenblume",
  ex: [
    { t: "tf", q: "Das Fest findet nur bei schönem Wetter statt.", a: false, h: "Was passiert bei Regen?" },
    { t: "mc", q: "Am 6. Juni …", o: ["müssen die Kinder bis 15 Uhr im Kindergarten bleiben.", "ist der Kindergarten am Nachmittag nicht geöffnet.", "dürfen keine Großeltern kommen."], a: 1, h: "Lies den letzten Absatz." }
  ]
},
{
  id: "r8", kind: "teil4", title: "Benutzungsordnung der Stadtbücherei", sub: "Teil 4 · Regeln: richtig/falsch",
  text: "BENUTZUNGSORDNUNG — Stadtbücherei\n\nAusweis: Für das Ausleihen brauchen Sie einen Büchereiausweis. Er ist für Kinder und Jugendliche bis 18 Jahre kostenlos, Erwachsene zahlen 25 € im Jahr.\n\nLeihfrist: Bücher können Sie 4 Wochen ausleihen, DVDs nur 1 Woche. Eine Verlängerung ist zweimal möglich — online, telefonisch oder vor Ort —, wenn niemand das Medium reserviert hat.\n\nVerspätung: Für jeden Tag Verspätung zahlen Sie 20 Cent pro Medium.\n\nIm Haus: Essen ist nur im Café erlaubt. Getränke in verschließbaren Flaschen dürfen Sie mitnehmen. Bitte telefonieren Sie im Eingangsbereich.\n\nVerlust: Wenn Sie ein Medium verlieren oder beschädigen, müssen Sie es ersetzen.",
  ex: [
    { t: "tf", q: "Eine 16-jährige Schülerin muss für den Ausweis nichts bezahlen.", a: true, h: "Altersgrenze lesen." },
    { t: "tf", q: "Eine DVD kann man genauso lange ausleihen wie ein Buch.", a: false, h: "Vergleiche die Leihfristen." },
    { t: "tf", q: "Man darf im Lesesaal eine Flasche Wasser trinken.", a: true, h: "Getränke in verschließbaren Flaschen …" },
    { t: "tf", q: "Ein Buch kann man immer verlängern.", a: false, h: "Es gibt eine Bedingung (wenn …)." }
  ]
},
{
  id: "r9", kind: "teil4", title: "Badeordnung Freibad", sub: "Teil 4 · Regeln: richtig/falsch",
  text: "BADEORDNUNG\n\n• Kinder unter 10 Jahren dürfen nur in Begleitung eines Erwachsenen ins Bad.\n• Vor dem Schwimmen müssen alle Badegäste duschen.\n• Springen ist nur vom Sprungturm erlaubt, wenn der Bademeister anwesend ist.\n• Glasflaschen sind auf dem ganzen Gelände verboten.\n• Hunde dürfen nicht mitgenommen werden, ausgenommen Assistenzhunde.\n• Wertsachen können Sie kostenlos in den Kästchen beim Eingang einsperren. Für verlorene Gegenstände übernimmt das Bad keine Haftung.",
  ex: [
    { t: "tf", q: "Ein achtjähriges Kind darf allein ins Bad gehen.", a: false, h: "Grenze: 10 Jahre." },
    { t: "tf", q: "Man darf eine Glasflasche auf die Liegewiese mitnehmen.", a: false, h: "„auf dem ganzen Gelände“." },
    { t: "tf", q: "Für das Kästchen beim Eingang muss man nichts bezahlen.", a: true, h: "Lies den letzten Punkt." }
  ]
},
{
  id: "r10", kind: "teil5", title: "Brief an die Vermieterin", sub: "Teil 5 · Lücken füllen",
  text: "Sehr geehrte Frau Steiner,\n\nich schreibe Ihnen, __1__ in meiner Küche seit Montag die Heizung nicht funktioniert. Es ist sehr kalt, __2__ ich mit einem kleinen Elektroofen heize. Ich habe schon versucht, Sie anzurufen, __3__ leider waren Sie nicht erreichbar.\nKönnten Sie bitte einen Installateur schicken? Ich bin jeden Tag ab 16 Uhr zu Hause, am Freitag __4__ den ganzen Tag. Bitte sagen Sie mir Bescheid, __5__ der Installateur kommen kann.\nVielen Dank im Voraus!\n__6__ freundlichen Grüßen\nAmira Haddad",
  ex: [
    { t: "mc", num: "1", q: "Lücke 1", o: ["weil", "denn", "deshalb"], a: 0, h: "Danach: „… nicht funktioniert“ — wo steht das Verb?" },
    { t: "mc", num: "2", q: "Lücke 2", o: ["obwohl", "sodass", "trotzdem"], a: 1, h: "Eine Folge, und das Verb „heize“ steht am Ende." },
    { t: "mc", num: "3", q: "Lücke 3", o: ["aber", "weil", "oder"], a: 0, h: "Gegensatz; danach „waren Sie“ — Position 0 oder 1? „leider“ ist hier Position 1." },
    { t: "mc", num: "4", q: "Lücke 4", o: ["noch", "sogar", "erst"], a: 1, h: "Am Freitag ist sie noch mehr zu Hause als sonst." },
    { t: "mc", num: "5", q: "Lücke 5", o: ["wann", "wenn", "als"], a: 0, h: "Eine indirekte Frage nach der Zeit." },
    { t: "mc", num: "6", q: "Lücke 6", o: ["Mit", "Bei", "Von"], a: 0, h: "Feste Grußformel." }
  ]
},
{
  id: "r11", kind: "teil5", title: "E-Mail an die Sprachschule", sub: "Teil 5 · Lücken füllen",
  text: "Sehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige gelesen und interessiere mich __1__ den Abendkurs B1. Ich lebe seit vielen Jahren in Wien und möchte mich auf die Integrationsprüfung vorbereiten. Ich arbeite tagsüber, __2__ kann ich nur am Abend lernen.\nKönnten Sie mir bitte mitteilen, __3__ noch Plätze frei sind? Außerdem möchte ich wissen, __4__ viel der Kurs kostet und ob es Übungsmaterial gibt.\nIch würde mich sehr über eine schnelle Antwort __5__ .\n__6__ freundlichen Grüßen\nLea Morales",
  ex: [
    { t: "mc", num: "1", q: "Lücke 1", o: ["für", "an", "über"], a: 0, h: "sich interessieren + ?" },
    { t: "mc", num: "2", q: "Lücke 2", o: ["weil", "deshalb", "denn"], a: 1, h: "Danach: „kann ich“ — das Verb kommt sofort." },
    { t: "mc", num: "3", q: "Lücke 3", o: ["ob", "dass", "wenn"], a: 0, h: "Ja/Nein: Sind Plätze frei?" },
    { t: "mc", num: "4", q: "Lücke 4", o: ["was", "wie", "wo"], a: 1, h: "___ viel kostet …?" },
    { t: "mc", num: "5", q: "Lücke 5", o: ["freuen", "gefreut", "freue"], a: 0, h: "„würde“ + Infinitiv am Ende." },
    { t: "mc", num: "6", q: "Lücke 6", o: ["Mit", "Für", "Viele"], a: 0, h: "Feste Formel am Ende eines formellen Briefs." }
  ]
},
{
  id: "p1", kind: "plus", title: "Ein neues Leben auf dem Land?", sub: "B1+ Lesetext mit Wortschatz",
  text: "Immer mehr junge Familien {{verlassen|leave}} die großen Städte. In den letzten Jahren sind die {{Mieten|rents}} in Wien, Graz und Salzburg stark {{gestiegen|risen}}, und viele Eltern wünschen sich einen Garten für ihre Kinder. Das Leben auf dem Land hat aber nicht nur {{Vorteile|advantages}}.\n\n„Am Anfang war alles neu und spannend“, erzählt Sabine K., die mit ihrem Mann und zwei Kindern in ein Dorf im Waldviertel gezogen ist. „Aber ohne Auto geht hier fast nichts. Der Bus fährt nur dreimal am Tag, und der nächste Supermarkt ist zwölf Kilometer entfernt.“ Inzwischen haben sie zwei Autos – eine {{Ausgabe|expense}}, mit der sie nicht {{gerechnet|reckoned, expected}} hatten.\n\nViele Gemeinden versuchen, neue {{Bewohner|residents}} anzulocken. Sie bieten günstige {{Grundstücke|plots of land}}, schnelles Internet und {{Kinderbetreuung|childcare}} am Nachmittag. Denn wenn Junge wegziehen, {{schließen|close}} Schulen, Geschäfte und Gasthäuser.\n\nFür Sabine hat sich der Umzug {{trotzdem|nevertheless}} gelohnt: „Die Kinder spielen draußen, die Nachbarn helfen einander, und ich arbeite drei Tage pro Woche von zu Hause. Das wäre vor zehn Jahren noch nicht {{möglich|possible}} gewesen.“",
  ex: [
    { t: "tf", q: "Die hohen Mieten sind ein Grund, warum Familien aufs Land ziehen.", a: true, h: "Erster Absatz." },
    { t: "mc", q: "Was war für Sabines Familie eine Überraschung?", o: ["Die Nachbarn waren unfreundlich.", "Sie brauchten zwei Autos.", "Es gab kein Internet."], a: 1, h: "„mit der sie nicht gerechnet hatten“." },
    { t: "mc", q: "Warum wollen Gemeinden junge Leute haben?", o: ["Damit Schulen und Geschäfte bleiben.", "Weil sie zu viele Grundstücke haben.", "Weil die Städte es verlangen."], a: 0, h: "Dritter Absatz, letzter Satz." },
    { t: "tf", q: "Sabine bereut den Umzug.", a: false, h: "„bereuen“ = es tut ihr leid. Was sagt sie am Ende?" },
    { t: "open", q: "Würdest du lieber in der Stadt oder auf dem Land leben? Schreib 2–3 Sätze mit „weil“ oder „deshalb“.", m: "Ich würde lieber in der Stadt leben, weil ich keinen Führerschein habe. Außerdem gibt es in der Stadt mehr Kultur. Auf dem Land ist es zwar ruhiger, aber ich wäre dort zu weit weg von meiner Arbeit.", h: "Ich würde lieber … leben, weil …" }
  ]
},
{
  id: "p2", kind: "plus", title: "Ehrenamt: Helfen macht glücklich", sub: "B1+ Lesetext mit Wortschatz",
  text: "Fast die Hälfte der Menschen in Österreich {{engagiert sich|gets involved}} {{ehrenamtlich|voluntarily, unpaid}}. Sie arbeiten bei der Rettung, bei der {{Feuerwehr|fire brigade}}, in Sportvereinen oder helfen älteren Menschen beim Einkaufen. Ohne diese {{freiwillige|voluntary}} Arbeit würden viele {{Angebote|services, offers}} nicht existieren.\n\nMehmet T. ist seit drei Jahren bei der Freiwilligen Feuerwehr in seinem Ort. „Am Anfang hatte ich Angst, dass mein Deutsch nicht gut genug ist“, sagt er. „Aber die Kollegen waren sehr {{geduldig|patient}}. Heute kenne ich das halbe Dorf.“ Für ihn ist das Ehrenamt auch ein Weg zur {{Integration|integration}}: Man lernt die Sprache im Alltag, findet Freunde und fühlt sich als Teil der {{Gemeinschaft|community}}.\n\nStudien zeigen, dass Menschen, die anderen helfen, {{zufriedener|more satisfied}} sind. Wichtig ist aber, sich nicht zu viel {{vorzunehmen|to take on}}. Experten {{empfehlen|recommend}}, mit wenigen Stunden pro Monat zu beginnen.",
  ex: [
    { t: "tf", q: "Ungefähr 50 % der Menschen in Österreich arbeiten freiwillig.", a: true, h: "„Fast die Hälfte“." },
    { t: "mc", q: "Wovor hatte Mehmet am Anfang Angst?", o: ["Vor dem Feuer.", "Dass seine Deutschkenntnisse nicht reichen.", "Dass er zu wenig Zeit hat."], a: 1, h: "Zweiter Absatz." },
    { t: "mc", q: "Was empfehlen Experten?", o: ["Klein anfangen.", "Jeden Tag helfen.", "Nur in Vereinen helfen."], a: 0, h: "Letzter Satz." },
    { t: "open", q: "Möchtest du dich ehrenamtlich engagieren? Wo und warum? (2–3 Sätze)", m: "Ich könnte mir vorstellen, Kindern bei den Hausübungen zu helfen. Das macht mir Spaß, und ich kann dabei auch mein Deutsch verbessern. Leider habe ich im Moment wenig Zeit, deshalb würde ich mit zwei Stunden im Monat anfangen.", h: "Ich könnte mir vorstellen, … zu …" }
  ]
},
{
  id: "p3", kind: "plus", title: "Arbeiten im Homeoffice", sub: "B1+ Lesetext mit Wortschatz",
  text: "Seit einigen Jahren arbeiten viele {{Angestellte|employees}} regelmäßig von zu Hause. Die {{Vorteile|advantages}} sind klar: Man spart den {{Arbeitsweg|commute}}, kann sich die Zeit {{flexibler|more flexibly}} einteilen und hat oft mehr Ruhe zum Arbeiten.\n\nDoch nicht für alle ist das Homeoffice ideal. Wer eine kleine Wohnung hat, arbeitet oft am Küchentisch. Kinder, Nachbarn oder die {{Waschmaschine|washing machine}} sorgen für {{Ablenkung|distraction}}. Außerdem {{fehlt|is missing}} vielen der Kontakt zu den Kollegen. „Die kurzen Gespräche in der Kaffeeküche habe ich am meisten {{vermisst|missed}}“, sagt eine Bankangestellte aus Linz.\n\nArbeitspsychologen raten, feste Arbeitszeiten {{einzuhalten|to keep to}} und Pausen zu machen. Wichtig sei auch, nach der Arbeit den Laptop wirklich zu {{schließen|close}} – sonst verschwimmt die Grenze zwischen Beruf und {{Privatleben|private life}}.",
  ex: [
    { t: "tf", q: "Im Homeoffice braucht man keine Zeit für den Weg zur Arbeit.", a: true, h: "Erster Absatz." },
    { t: "mc", q: "Was hat die Bankangestellte am meisten vermisst?", o: ["Ihren Schreibtisch.", "Die Gespräche mit Kollegen.", "Die Kaffeemaschine."], a: 1, h: "Lies ihr Zitat genau." },
    { t: "mc", q: "Was raten Arbeitspsychologen?", o: ["Länger arbeiten.", "Feste Zeiten und Pausen.", "Nur im Büro arbeiten."], a: 1, h: "Letzter Absatz." }
  ]
}
];
