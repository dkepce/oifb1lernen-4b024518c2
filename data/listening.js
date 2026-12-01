/* Hören: original scripts, read aloud by the browser's German voice (A = voice 1, B = voice 2).
   Same task types as the DTÖ/ÖIF exam. The text stays hidden until she chooses to see it. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.listeningTips = [
  "**Vor dem Hören:** Lies zuerst die Aufgaben und unterstreiche im Kopf die Schlüsselwörter (wer? wann? wo? was tun?).",
  "**Teil 1 & 2:** Oft werden mehrere Uhrzeiten, Tage oder Orte genannt — nur einer passt zur Frage. Achte auf Wörter wie _nicht, sondern, doch, erst, schon, leider_.",
  "**Teil 3:** Lies die zwei Aufgaben **vor** dem Gespräch. Achte darauf, ob jemand seine Meinung ändert („Ach so, dann …“, „Hm, eigentlich …“) — die letzte Entscheidung zählt.",
  "**Teil 4:** Lies die Sätze a–f in der Minute vorher. Bei jeder Person: Was ist ihre **Hauptaussage**? Ein Satz bleibt übrig.",
  "**Nicht hängen bleiben:** Wenn du eine Antwort verpasst, kreuze etwas an und konzentriere dich auf die nächste Aufgabe.",
  "**Österreichisch:** In der Prüfung hörst du österreichische Sprecher: _Jänner, heuer (= dieses Jahr), Grüß Gott, Ordination, Befund, Sackerl_.",
  "**Training:** Höre zuerst ohne Text. Dann mit Text mitlesen. Dann noch einmal ohne Text — du wirst merken, wie viel mehr du verstehst."
];
APP.DATA.listening = [
{
  id: "h1a", kind: "Teil 1", title: "Ansagen am Telefon 1", sub: "4 Ansagen · a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Grüß Gott, Frau Petrović, hier spricht Herr Lang von der Autowerkstatt Mayer. Ihr Auto ist leider noch nicht fertig, weil ein Ersatzteil fehlt. Das Teil kommt morgen am Vormittag. Sie können das Auto also morgen ab 16 Uhr abholen, nicht schon heute, wie besprochen. Entschuldigen Sie bitte die Verspätung. Auf Wiederhören." }],
      ex: [{ t: "mc", q: "Wann kann Frau Petrović das Auto abholen?", o: ["heute Nachmittag", "morgen Vormittag", "morgen ab 16 Uhr"], a: 2, h: "Achte auf „nicht schon heute“ und auf das Wort „ab“." }] },
    { lines: [{ s: "A", t: "Hallo Mia, hier ist Jana. Du, unser Treffen im Café am Donnerstag — das klappt bei mir leider nicht, ich muss länger arbeiten. Wie wäre es mit Freitag um die gleiche Zeit? Wenn das nicht geht, ruf mich einfach zurück, dann finden wir einen anderen Tag. Bis bald!" }],
      ex: [{ t: "mc", q: "Was möchte Jana?", o: ["Das Treffen auf Freitag verschieben.", "Am Donnerstag länger bleiben.", "Das Café wechseln."], a: 0, h: "Sie schlägt einen anderen Tag vor." }] },
    { lines: [{ s: "A", t: "Sie haben die Ordination Dr. Gruber erreicht. Unsere Ordinationszeiten sind Montag, Mittwoch und Freitag von 8 bis 12 Uhr und Dienstag von 14 bis 18 Uhr. Am Donnerstag ist die Ordination geschlossen. In dringenden Fällen wählen Sie bitte die Nummer 141, den Ärztefunkdienst." }],
      ex: [{ t: "mc", q: "Wann kann man am Nachmittag in die Ordination kommen?", o: ["am Montag", "am Dienstag", "am Donnerstag"], a: 1, h: "Nur ein Tag hat Nachmittagszeiten." }] },
    { lines: [{ s: "A", t: "Guten Tag, hier ist das Bürgerservice der Stadt. Wir rufen wegen Ihres Antrags an. Es fehlt noch eine Kopie Ihres Meldezettels. Sie müssen nicht persönlich vorbeikommen — schicken Sie die Kopie einfach per E-Mail an die Adresse auf Ihrem Formular. Danke und einen schönen Tag." }],
      ex: [{ t: "mc", q: "Was soll die Person tun?", o: ["persönlich zum Bürgerservice kommen", "eine Kopie per E-Mail schicken", "ein neues Formular ausfüllen"], a: 1, h: "„Sie müssen nicht persönlich …“" }] }
  ]
},
{
  id: "h1b", kind: "Teil 1", title: "Durchsagen 2", sub: "4 Ansagen · a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Achtung am Bahnsteig 2! Der Regionalexpress nach St. Pölten fährt heute wegen Bauarbeiten nicht von Bahnsteig 2, sondern von Bahnsteig 5 ab. Die Abfahrt verschiebt sich um zehn Minuten auf 8 Uhr 25. Wir bitten um Entschuldigung." }],
      ex: [{ t: "mc", q: "Von wo fährt der Zug ab?", o: ["Bahnsteig 2", "Bahnsteig 5", "Bahnsteig 8"], a: 1, h: "„nicht von …, sondern von …“" }] },
    { lines: [{ s: "A", t: "Liebe Kundinnen und Kunden, unser Geschäft schließt in fünfzehn Minuten. Bitte gehen Sie mit Ihrem Einkauf zu den Kassen. Kassa eins und zwei sind schon geschlossen, Kassa vier ist für Sie geöffnet. Vielen Dank für Ihren Einkauf!" }],
      ex: [{ t: "mc", q: "Was sollen die Kunden tun?", o: ["zu Kassa vier gehen", "zu Kassa eins gehen", "morgen wiederkommen"], a: 0, h: "Welche Kassa ist offen?" }] },
    { lines: [{ s: "A", t: "Hallo, hier ist Thomas vom Fußballverein. Das Training für die Kinder findet morgen nicht auf dem Sportplatz statt, weil der Rasen zu nass ist. Wir treffen uns stattdessen um 17 Uhr in der Turnhalle der Volksschule. Bitte Hallenschuhe mitbringen!" }],
      ex: [{ t: "mc", q: "Was sollen die Kinder mitbringen?", o: ["Fußballschuhe", "Hallenschuhe", "eine Jause"], a: 1, h: "Am Ende der Nachricht." }] },
    { lines: [{ s: "A", t: "Sehr geehrte Fahrgäste, wegen eines Polizeieinsatzes ist die U-Bahn-Linie U3 zwischen Stephansplatz und Volkstheater unterbrochen. Bitte benützen Sie die Straßenbahnlinien 1 und 2 oder die Linie U2. Wir informieren Sie, sobald die Strecke wieder frei ist." }],
      ex: [{ t: "mc", q: "Was empfiehlt die Durchsage?", o: ["auf die U3 zu warten", "andere Linien zu benutzen", "ein Taxi zu nehmen"], a: 1, h: "„Bitte benützen Sie …“" }] }
  ]
},
{
  id: "h1c", kind: "Teil 1", title: "Nachrichten auf der Mailbox 3", sub: "4 Ansagen · a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Guten Morgen, hier spricht Frau Wimmer aus der Personalabteilung. Ihr Vorstellungsgespräch ist nicht am Mittwoch um neun, sondern schon am Dienstag um zehn Uhr. Bitte bringen Sie Ihre Zeugnisse im Original mit. Wenn der Termin nicht passt, melden Sie sich bitte bis heute Abend." }],
      ex: [{ t: "mc", q: "Wann ist das Vorstellungsgespräch?", o: ["Mittwoch, 9 Uhr", "Dienstag, 10 Uhr", "heute Abend"], a: 1, h: "„nicht …, sondern schon …“" }] },
    { lines: [{ s: "A", t: "Hallo Schatz, ich bin's. Ich komme heute etwas später nach Hause, so um halb acht. Kannst du bitte die Kinder vom Hort abholen? Die sind bis sechs dort. Und wir haben keine Milch mehr — wenn du am Supermarkt vorbeikommst, nimm bitte zwei Liter mit. Danke dir!" }],
      ex: [{ t: "mc", q: "Bis wann sind die Kinder im Hort?", o: ["bis 18 Uhr", "bis 19.30 Uhr", "bis 20 Uhr"], a: 0, h: "„bis sechs“ = ?" }] },
    { lines: [{ s: "A", t: "Hier ist die Bücherei Simmering. Das Buch, das Sie reserviert haben, liegt jetzt für Sie bereit. Sie können es bis Samstag in der Bücherei abholen. Danach geht das Buch an die nächste Person auf der Warteliste." }],
      ex: [{ t: "mc", q: "Was passiert, wenn die Person bis Samstag nicht kommt?", o: ["Sie muss eine Gebühr zahlen.", "Jemand anderer bekommt das Buch.", "Das Buch wird geschickt."], a: 1, h: "Warteliste …" }] },
    { lines: [{ s: "A", t: "Liebe Eltern, hier ist die Direktion der Volksschule. Wegen einer Lehrerkonferenz endet der Unterricht am Freitag schon um 11 Uhr 30. Für Kinder, die nicht früher abgeholt werden können, gibt es eine Betreuung bis 13 Uhr. Bitte melden Sie Ihr Kind dafür bis Mittwoch an." }],
      ex: [{ t: "mc", q: "Was müssen Eltern bis Mittwoch tun, wenn sie ihr Kind nicht früher abholen können?", o: ["Das Kind für die Betreuung anmelden.", "Zur Konferenz kommen.", "Das Kind um 13 Uhr bringen."], a: 0, h: "Letzter Satz." }] }
  ]
},
{
  id: "h2a", kind: "Teil 2", title: "Radio: kurze Meldungen 1", sub: "5 Meldungen · a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Und nun das Wetter: Heute ist es im Westen noch sonnig, im Osten ziehen am Nachmittag Wolken auf. Morgen regnet es in ganz Österreich, und die Temperaturen sinken auf 12 Grad. Erst am Wochenende wird es wieder freundlicher und wärmer." }],
      ex: [{ t: "mc", q: "Wie ist das Wetter morgen?", o: ["sonnig im Westen", "Regen überall", "warm und freundlich"], a: 1, h: "Morgen …" }] },
    { lines: [{ s: "A", t: "Verkehr: Auf der A23, der Südosttangente, gibt es wegen eines Unfalls Richtung Norden zwei Kilometer Stau. Die A1 Richtung Linz ist wieder frei. Auf der A4 zum Flughafen läuft der Verkehr normal." }],
      ex: [{ t: "mc", q: "Wo gibt es Stau?", o: ["auf der A1", "auf der A4", "auf der A23"], a: 2, h: "Wegen eines Unfalls …" }] },
    { lines: [{ s: "A", t: "Tipp für Familien: Am Sonntag ist der Eintritt in alle Bundesmuseen für Kinder und Jugendliche unter 19 Jahren wie immer frei. Neu ist: Diesen Sonntag gibt es außerdem kostenlose Führungen für Familien um 11 und um 14 Uhr." }],
      ex: [{ t: "mc", q: "Was ist diesen Sonntag neu?", o: ["freier Eintritt für Kinder", "kostenlose Familienführungen", "längere Öffnungszeiten"], a: 1, h: "„Neu ist …“" }] },
    { lines: [{ s: "A", t: "Sie hören Radio Donau. Gleich nach den Nachrichten um 18 Uhr sprechen wir in unserer Sendung „Gesund leben“ mit einer Ernährungsberaterin. Ihre Fragen können Sie uns schon jetzt per E-Mail schicken. Danach gibt es bis 20 Uhr Musik aus den Achtzigerjahren." }],
      ex: [{ t: "mc", q: "Worum geht es nach den Nachrichten?", o: ["um Musik", "um gesunde Ernährung", "um das Wetter"], a: 1, h: "Name der Sendung." }] },
    { lines: [{ s: "A", t: "Achtung, Autofahrer in Graz: Ab Montag wird die Annenstraße für drei Wochen gesperrt, weil die Straßenbahnschienen erneuert werden. Eine Umleitung ist ausgeschildert. Die Straßenbahnlinien 1 und 7 werden in dieser Zeit durch Busse ersetzt." }],
      ex: [{ t: "mc", q: "Was passiert ab Montag?", o: ["Neue Straßenbahnen fahren.", "Statt der Straßenbahn fahren Busse.", "Die Straße wird für immer gesperrt."], a: 1, h: "„durch Busse ersetzt“." }] }
  ]
},
{
  id: "h2b", kind: "Teil 2", title: "Radio: kurze Meldungen 2", sub: "5 Meldungen · a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Gute Nachricht für alle, die Bewegung lieben: Die Stadt öffnet am Samstag den neuen Motorikpark an der Donauinsel. Dort gibt es über dreißig Stationen für Kinder und Erwachsene. Die Benützung ist kostenlos und das ganze Jahr möglich." }],
      ex: [{ t: "mc", q: "Was kostet der Motorikpark?", o: ["nichts", "nur am Samstag etwas", "für Erwachsene etwas"], a: 0, h: "„kostenlos“." }] },
    { lines: [{ s: "A", t: "Hinweis der Wiener Linien: In der Nacht von Freitag auf Samstag fahren die U-Bahnen wie jedes Wochenende durchgehend. Zusätzlich gibt es diesen Samstag wegen des Stadtfests auch die ganze Nacht Straßenbahnen auf den Linien 2 und 49." }],
      ex: [{ t: "mc", q: "Was ist diesen Samstag besonders?", o: ["Die U-Bahn fährt die ganze Nacht.", "Einige Straßenbahnen fahren die ganze Nacht.", "Es gibt keine Nachtbusse."], a: 1, h: "„Zusätzlich …“" }] },
    { lines: [{ s: "A", t: "Wetterwarnung für Kärnten und die Steiermark: Heute Abend sind starke Gewitter mit Hagel möglich. Bitte bringen Sie Gartenmöbel in Sicherheit und parken Sie Ihr Auto, wenn möglich, in einer Garage." }],
      ex: [{ t: "mc", q: "Was soll man tun?", o: ["das Auto in eine Garage stellen", "in den Garten gehen", "nach Kärnten fahren"], a: 0, h: "Hagel kann Autos beschädigen." }] },
    { lines: [{ s: "A", t: "Unser Gewinnspiel: Wer heute bis 17 Uhr bei uns anruft und die Frage richtig beantwortet, gewinnt zwei Karten für das Konzert am Samstag in der Stadthalle. Die Telefonnummer ist 0800 / 22 33 44." }],
      ex: [{ t: "mc", q: "Was kann man gewinnen?", o: ["einen Anruf", "Konzertkarten", "eine Reise"], a: 1, h: "zwei Karten für …" }] },
    { lines: [{ s: "A", t: "Kinotipp: Im Filmcasino läuft ab Donnerstag die Komödie „Urlaub mit Oma“. Wer es spannender mag, sollte sich den Krimi „Die letzte Fähre“ im Votivkino ansehen. Und für die Kleinen gibt es im Schikaneder einen Zeichentrickfilm über einen mutigen Igel." }],
      ex: [{ t: "mc", q: "Sie möchten einen Film für Kinder sehen. Wohin gehen Sie?", o: ["ins Filmcasino", "ins Votivkino", "ins Schikaneder"], a: 2, h: "„für die Kleinen“." }] }
  ]
},
{
  id: "h3a", kind: "Teil 3", title: "Gespräche im Alltag 1", sub: "4 Gespräche · richtig/falsch + a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Guten Tag, ich möchte dieses Kleid umtauschen. Es ist leider zu klein." }, { s: "B", t: "Haben Sie den Kassenzettel dabei?" }, { s: "A", t: "Ja, hier, bitte. Ich habe es vor einer Woche gekauft." }, { s: "B", t: "Gut. Wir haben das Kleid noch in Größe 40, aber nur in Blau, nicht in Rot." }, { s: "A", t: "Hm, Blau gefällt mir eigentlich auch. Dann nehme ich das blaue." }],
      ex: [{ t: "tf", q: "Die Frau möchte ihr Geld zurück.", a: false, h: "Sie möchte das Kleid …" }, { t: "mc", q: "Die Frau nimmt …", o: ["ein rotes Kleid in 40", "ein blaues Kleid in 40", "kein Kleid"], a: 1, h: "Ende des Gesprächs." }] },
    { lines: [{ s: "A", t: "Entschuldigung, wohnen Sie auch hier im Haus?" }, { s: "B", t: "Ja, im zweiten Stock. Kann ich Ihnen helfen?" }, { s: "A", t: "Ich bin neu und weiß nicht, wo man das Altpapier hinbringt." }, { s: "B", t: "Die Container für Papier und Plastik sind im Hof, links neben den Fahrrädern. Glas müssen Sie aber zur Sammelstelle an der Ecke bringen." }, { s: "A", t: "Ah, danke, das ist sehr nett!" }],
      ex: [{ t: "tf", q: "Die Frau ist neu im Haus.", a: true, h: "„Ich bin neu …“" }, { t: "mc", q: "Wohin muss man Glas bringen?", o: ["in den Hof", "neben die Fahrräder", "zur Sammelstelle an der Ecke"], a: 2, h: "„Glas müssen Sie aber …“" }] },
    { lines: [{ s: "A", t: "Na, wie war dein erster Tag in der neuen Arbeit?" }, { s: "B", t: "Ganz gut, die Kollegen sind nett. Aber ich muss schon um sechs anfangen." }, { s: "A", t: "Um sechs? Das ist ja sehr früh!" }, { s: "B", t: "Ja, aber dafür bin ich um zwei Uhr fertig und kann die Kinder von der Schule abholen. Das ist mir wichtig." }],
      ex: [{ t: "tf", q: "Die Frau findet ihre Kollegen unfreundlich.", a: false, h: "Was sagt sie über die Kollegen?" }, { t: "mc", q: "Warum ist die frühe Arbeitszeit für sie gut?", o: ["Sie verdient mehr.", "Sie kann die Kinder abholen.", "Sie schläft gern wenig."], a: 1, h: "„dafür …“" }] },
    { lines: [{ s: "A", t: "Grüß Gott, ich hätte gern einen Termin bei Frau Doktor Huber." }, { s: "B", t: "Worum geht es denn?" }, { s: "A", t: "Ich brauche nur ein neues Rezept für meine Blutdrucktabletten." }, { s: "B", t: "Dafür brauchen Sie keinen Termin. Ich lege das Rezept auf Ihre e-card, und Sie holen die Tabletten direkt in der Apotheke ab." }, { s: "A", t: "Ach so, wie praktisch. Danke!" }],
      ex: [{ t: "tf", q: "Der Mann braucht ein Rezept.", a: true, h: "Was braucht er?" }, { t: "mc", q: "Was muss der Mann jetzt tun?", o: ["einen Termin ausmachen", "in die Apotheke gehen", "zur Ärztin kommen"], a: 1, h: "Ende des Gesprächs." }] }
  ]
},
{
  id: "h3b", kind: "Teil 3", title: "Gespräche im Alltag 2", sub: "4 Gespräche · richtig/falsch + a/b/c",
  clips: [
    { lines: [{ s: "A", t: "Hallo Karin! Kommst du am Samstag zu meiner Geburtstagsfeier?" }, { s: "B", t: "Sehr gern! Soll ich etwas mitbringen?" }, { s: "A", t: "Vielleicht einen Salat? Kuchen habe ich schon genug, meine Mutter backt zwei." }, { s: "B", t: "Kein Problem, ich mache meinen Nudelsalat. Um wie viel Uhr?" }, { s: "A", t: "Ab sieben. Aber komm ruhig früher, wenn du mir beim Vorbereiten helfen willst." }],
      ex: [{ t: "tf", q: "Karin soll einen Kuchen mitbringen.", a: false, h: "Was hat die Gastgeberin schon genug?" }, { t: "mc", q: "Die Feier beginnt …", o: ["um fünf", "um sieben", "am Sonntag"], a: 1, h: "„Ab …“" }] },
    { lines: [{ s: "A", t: "Entschuldigen Sie, ist dieser Platz noch frei?" }, { s: "B", t: "Leider nein, meine Frau kommt gleich zurück. Aber dort vorne beim Fenster ist noch etwas frei." }, { s: "A", t: "Danke. Wissen Sie, wie lange der Zug bis Innsbruck braucht?" }, { s: "B", t: "Ungefähr viereinhalb Stunden. Wir haben heute aber zwanzig Minuten Verspätung." }],
      ex: [{ t: "tf", q: "Der Platz neben dem Mann ist frei.", a: false, h: "Wer kommt gleich zurück?" }, { t: "mc", q: "Der Zug …", o: ["ist pünktlich", "ist verspätet", "fährt nicht nach Innsbruck"], a: 1, h: "Ende des Gesprächs." }] },
    { lines: [{ s: "A", t: "Guten Tag, ich rufe wegen der Anzeige für die Wohnung in der Gartengasse an. Ist sie noch frei?" }, { s: "B", t: "Ja, noch ist sie frei. Möchten Sie sie anschauen?" }, { s: "A", t: "Gern. Darf ich fragen, ob Haustiere erlaubt sind? Wir haben eine kleine Katze." }, { s: "B", t: "Katzen sind kein Problem, nur Hunde möchte der Besitzer nicht. Können Sie morgen um fünf kommen?" }, { s: "A", t: "Ja, das passt sehr gut." }],
      ex: [{ t: "tf", q: "Die Frau darf mit ihrer Katze in die Wohnung ziehen.", a: true, h: "Was sagt der Mann über Katzen?" }, { t: "mc", q: "Was vereinbaren die beiden?", o: ["einen Besichtigungstermin", "einen Mietvertrag", "einen Anruf am Abend"], a: 0, h: "Sie möchte die Wohnung anschauen …" }] },
    { lines: [{ s: "A", t: "Du siehst müde aus. Alles in Ordnung?" }, { s: "B", t: "Ich schlafe seit Wochen schlecht. Mein Nachbar spielt jede Nacht laute Musik." }, { s: "A", t: "Hast du schon mit ihm gesprochen?" }, { s: "B", t: "Noch nicht. Ich bin ein bisschen schüchtern." }, { s: "A", t: "Du solltest zuerst freundlich mit ihm reden. Wenn das nicht hilft, kannst du immer noch der Hausverwaltung schreiben." }],
      ex: [{ t: "tf", q: "Der Mann hat sich schon bei der Hausverwaltung beschwert.", a: false, h: "„Noch nicht …“" }, { t: "mc", q: "Was rät die Frau zuerst?", o: ["mit dem Nachbarn reden", "die Polizei rufen", "umziehen"], a: 0, h: "„Du solltest zuerst …“" }] }
  ]
},
{
  id: "h4a", kind: "Teil 4", title: "Meinungen: Handy für Kinder", sub: "3 Aussagen · Sätze a–f zuordnen",
  intro: "Thema im Radio: Ab welchem Alter sollen Kinder ein eigenes Handy haben?",
  options: ["Kinder brauchen ein Handy, damit die Eltern sie erreichen können.", "Ein Handy ist schlecht für die Augen.", "Die Eltern sollten feste Regeln für das Handy machen.", "Kinder sollten erst mit 14 Jahren ein Handy bekommen.", "Ein Handy ist ein teures Geschenk.", "In der Schule sollten Handys verboten sein."],
  clips: [
    { lines: [{ s: "A", t: "Ich bin Krankenpfleger und arbeite oft Nachtdienst. Meine Tochter fährt allein mit der U-Bahn zur Schule. Für mich ist es beruhigend, dass ich sie jederzeit anrufen kann — und sie mich. Deshalb hat sie schon mit neun ein einfaches Handy bekommen." }],
      ex: [{ t: "mc", q: "Aussage 1", o: ["a", "b", "c", "d", "e", "f"], a: 0, inline: true, h: "Warum hat seine Tochter ein Handy?" }] },
    { lines: [{ s: "B", t: "Ein Handy verbieten bringt meiner Meinung nach nichts. Aber bei uns zu Hause gibt es klare Abmachungen: Beim Essen liegt das Handy in der Küche, und ab acht Uhr am Abend wird es ausgeschaltet. So klappt das bei uns ganz gut." }],
      ex: [{ t: "mc", q: "Aussage 2", o: ["a", "b", "c", "d", "e", "f"], a: 2, inline: true, h: "„klare Abmachungen“ = ?" }] },
    { lines: [{ s: "A", t: "Als Lehrer sehe ich jeden Tag, wie die Kinder in der Pause nur auf ihre Bildschirme schauen, statt miteinander zu spielen. Ich finde, während der Schulzeit sollten die Geräte im Spind bleiben — das ganze Gebäude sollte handyfrei sein." }],
      ex: [{ t: "mc", q: "Aussage 3", o: ["a", "b", "c", "d", "e", "f"], a: 5, inline: true, h: "Wo sollen Handys nicht sein?" }] }
  ]
},
{
  id: "h4b", kind: "Teil 4", title: "Meinungen: Einkaufen im Internet", sub: "3 Aussagen · Sätze a–f zuordnen",
  intro: "Thema im Radio: Kaufen Sie lieber online oder im Geschäft?",
  options: ["Im Geschäft bekommt man eine bessere Beratung.", "Online-Shopping ist schlecht für die Umwelt.", "Online kann man Preise leicht vergleichen.", "Pakete werden oft nicht richtig zugestellt.", "Man kauft online mehr, als man braucht.", "Kleine Geschäfte im Ort sollte man unterstützen."],
  clips: [
    { lines: [{ s: "B", t: "Ich wohne in einem kleinen Ort, und unser Schuhgeschäft musste letztes Jahr zusperren. Seitdem kaufe ich bewusst beim Bäcker, in der Buchhandlung und im Gemüseladen bei uns. Wenn wir das nicht tun, gibt es bald gar nichts mehr." }],
      ex: [{ t: "mc", q: "Aussage 1", o: ["a", "b", "c", "d", "e", "f"], a: 5, inline: true, h: "Was will sie retten?" }] },
    { lines: [{ s: "A", t: "Für mich ist das Internet ideal. Bevor ich etwas kaufe, schaue ich auf drei, vier Seiten nach, wo es am günstigsten ist. Letztens habe ich so beim Staubsauger fast hundert Euro gespart." }],
      ex: [{ t: "mc", q: "Aussage 2", o: ["a", "b", "c", "d", "e", "f"], a: 2, inline: true, h: "Was macht er auf drei, vier Seiten?" }] },
    { lines: [{ s: "B", t: "Ehrlich gesagt bestelle ich zu viel. Es ist so einfach: ein Klick, und schon ist es im Warenkorb. Am Monatsende sehe ich dann die Rechnung und denke mir: Das meiste hätte ich nicht gebraucht." }],
      ex: [{ t: "mc", q: "Aussage 3", o: ["a", "b", "c", "d", "e", "f"], a: 4, inline: true, h: "„Das meiste hätte ich nicht gebraucht.“" }] }
  ]
}
];
