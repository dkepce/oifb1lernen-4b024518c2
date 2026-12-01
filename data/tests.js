/* Modelltests: original full tests in the DTÖ A2–B1 / ÖIF Integrationsprüfung B1 structure.
   Hören 20 (T1 4 · T2 5 · T3 8 · T4 3) · Lesen 25 (T1 5 · T2 5 · T3 6 · T4 3 · T5 6) · Schreiben 1 · Sprechen 3 parts.
   Plus links to the free official ÖIF material (sprachportal.at). */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
const ABC = ["a", "b", "c", "d", "e", "f"];
APP.DATA.official = {
  base: "https://sprachportal.at/fileadmin/user_upload/meinsprachportal-at/Materialen_zur_Pruefungsvorbereitung/",
  tests: [
    { id: "u1", title: "DTÖ B1 Übungstest 1", pdf: "B1/B1_DTOE_UEbungstest_1.pdf", mp3: ["A2/Audios/A2-B1_DTOE_Uebungstest_01_Audio_01.mp3"], page: "https://sprachportal.at/lernmaterial/b1-dtoe-uebungstest-1/" },
    { id: "u2", title: "DTÖ B1 Übungstest 2", pdf: "B1/B1_DTOE_UEbungstest_2.pdf", mp3: ["A2/Audios/A2-B1_DTOE_Uebungstest_02_Audio_02.mp3"], page: "https://sprachportal.at/lernmaterial/b1-dtoe-uebungstest-2/" },
    { id: "u3", title: "DTÖ B1 Übungstest 3", pdf: "B1/B1_DTOE_UEbungstest_3.pdf", mp3: ["A2/Audios/A2-B1_DTOE_Uebungstest_03_Audio_03.mp3"], page: "https://sprachportal.at/lernmaterial/b1-dtoe-uebungstest-3/" },
    { id: "mt", title: "DTÖ B1 Modelltest", pdf: "B1/B1_DTOE_Modelltest.pdf", mp3: [1, 2, 3, 4].map(n => "A2/Audios/A2-B1_Deutsch-Test_fuer_Oesterreich_Modelltest_Audio_0" + n + ".mp3"), page: "https://sprachportal.at/lernmaterial/b1-dtoe-modelltest/" }
  ],
  more: [
    ["Fragenkatalog Werte- und Orientierungswissen B1 (offiziell, PDF)", "https://sprachportal.at/fileadmin/user_upload/meinsprachportal-at/Materialen_zur_Pruefungsvorbereitung/B1/Fragen_Werte-_und_Orientierungswissen_B1_-_Update_2024-05.pdf"],
    ["Online-Übungstest DTÖ A2/B1 (Sprachportal)", "https://sprachportal.at/kurse-und-pruefungen/pruefungen/online-uebungstests/online-uebungstest-dtoe-a2/b1/"],
    ["Alle Übungstests (Sprachportal)", "https://sprachportal.at/kurse-und-pruefungen/pruefungsmaterialien/uebungstests/"],
    ["Werte-Übungen online (werte.sprachportal.at)", "https://werte.sprachportal.at"]
  ]
};
APP.DATA.tests = [
{
  id: "m1", title: "Modelltest 1",
  hoeren: {
    t1: [
      { lines: [{ s: "A", t: "Guten Tag, Frau Novak, hier spricht die Apotheke am Rathausplatz. Ihr Medikament ist jetzt da. Wir haben heute bis 18 Uhr offen, morgen, am Samstag, nur bis 12. Bitte bringen Sie Ihre e-card mit. Auf Wiederhören." }], q: "Was soll Frau Novak mitbringen?", o: ["ihr Rezept", "ihre e-card", "12 Euro"], a: 1 },
      { lines: [{ s: "A", t: "Hallo Herr Jovanović, hier ist Ihr Vermieter, Huber. Morgen kommt der Rauchfangkehrer zwischen acht und zehn Uhr. Wenn Sie nicht da sind, ist das kein Problem — die Hausmeisterin hat einen Schlüssel und sperrt Ihnen auf. Danke." }], q: "Was muss Herr Jovanović tun?", o: ["um acht zu Hause sein", "der Hausmeisterin einen Schlüssel geben", "nichts Besonderes"], a: 2 },
      { lines: [{ s: "A", t: "Liebe Fahrgäste, wegen einer Weichenstörung fährt die Straßenbahnlinie 6 heute nur bis zum Matzleinsdorfer Platz. Fahrgäste in Richtung Simmering steigen bitte dort in die Ersatzbusse um. Wir danken für Ihr Verständnis." }], q: "Was sollen Fahrgäste nach Simmering tun?", o: ["in einen Bus umsteigen", "mit der U-Bahn fahren", "zu Fuß gehen"], a: 0 },
      { lines: [{ s: "A", t: "Hallo, hier ist Lisa vom Yogakurs. Der Kurs morgen fällt nicht aus, aber er findet ausnahmsweise im Raum 3 statt, nicht im großen Saal. Und bitte bringt eure eigenen Matten mit, unsere werden gerade gereinigt. Bis morgen!" }], q: "Was ist morgen anders?", o: ["Der Kurs fällt aus.", "Der Kurs ist in einem anderen Raum.", "Der Kurs beginnt später."], a: 1 }
    ],
    t2: [
      { lines: [{ s: "A", t: "Und nun zum Wetter: Am Vormittag ist es in ganz Österreich noch trocken. Ab Mittag gibt es im Westen Gewitter, die am Abend auch Wien erreichen. Die Temperaturen liegen zwischen 24 und 29 Grad." }], q: "Wann gibt es in Wien Gewitter?", o: ["am Vormittag", "zu Mittag", "am Abend"], a: 2 },
      { lines: [{ s: "A", t: "Sie suchen einen Job für den Sommer? Das Freibad Kongreßbad sucht noch zwei Kassiererinnen oder Kassierer für Juli und August. Bewerbungen bitte bis Freitag per E-Mail. Erfahrung ist nicht nötig." }], q: "Wen sucht das Freibad?", o: ["Bademeister", "Personal für die Kassa", "Schwimmlehrer"], a: 1 },
      { lines: [{ s: "A", t: "Verkehrsinformation: Die Westautobahn ist zwischen Melk und Ybbs wegen eines Lkw-Unfalls in Richtung Salzburg gesperrt. Die Umleitung führt über die B1. Rechnen Sie mit einer Verzögerung von etwa einer halben Stunde." }], q: "Wie lange dauert die Verzögerung ungefähr?", o: ["10 Minuten", "30 Minuten", "eine Stunde"], a: 1 },
      { lines: [{ s: "A", t: "Hier ist Radio Wien mit einem Tipp für das Wochenende: Am Samstag gibt es am Karlsplatz ein großes Fest mit Essen aus über zwanzig Ländern. Der Eintritt ist frei, für die Kinder gibt es ein Puppentheater." }], q: "Was gibt es auf dem Fest?", o: ["internationales Essen", "ein Konzert", "einen Flohmarkt"], a: 0 },
      { lines: [{ s: "A", t: "Gesundheitstipp: Im Winter trinken viele Menschen zu wenig. Ärzte empfehlen mindestens eineinhalb Liter Wasser oder ungesüßten Tee pro Tag — auch wenn man keinen Durst hat." }], q: "Was empfehlen die Ärzte?", o: ["viel Kaffee", "genug trinken, auch ohne Durst", "nur warmes Wasser"], a: 1 }
    ],
    t3: [
      { lines: [{ s: "A", t: "Grüß dich, Ahmet! Hast du am Samstag Zeit? Ich ziehe um und brauche Hilfe." }, { s: "B", t: "Am Samstag arbeite ich bis Mittag. Am Nachmittag könnte ich kommen." }, { s: "A", t: "Super, das reicht! Die schweren Möbel tragen wir sowieso erst am Nachmittag." }, { s: "B", t: "Gut, dann bin ich um zwei bei dir. Soll ich mein Auto mitnehmen?" }, { s: "A", t: "Nein, danke, ich habe einen Transporter gemietet." }],
        ex: [{ t: "tf", q: "Ahmet kann den ganzen Samstag helfen.", a: false }, { t: "mc", q: "Ahmet …", o: ["bringt sein Auto mit.", "kommt um 14 Uhr.", "mietet einen Transporter."], a: 1 }] },
      { lines: [{ s: "A", t: "Guten Tag, ich möchte mich für den Erste-Hilfe-Kurs anmelden." }, { s: "B", t: "Gern. Der nächste Kurs ist am 12. und 13. April, jeweils von 9 bis 17 Uhr." }, { s: "A", t: "Oh, am 13. kann ich leider nicht. Gibt es noch einen anderen Termin?" }, { s: "B", t: "Ja, im Mai gibt es einen Abendkurs: viermal dienstags von 18 bis 21 Uhr." }, { s: "A", t: "Das passt mir besser. Dann nehme ich den." }],
        ex: [{ t: "tf", q: "Die Frau macht den Kurs im April.", a: false }, { t: "mc", q: "Der Kurs im Mai ist …", o: ["am Wochenende", "am Abend", "am Vormittag"], a: 1 }] },
      { lines: [{ s: "A", t: "Entschuldigung, ich glaube, Sie haben mir zu wenig Wechselgeld gegeben." }, { s: "B", t: "Oh, wirklich? Sie haben mir einen Fünfziger gegeben, oder?" }, { s: "A", t: "Ja, und die Rechnung war 23 Euro 40. Sie haben mir nur 16 Euro 60 zurückgegeben." }, { s: "B", t: "Sie haben recht, es fehlen zehn Euro. Das tut mir leid, hier bitte." }],
        ex: [{ t: "tf", q: "Der Verkäufer hat einen Fehler gemacht.", a: true }, { t: "mc", q: "Wie viel Geld fehlte?", o: ["6,60 Euro", "10 Euro", "23,40 Euro"], a: 1 }] },
      { lines: [{ s: "A", t: "Du, Maria, wie war denn dein Urlaub in Kroatien?" }, { s: "B", t: "Wunderschön! Nur die Anreise war schlimm — wir standen fünf Stunden im Stau." }, { s: "A", t: "Oje! Fahrt ihr nächstes Jahr wieder hin?" }, { s: "B", t: "Ja, aber dann nehmen wir den Nachtzug. Der ist bequemer, und die Kinder können schlafen." }],
        ex: [{ t: "tf", q: "Maria hatte einen schönen Urlaub.", a: true }, { t: "mc", q: "Nächstes Jahr fährt Maria …", o: ["mit dem Auto", "mit dem Zug", "mit dem Flugzeug"], a: 1 }] }
    ],
    t4: {
      intro: "Thema: Wie lernen Sie am besten eine neue Sprache?",
      options: ["Man lernt am meisten im Gespräch mit Menschen.", "Ohne Grammatik kann man keine Sprache lernen.", "Fernsehen und Filme helfen beim Lernen.", "Ein Kurs ist zu teuer.", "Man sollte jeden Tag ein bisschen lernen.", "Kinder lernen Sprachen leichter als Erwachsene."],
      clips: [
        { lines: [{ s: "B", t: "Ich habe zwei Jahre lang Kurse besucht, aber richtig sprechen habe ich erst gelernt, als ich in einem Café gearbeitet habe. Jeden Tag mit Gästen reden — das war die beste Schule." }], a: 0 },
        { lines: [{ s: "A", t: "Bei mir funktioniert es mit Serien. Ich schaue alles auf Deutsch, zuerst mit Untertiteln, später ohne. So höre ich, wie die Leute wirklich reden." }], a: 2 },
        { lines: [{ s: "B", t: "Ich habe wenig Zeit, deshalb lerne ich jeden Morgen in der U-Bahn zehn Minuten Vokabeln. Lieber wenig, aber regelmäßig — das ist mein Geheimnis." }], a: 4 }
      ]
    }
  },
  lesen: {
    t1: { intro: "Sie sind in einem Einkaufszentrum. In welches Stockwerk gehen Sie?", text: "EINKAUFSZENTRUM DONAUPLEX\n\n2. OG: Kino · Restaurants · Spielplatz\n1. OG: Mode für Damen und Herren · Schuhe · Sportgeschäft\nEG: Drogerie · Apotheke · Bank · Handyshop · Information\nUG: Supermarkt · Getränkemarkt · Post-Partner · Schlüsseldienst",
      ex: [
        { q: "Sie brauchen einen zweiten Schlüssel für Ihre Wohnung.", o: ["EG", "UG", "anderes Stockwerk"], a: 1 },
        { q: "Ihr Handy ist kaputt.", o: ["EG", "1. OG", "anderes Stockwerk"], a: 0 },
        { q: "Sie möchten Laufschuhe kaufen.", o: ["1. OG", "EG", "anderes Stockwerk"], a: 0 },
        { q: "Sie möchten einen Film sehen.", o: ["1. OG", "UG", "anderes Stockwerk"], a: 2 },
        { q: "Sie wollen ein Paket abschicken.", o: ["EG", "UG", "anderes Stockwerk"], a: 1 }
      ] },
    t2: { ads: [
        "a|Nachhilfe in Mathematik und Deutsch für Volksschulkinder. Erfahrene Lehrerin, auch online. 20 €/Stunde.",
        "b|Gebrauchtes Damenrad zu verkaufen, 3 Gänge, guter Zustand, 90 €. Nur Abholung.",
        "c|Fahrradwerkstatt sucht Mitarbeiter/in, 30 Std./Woche, Erfahrung mit Reparaturen notwendig.",
        "d|Tauschbörse für Kinderkleidung: Bringen Sie, was zu klein ist, und nehmen Sie Neues mit. Jeden 2. Sonntag, Pfarrzentrum.",
        "e|Wohnungsputz — zuverlässige Reinigungskraft putzt Ihre Wohnung, auch Fenster. Wochentags vormittags.",
        "f|Deutschkurs für Mütter mit Kinderbetreuung im Nebenraum. Montag und Mittwoch 9–11 Uhr, kostenlos.",
        "g|Babysitterin gesucht für zwei Kinder (3 und 5), Dienstag und Donnerstag 15–19 Uhr.",
        "h|Radtour für Familien entlang der Donau, Sonntag 10 Uhr, Treffpunkt Reichsbrücke, Anmeldung nicht nötig."
      ],
      ex: [
        { q: "Ihr Sohn (8) hat Probleme mit dem Rechnen.", a: 0 },
        { q: "Ihre Tochter braucht neue Winterkleidung, aber Sie haben wenig Geld.", a: 3 },
        { q: "Sie möchten Deutsch lernen, haben aber ein kleines Kind und niemanden, der aufpasst.", a: 5 },
        { q: "Sie möchten am Wochenende mit Ihrer Familie Rad fahren.", a: 7 },
        { q: "Ihre Freundin sucht ein Kinderfahrrad.", a: 8 }
      ] },
    t3: [
      { text: "Liebe Kolleginnen und Kollegen,\n\nab nächstem Montag gibt es in unserer Kantine neue Öffnungszeiten: Frühstück gibt es von 7 bis 9 Uhr, Mittagessen von 11.30 bis 14 Uhr. Neu ist auch: Jeden Freitag gibt es ein vegetarisches Menü zum halben Preis. Wer sein eigenes Essen mitbringt, kann es in der Mikrowelle neben dem Eingang wärmen.\n\nIhr Betriebsrat",
        ex: [{ t: "tf", q: "Das Mittagessen gibt es bis 14 Uhr.", a: true }, { t: "mc", q: "Am Freitag …", o: ["ist die Kantine geschlossen.", "ist ein Menü billiger.", "gibt es kein Frühstück."], a: 1 }] },
      { text: "Weniger Plastik im Supermarkt\n\nImmer mehr Supermärkte in Österreich bieten Obst und Gemüse ohne Verpackung an. Kunden können wiederverwendbare Netze kaufen oder eigene Taschen mitbringen. Laut einer Umfrage finden das 70 Prozent der Kundinnen und Kunden gut. Kritik gibt es trotzdem: Manche sagen, dass unverpacktes Obst schneller schlecht wird. Die Händler sagen dagegen, dass die Kunden einfach öfter und weniger einkaufen sollten.",
        ex: [{ t: "tf", q: "Die meisten Kunden finden Obst ohne Plastik gut.", a: true }, { t: "mc", q: "Was empfehlen die Händler?", o: ["mehr Plastik", "öfter kleine Mengen kaufen", "kein Obst kaufen"], a: 1 }] },
      { text: "Sehr geehrte Frau Ilić,\n\nvielen Dank für Ihre Bewerbung als Verkäuferin. Wir möchten Sie gern kennenlernen und laden Sie zu einem Gespräch am Mittwoch, dem 8. Mai, um 10 Uhr ein. Bitte bringen Sie Ihre Zeugnisse mit. Falls Ihnen der Termin nicht passt, rufen Sie uns bitte bis Montag an. Wir freuen uns auf Sie!\n\nMit freundlichen Grüßen\nModehaus Berger",
        ex: [{ t: "tf", q: "Frau Ilić hat die Stelle schon bekommen.", a: false }, { t: "mc", q: "Was soll Frau Ilić tun, wenn sie am Mittwoch keine Zeit hat?", o: ["eine E-Mail schreiben", "bis Montag anrufen", "am 8. Mai vorbeikommen"], a: 1 }] }
    ],
    t4: { text: "PARKORDNUNG — Stadtpark\n\nDer Park ist von 6 bis 22 Uhr geöffnet. Hunde müssen an der Leine geführt werden; auf den Spielplätzen sind Hunde verboten. Radfahren ist nur auf den markierten Wegen erlaubt. Grillen ist nur auf dem Grillplatz beim Teich erlaubt und muss vorher beim Parkamt angemeldet werden. Bitte nehmen Sie Ihren Müll mit oder benützen Sie die Mistkübel.",
      ex: [{ q: "Man darf um 23 Uhr im Park spazieren gehen.", a: false }, { q: "Man darf mit dem Hund auf den Spielplatz gehen.", a: false }, { q: "Zum Grillen braucht man eine Anmeldung.", a: true }] },
    t5: { text: "Liebe Frau Schneider,\n\nvielen Dank __1__ die schöne Zeit in Ihrem Gästehaus! Wir haben uns sehr wohl gefühlt, __2__ das Zimmer war ruhig und das Frühstück ausgezeichnet. Leider habe ich bei der Abreise meinen Schal im Zimmer __3__ . Er ist rot und aus Wolle. Könnten Sie mir bitte sagen, __4__ Sie ihn gefunden haben? Wenn ja, würde ich Sie bitten, ihn mir mit der Post __5__ schicken. Die Kosten zahle ich natürlich gern.\n\n__6__ Grüße aus Wien\nIhre Fatma Yıldız",
      ex: [{ o: ["für", "an", "über"], a: 0 }, { o: ["weil", "denn", "deshalb"], a: 1 }, { o: ["vergessen", "verloren", "gelassen"], a: 0 }, { o: ["dass", "ob", "wenn"], a: 1 }, { o: ["zu", "um", "–"], a: 0 }, { o: ["Herzliche", "Herzlichen", "Herzlich"], a: 0 }] }
  },
  schreiben: { task: "Sie haben in einem Online-Shop eine Kaffeemaschine gekauft. Nach einer Woche funktioniert sie nicht mehr. Sie schreiben an den Kundenservice.", points: ["Was Sie gekauft haben und wann", "Was das Problem ist", "Was Sie möchten", "Wie man Sie erreicht"] },
  sprechen: { picture: "b2", plan: "p1" }
},
{
  id: "m2", title: "Modelltest 2",
  hoeren: {
    t1: [
      { lines: [{ s: "A", t: "Hallo, hier ist Frau Klein vom Kindergarten. Ihr Sohn Emil hat leichtes Fieber, 38 Grad. Es ist nicht schlimm, aber er sollte heute nach Hause. Bitte holen Sie ihn so bald wie möglich ab, spätestens bis 12 Uhr. Danke!" }], q: "Bis wann soll Emil abgeholt werden?", o: ["sofort, spätestens 12 Uhr", "am Nachmittag", "morgen"], a: 0 },
      { lines: [{ s: "A", t: "Sie sind verbunden mit dem Fundservice der Stadt Wien. Unsere Öffnungszeiten: Montag bis Freitag 8 bis 15.30 Uhr, Donnerstag bis 17.30 Uhr. Verlorene Gegenstände können Sie auch online unter fundamt.gv.at suchen." }], q: "An welchem Tag ist das Fundservice länger offen?", o: ["Montag", "Donnerstag", "Freitag"], a: 1 },
      { lines: [{ s: "A", t: "Achtung, eine Durchsage für den Fahrgast, der im Zug aus Graz seinen Rucksack vergessen hat: Der Rucksack wurde beim Schalter der Information in der Haupthalle abgegeben." }], q: "Wo ist der Rucksack jetzt?", o: ["im Zug", "bei der Information", "bei der Polizei"], a: 1 },
      { lines: [{ s: "A", t: "Grüß Gott, Herr Schmid, hier ist das Reisebüro Sonnenschein. Ihre Reise nach Griechenland ist gebucht. Die Tickets schicken wir Ihnen per E-Mail. Ihren Reisepass müssen Sie aber noch verlängern — er ist nur noch zwei Monate gültig." }], q: "Was muss Herr Schmid noch tun?", o: ["die Tickets abholen", "seinen Pass verlängern", "die Reise bezahlen"], a: 1 }
    ],
    t2: [
      { lines: [{ s: "A", t: "Die Österreichische Nationalbibliothek lädt am Sonntag zum Tag der offenen Tür. Von 10 bis 18 Uhr gibt es kostenlose Führungen durch den Prunksaal. Eine Anmeldung ist nicht nötig." }], q: "Was muss man für die Führung tun?", o: ["sich anmelden", "bezahlen", "nichts"], a: 2 },
      { lines: [{ s: "A", t: "Das Wetter: Heute bleibt es nebelig und kalt, bei Höchstwerten um 2 Grad. In der Nacht kann es auf den Straßen glatt werden. Morgen kommt von Westen Schnee, im Flachland bis zu zehn Zentimeter." }], q: "Was passiert morgen?", o: ["Es wird warm.", "Es schneit.", "Es ist nebelig."], a: 1 },
      { lines: [{ s: "A", t: "Wichtiger Hinweis für Autofahrer: Ab 1. November gilt auf allen Autobahnen die Winterausrüstungspflicht. Bei Schnee und Eis müssen Autos Winterreifen haben, sonst droht eine Strafe." }], q: "Was müssen Autos im Winter haben?", o: ["Winterreifen", "eine Vignette", "Schneeketten immer"], a: 0 },
      { lines: [{ s: "A", t: "Und hier eine Meldung aus der Wissenschaft: Forscherinnen der Universität Innsbruck haben herausgefunden, dass Bienen sich Farben besser merken können als bisher gedacht. Die Studie erscheint nächste Woche." }], q: "Worum geht es in der Meldung?", o: ["um eine Studie über Bienen", "um eine neue Universität", "um Blumen in Innsbruck"], a: 0 },
      { lines: [{ s: "A", t: "Für Musikfreunde: Das Jugendorchester spielt heute um 19.30 Uhr im Konzerthaus Werke von Mozart und Haydn. Restkarten gibt es an der Abendkassa, für Schüler und Studierende zum halben Preis." }], q: "Wer bekommt Karten günstiger?", o: ["Senioren", "Schüler und Studierende", "Familien"], a: 1 }
    ],
    t3: [
      { lines: [{ s: "A", t: "Hallo Nina, gehst du mit ins Kino? Um acht läuft der neue Film mit Julia Roberts." }, { s: "B", t: "Heute? Ich muss morgen früh raus. Lieber am Wochenende." }, { s: "A", t: "Am Samstag läuft er um sechs. Passt das?" }, { s: "B", t: "Ja, perfekt! Ich besorge die Karten online." }],
        ex: [{ t: "tf", q: "Nina geht heute ins Kino.", a: false }, { t: "mc", q: "Wer kauft die Karten?", o: ["Nina", "der Freund", "niemand"], a: 0 }] },
      { lines: [{ s: "A", t: "Guten Tag, ich habe ein Problem mit meinem Internet. Seit gestern funktioniert es nicht." }, { s: "B", t: "Haben Sie den Router schon einmal aus- und wieder eingeschaltet?" }, { s: "A", t: "Ja, zweimal. Es hat nichts geholfen." }, { s: "B", t: "Dann schicke ich Ihnen einen Techniker. Er kann morgen zwischen 13 und 17 Uhr kommen." }, { s: "A", t: "Da bin ich in der Arbeit. Geht es auch am Freitag?" }, { s: "B", t: "Ja, Freitag am Vormittag ist möglich." }],
        ex: [{ t: "tf", q: "Die Frau hat den Router noch nicht neu gestartet.", a: false }, { t: "mc", q: "Wann kommt der Techniker?", o: ["morgen Nachmittag", "Freitag am Vormittag", "heute"], a: 1 }] },
      { lines: [{ s: "A", t: "Darf ich Sie etwas fragen? Wie komme ich zum Allgemeinen Krankenhaus?" }, { s: "B", t: "Am besten mit der U6 bis zur Station Michelbeuern. Von dort sind es nur drei Minuten zu Fuß." }, { s: "A", t: "Und wo ist die U6?" }, { s: "B", t: "Gehen Sie hier geradeaus bis zur Ampel und dann links. Sie sehen schon das Schild." }],
        ex: [{ t: "tf", q: "Der Mann empfiehlt den Bus.", a: false }, { t: "mc", q: "Wie kommt man zur U6?", o: ["geradeaus und dann links", "rechts und dann geradeaus", "mit dem Bus"], a: 0 }] },
      { lines: [{ s: "A", t: "Na, wie geht's deinem Knie?" }, { s: "B", t: "Besser, danke. Ich mache jetzt zweimal pro Woche Physiotherapie." }, { s: "A", t: "Und darfst du schon wieder laufen?" }, { s: "B", t: "Noch nicht. Der Arzt sagt, ich soll noch einen Monat warten. Aber schwimmen darf ich schon." }],
        ex: [{ t: "tf", q: "Dem Mann geht es schlechter.", a: false }, { t: "mc", q: "Was darf er schon machen?", o: ["laufen", "schwimmen", "Fußball spielen"], a: 1 }] }
    ],
    t4: {
      intro: "Thema: Haustiere in der Stadt — ja oder nein?",
      options: ["Ein Hund braucht einen Garten.", "Haustiere sind gut für Kinder.", "Tiere kosten viel Geld.", "In der Stadt gibt es zu wenig Platz für Hunde.", "Ältere Menschen sind mit einem Tier weniger allein.", "Katzen sind einfacher als Hunde."],
      clips: [
        { lines: [{ s: "A", t: "Seit meine Frau gestorben ist, ist mein Dackel mein bester Freund. Wir gehen dreimal am Tag spazieren, und im Park rede ich mit vielen Leuten. Ohne ihn wäre ich sehr einsam." }], a: 4 },
        { lines: [{ s: "B", t: "Unsere Tochter wollte immer ein Tier. Jetzt haben wir zwei Meerschweinchen, und sie kümmert sich jeden Tag darum. Sie hat dadurch gelernt, Verantwortung zu übernehmen." }], a: 1 },
        { lines: [{ s: "A", t: "Ich hätte gern einen Hund, aber man muss Futter, Tierarzt, Versicherung und Hundesteuer bezahlen. Das ist mir im Moment einfach zu teuer." }], a: 2 }
      ]
    }
  },
  lesen: {
    t1: { intro: "Sie sind im Rathaus. Wohin gehen Sie?", text: "RATHAUS — Bürgerservice\n\n3. Stock: Standesamt (Heirat, Geburtsurkunden) · Staatsbürgerschaft\n2. Stock: Wohnungsamt · Sozialamt · Familienförderung\n1. Stock: Meldeamt · Pass und Personalausweis · Fundamt\nErdgeschoss: Information · Kassa · Kopierer",
      ex: [
        { q: "Sie sind umgezogen und brauchen einen neuen Meldezettel.", o: ["1. Stock", "2. Stock", "anderes Stockwerk"], a: 0 },
        { q: "Sie möchten heiraten.", o: ["2. Stock", "3. Stock", "anderes Stockwerk"], a: 1 },
        { q: "Sie haben Ihre Geldbörse verloren.", o: ["Erdgeschoss", "1. Stock", "anderes Stockwerk"], a: 1 },
        { q: "Sie müssen eine Gebühr bezahlen.", o: ["Erdgeschoss", "3. Stock", "anderes Stockwerk"], a: 0 },
        { q: "Sie brauchen Informationen über einen Parkausweis für Anrainer.", o: ["1. Stock", "2. Stock", "anderes Stockwerk"], a: 2 }
      ] },
    t2: { ads: [
        "a|Computerkurs für Senioren: E-Mails schreiben, Fotos schicken, Videotelefonie. Kleine Gruppen, viel Geduld!",
        "b|Gebrauchter Laptop, 3 Jahre alt, sehr gut erhalten, 250 €. Tel. 0664 / 552 18 09",
        "c|Handy-Reparatur: Displaytausch in 30 Minuten, alle Marken. Mo–Sa 9–19 Uhr.",
        "d|Wir suchen Verstärkung: Verkäufer/in für Elektrofachgeschäft, Vollzeit, Führerschein B erwünscht.",
        "e|Tanzkurs für Paare: Walzer, Tango, Salsa. Jeden Freitag 19 Uhr. Auch ohne Partner möglich.",
        "f|Chor sucht neue Stimmen! Wir singen Pop und Volksmusik. Probe: Mittwoch 18 Uhr. Keine Notenkenntnisse nötig.",
        "g|Hundesitter gesucht: Wer geht mit meinem Hund mittags spazieren? Montag bis Freitag.",
        "h|Nähstube: Wir ändern und reparieren Ihre Kleidung schnell und günstig."
      ],
      ex: [
        { q: "Ihre Großmutter möchte mit ihren Enkeln im Ausland per Video sprechen.", a: 0 },
        { q: "Sie singen gern, können aber keine Noten lesen.", a: 5 },
        { q: "Ihre Hose ist zu lang.", a: 7 },
        { q: "Ihr Bildschirm am Handy ist kaputt.", a: 2 },
        { q: "Sie suchen einen gebrauchten Drucker.", a: 8 }
      ] },
    t3: [
      { text: "Liebe Eltern!\n\nAm Donnerstag, dem 14. März, macht die 3b einen Ausflug ins Technische Museum. Wir fahren mit der U-Bahn und treffen uns um 8.15 Uhr vor der Schule. Die Rückkehr ist um 13 Uhr. Bitte geben Sie Ihrem Kind eine Jause, ein Getränk und 5 Euro für den Eintritt mit. Ein Mittagessen gibt es an diesem Tag nicht.\n\nViele Grüße\nIhre Klassenlehrerin",
        ex: [{ t: "tf", q: "Die Kinder essen im Museum zu Mittag.", a: false }, { t: "mc", q: "Was sollen die Kinder mitnehmen?", o: ["ein U-Bahn-Ticket", "Essen, Trinken und Geld", "ein Mittagessen"], a: 1 }] },
      { text: "Gratis Fahrräder für Studierende\n\nIn Graz können Studierende ab Oktober ein Semester lang kostenlos ein Fahrrad ausleihen. Das Projekt soll den Verkehr in der Stadt entlasten. Wer das Rad nach dem Semester zurückbringt, bekommt sogar einen Gutschein für die Mensa. Für Schäden müssen die Studierenden allerdings selbst zahlen. Die Anmeldung erfolgt online, die Zahl der Räder ist begrenzt.",
        ex: [{ t: "tf", q: "Die Räder kosten im ersten Semester nichts.", a: true }, { t: "mc", q: "Was passiert, wenn das Rad beschädigt ist?", o: ["Die Stadt bezahlt.", "Die Studierenden zahlen.", "Man bekommt einen Gutschein."], a: 1 }] },
      { text: "Sehr geehrter Herr Kaya,\n\nleider müssen wir Ihnen mitteilen, dass der Deutschkurs B1 am Dienstagabend wegen zu weniger Anmeldungen nicht stattfindet. Sie können gern in den Kurs am Donnerstagabend wechseln — dort sind noch Plätze frei. Wenn Sie das nicht möchten, bekommen Sie die Kursgebühr vollständig zurück. Bitte teilen Sie uns Ihre Entscheidung bis Ende der Woche mit.\n\nMit freundlichen Grüßen\nSprachschule Lingua",
        ex: [{ t: "tf", q: "Der Kurs am Dienstag findet statt.", a: false }, { t: "mc", q: "Was kann Herr Kaya tun?", o: ["den Kurs wechseln oder das Geld zurückbekommen", "nur den Kurs am Dienstag besuchen", "mehr bezahlen"], a: 0 }] }
    ],
    t4: { text: "REGELN FÜR DIE GEMEINSCHAFTSWASCHKÜCHE\n\nDie Waschküche kann täglich von 7 bis 20 Uhr benützt werden, sonntags nicht. Bitte tragen Sie sich in die Liste an der Tür ein. Pro Haushalt sind höchstens zwei Termine pro Woche möglich. Nach dem Waschen reinigen Sie bitte das Sieb der Maschine. Wäsche darf nicht länger als 24 Stunden im Trockenraum hängen.",
      ex: [{ q: "Man darf am Sonntag waschen.", a: false }, { q: "Man muss sich vorher in eine Liste eintragen.", a: true }, { q: "Die Wäsche darf zwei Tage im Trockenraum bleiben.", a: false }] },
    t5: { text: "Sehr geehrte Damen und Herren,\n\nich habe am Montag einen Termin __1__ Ihrem Amt. Leider kann ich nicht kommen, __2__ ich an diesem Tag eine wichtige Prüfung habe. Ich möchte Sie bitten, mir einen neuen Termin __3__ geben. Am besten __4__ es mir am Donnerstag oder Freitag. Könnten Sie mir außerdem sagen, __5__ Unterlagen ich mitbringen muss?\n\nVielen Dank im Voraus.\n__6__ freundlichen Grüßen\nMarija Petrović",
      ex: [{ o: ["auf", "bei", "in"], a: 1 }, { o: ["weil", "denn", "deshalb"], a: 0 }, { o: ["zu", "um", "für"], a: 0 }, { o: ["passt", "gefällt", "geht"], a: 0 }, { o: ["welche", "was", "ob"], a: 0 }, { o: ["Mit", "Bei", "Von"], a: 0 }] }
  },
  schreiben: { task: "Ihre Nachbarin, Frau Gruber, hat während Ihres Urlaubs Ihre Blumen gegossen und die Post genommen. Sie schreiben ihr eine Nachricht.", points: ["Dank", "Wie war Ihr Urlaub?", "Ein kleines Geschenk / eine Einladung", "Hilfe von Ihnen anbieten"] },
  sprechen: { picture: "b7", plan: "p4" }
}
];
/* expand the compact Lesen items into the normal exercise format */
APP.DATA.tests.forEach(T => {
  const L = T.lesen;
  L.t1.ex = L.t1.ex.map(e => Object.assign({ t: "mc" }, e));
  L.t2.ex = L.t2.ex.map(e => ({ t: "mc", q: e.q, o: ["a", "b", "c", "d", "e", "f", "g", "h", "x"], a: e.a, inline: true, letters: false }));
  L.t4.ex = L.t4.ex.map(e => Object.assign({ t: "tf" }, e));
  L.t5.ex = L.t5.ex.map((e, i) => ({ t: "mc", q: "Lücke " + (i + 1), o: e.o, a: e.a }));
  T.hoeren.t1 = T.hoeren.t1.map(c => ({ lines: c.lines, ex: [{ t: "mc", q: c.q, o: c.o, a: c.a }] }));
  T.hoeren.t2 = T.hoeren.t2.map(c => ({ lines: c.lines, ex: [{ t: "mc", q: c.q, o: c.o, a: c.a }] }));
  T.hoeren.t4.clips = T.hoeren.t4.clips.map((c, i) => ({ lines: c.lines, ex: [{ t: "mc", q: "Aussage " + (i + 1), o: ABC, a: c.a, inline: true }] }));
});
