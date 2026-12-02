/* Schreiben: exam-style letter tasks with a model letter.
   In the model: [[word]] = gap from level 1, {{word}} = extra gap from level 2.
   Level 3 shows only sentence beginnings, level 4 is free writing with a checklist. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.writingPhrases = {
  "Anrede": ["Sehr geehrte Damen und Herren,", "Sehr geehrte Frau Müller,", "Sehr geehrter Herr Novak,", "Liebe Anna, (halbformell: Kollegin, Nachbarin)"],
  "Einleitung": ["ich schreibe Ihnen, weil …", "ich habe Ihre Anzeige gelesen und …", "leider muss ich Ihnen mitteilen, dass …", "ich möchte mich über … beschweren."],
  "Bitte / Wunsch": ["Könnten Sie bitte …?", "Ich möchte Sie bitten, …", "Ich hätte gern …", "Bitte teilen Sie mir mit, ob / wann …"],
  "Schluss": ["Vielen Dank im Voraus!", "Ich freue mich auf Ihre Antwort.", "Für Rückfragen erreichen Sie mich unter …", "Mit freundlichen Grüßen / Liebe Grüße"]
};
APP.DATA.writingChecklist = ["Anrede (Sehr geehrte … / Liebe …)", "Ein Satz: Warum schreibe ich?", "Jeder Leitpunkt hat 1–2 Sätze", "Mindestens 2 Verbinder (weil, deshalb, außerdem, aber, dass)", "Eine höfliche Bitte (Könnten Sie …?)", "Schluss + Gruß + Name", "Verb auf Position 2 / am Ende nach weil, dass geprüft"];
APP.DATA.writing = [
{
  id: "w1", title: "Beschwerde: Lärm im Haus", sub: "an die Hausverwaltung · formell",
  task: "Ihr Nachbar macht seit Wochen spät in der Nacht laute Musik. Sie schreiben an die Hausverwaltung.",
  points: ["Wer Sie sind (Name, Wohnung)", "Was das Problem ist", "Was Sie schon versucht haben", "Was Sie von der Hausverwaltung erwarten"],
  model: "Sehr geehrte Damen und Herren,\n\nmein Name ist Elif Kaya und ich [[wohne/lebe]] in der Wohnung 12 im dritten Stock. Ich schreibe Ihnen, [[weil/da]] es seit drei Wochen ein Problem {{mit}} meinem Nachbarn in Wohnung 14 gibt.\nFast jede Nacht hört er bis zwei Uhr laute Musik. Ich muss um sechs Uhr [[aufstehen]] und kann {{deshalb/darum/deswegen/daher/also}} nicht schlafen.\nIch habe schon zweimal freundlich mit ihm [[gesprochen/geredet]], {{aber}} leider hat sich nichts geändert.\n[[Könnten/Können/Würden]] Sie bitte mit ihm sprechen {{oder}} ihm einen Brief schreiben? Ich möchte, [[dass]] die Nachtruhe ab 22 Uhr {{eingehalten}} wird.\n\nVielen Dank im Voraus!\nMit [[freundlichen]] Grüßen\nElif Kaya"
},
{
  id: "w2", title: "Arzttermin absagen", sub: "an eine Ordination · formell",
  task: "Sie haben morgen einen Termin bei der Zahnärztin, können aber nicht kommen. Sie schreiben eine E-Mail an die Ordination.",
  points: ["Welcher Termin", "Warum Sie nicht kommen können", "Neuer Termin: wann passt es Ihnen?", "Entschuldigung"],
  model: "Sehr geehrte Damen und Herren,\n\nich [[habe]] morgen, am Donnerstag um 10 Uhr, einen Termin bei Frau Dr. Berger. Leider [[kann]] ich nicht kommen, {{weil/da}} mein Sohn krank ist und ich bei ihm bleiben [[muss]].\nKönnten Sie mir bitte einen [[neuen]] Termin geben? Nächste Woche passt es mir am besten am Montag {{oder}} am Mittwoch, [[am]] liebsten am Vormittag.\nEs tut mir sehr leid, {{dass}} ich so kurzfristig [[absage]].\n\nMit freundlichen Grüßen\nSara Demir"
},
{
  id: "w3", title: "Anfrage: Deutschkurs", sub: "an eine Sprachschule · formell",
  task: "Sie haben eine Anzeige für einen Deutschkurs B1 gelesen. Sie schreiben an die Sprachschule.",
  points: ["Warum Sie schreiben", "Wann Sie Zeit haben", "Preis und Dauer", "Prüfung am Ende?"],
  model: "Sehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige im Internet [[gelesen/gesehen/gefunden]] und interessiere mich {{für}} den Deutschkurs B1. Ich möchte im Frühling die Integrationsprüfung machen.\nIch arbeite [[tagsüber/untertags/vormittags/Vollzeit/viel]], {{deshalb/darum/deswegen/daher/also}} kann ich nur am Abend oder am Samstag lernen. Gibt es auch Kurse [[am]] Abend?\nAußerdem möchte ich [[wissen/fragen]], wie viel der Kurs kostet und wie lange er {{dauert}}. Kann man am Ende des Kurses auch die Prüfung bei Ihnen [[machen/ablegen/schreiben]]?\n\nIch freue mich [[auf]] Ihre Antwort.\nMit freundlichen Grüßen\nNadia Rahimi"
},
{
  id: "w4", title: "Reklamation: falsche Lieferung", sub: "an einen Online-Shop · formell",
  task: "Sie haben online eine Jacke bestellt, aber eine falsche Größe und Farbe bekommen. Sie schreiben an den Kundenservice.",
  points: ["Was Sie bestellt haben (Bestellnummer)", "Was Sie bekommen haben", "Was Sie jetzt möchten", "Bitte um schnelle Antwort"],
  model: "Sehr geehrte Damen und Herren,\n\nam 3. März habe ich bei Ihnen eine Winterjacke in Größe M und in Blau [[bestellt/gekauft]] (Bestellnummer 48213). Gestern ist das Paket {{angekommen/gekommen}}, aber leider ist die Jacke [[rot]] und in Größe XL.\nIch möchte die Jacke gern [[umtauschen/tauschen]]. Bitte schicken Sie mir die richtige Jacke {{und}} sagen Sie mir, [[wie/wohin]] ich die falsche Jacke zurückschicken kann. Muss ich für den Versand etwas [[bezahlen/zahlen]]?\nIch [[brauche]] die Jacke dringend, {{weil/da}} es sehr kalt ist. Ich würde mich über eine schnelle Antwort {{freuen}}.\n\nMit freundlichen Grüßen\nAnna Kovač"
},
{
  id: "w5", title: "Entschuldigung für die Schule", sub: "an die Lehrerin · formell",
  task: "Ihre Tochter war zwei Tage krank und nicht in der Schule. Sie schreiben an die Klassenlehrerin.",
  points: ["Warum Ihre Tochter gefehlt hat", "Wie lange", "Hausübungen / Schulstoff", "Wann sie wiederkommt"],
  model: "Sehr geehrte Frau Hofer,\n\nmeine Tochter Lina [[war]] am Montag und Dienstag nicht in der Schule, weil sie {{Fieber/Grippe/Husten/Schnupfen/Halsschmerzen/Bauchschmerzen}} hatte. Wir waren beim Kinderarzt und sie [[musste]] im Bett bleiben.\nJetzt [[geht]] es ihr schon viel besser und sie kommt am Mittwoch {{wieder}} in die Schule.\nKönnten Sie mir bitte [[sagen/schreiben/mitteilen]], welche Hausübungen sie machen soll? Sie möchte den Stoff gern [[nachholen/lernen]].\nVielen Dank {{für}} Ihr Verständnis.\n\nMit freundlichen Grüßen\nMaryam Haddad"
},
{
  id: "w6", title: "Einladung absagen", sub: "an eine Kollegin · halbformell",
  task: "Ihre Kollegin hat Sie zu ihrer Geburtstagsfeier am Samstag eingeladen. Sie können nicht kommen.",
  points: ["Dank für die Einladung", "Warum Sie nicht kommen können", "Vorschlag für ein anderes Treffen", "Glückwünsche"],
  model: "Liebe Petra,\n\nvielen Dank [[für]] deine Einladung! Ich habe mich sehr {{darüber}} gefreut.\nLeider [[kann]] ich am Samstag nicht kommen, weil meine Eltern {{uns}} an diesem Wochenende besuchen. Sie [[kommen]] aus dem Ausland und wir haben sie lange nicht gesehen.\nWollen wir nächste Woche zusammen [[essen/spazieren/einkaufen/tanzen/schwimmen]] gehen? Ich lade dich {{ein}}! Am Dienstag oder Donnerstag nach der Arbeit [[hätte/habe]] ich Zeit.\nIch wünsche dir schon jetzt alles Gute zum Geburtstag {{und}} eine schöne Feier!\n\nLiebe [[Grüße]]\nDeine Selin"
},
{
  id: "w7", title: "Anfrage: Wohnungsanzeige", sub: "an einen Vermieter · formell",
  task: "Sie haben eine Anzeige für eine 3-Zimmer-Wohnung gelesen. Sie schreiben an den Vermieter.",
  points: ["Wer Sie sind (Familie, Beruf)", "Fragen zur Wohnung (Kosten, Haustiere …)", "Besichtigungstermin", "Kontakt"],
  model: "Sehr geehrter Herr Wagner,\n\nich habe Ihre Anzeige für die 3-Zimmer-Wohnung in der Lindengasse gelesen und [[interessiere]] mich sehr dafür. Ich bin verheiratet und wir {{haben}} eine kleine Tochter. Mein Mann und ich [[arbeiten]] beide Vollzeit.\nIch hätte noch einige Fragen: Sind die Betriebskosten in der Miete schon [[enthalten/inklusive/dabei]]? Und dürfen wir eine Katze {{haben/halten}}?\nWir würden die Wohnung gern [[besichtigen/ansehen/anschauen/sehen]]. Am besten passt es {{uns}} am Abend oder am Wochenende.\nSie erreichen mich [[unter]] der Nummer 0660 / 123 45 67.\n\nMit freundlichen Grüßen\nLeyla Aydın"
},
{
  id: "w8", title: "Schadensmeldung an die Versicherung", sub: "an eine Versicherung · formell",
  task: "Ihr Fahrrad wurde vor Ihrem Haus gestohlen. Sie schreiben an Ihre Versicherung.",
  points: ["Name und Anschrift / Versicherungsnummer", "Was passiert ist (wann, wo)", "Welcher Schaden", "Was Sie wollen"],
  model: "Sehr geehrte Damen und Herren,\n\nmein Name ist Daria Popescu, ich wohne in der Brunnengasse 8, 1160 Wien. Meine Versicherungsnummer ist 552-0981.\nGestern [[wurde]] mein Fahrrad vor meinem Haus gestohlen. Ich hatte es um 18 Uhr {{abgesperrt/abgeschlossen/zugesperrt}}, aber am nächsten Morgen war es [[nicht]] mehr da.\nDas Fahrrad war zwei Jahre alt und hat 650 Euro [[gekostet]]. Ich habe den Diebstahl schon bei der Polizei {{gemeldet/angezeigt}}.\nIch [[möchte/würde/will]] Sie bitten, den Schaden zu bezahlen. Die Rechnung und die Anzeige der Polizei schicke ich Ihnen [[im/als]] Anhang.\n\nMit freundlichen Grüßen\nDaria Popescu"
},
{
  id: "w9", title: "Reparatur: Waschmaschine kaputt", sub: "an den Vermieter · formell",
  task: "Die Waschmaschine in Ihrer Mietwohnung gehört dem Vermieter. Seit einer Woche ist sie kaputt. Sie schreiben an den Vermieter.",
  points: ["Was kaputt ist und seit wann", "Welche Probleme das für Sie macht", "Bitte um Reparatur", "Wann Sie zu Hause sind"],
  model: "Sehr geehrter Herr Fuchs,\n\nich [[wohne/lebe]] in Ihrer Wohnung in der Märzstraße 14, Tür 6. Leider ist die Waschmaschine seit einer Woche [[kaputt/defekt]]. Sie {{startet/läuft/funktioniert/geht}} zwar, aber das Wasser läuft nicht ab.\nDas ist für uns ein großes Problem, [[weil/da]] wir zwei kleine Kinder haben und jeden Tag waschen {{müssen}}. Im Moment gehe ich in einen Waschsalon, [[aber]] das ist teuer und dauert lange.\n[[Könnten/Können/Würden]] Sie bitte so bald wie möglich einen Techniker schicken? Ich bin am Montag und am Mittwoch {{den}} ganzen Tag zu Hause, an den anderen Tagen [[ab/nach]] 17 Uhr.\n\nVielen Dank für Ihre Hilfe!\nMit freundlichen [[Grüßen]]\nHelin Arslan"
},
{
  id: "w10", title: "Kündigung: Fitnessstudio", sub: "an ein Fitnessstudio · formell",
  task: "Sie möchten Ihren Vertrag im Fitnessstudio kündigen. Sie schreiben an das Studio.",
  points: ["Ihre Daten (Name, Mitgliedsnummer)", "Kündigung zum nächsten möglichen Termin", "Grund", "Bitte um Bestätigung"],
  model: "Sehr geehrte Damen und Herren,\n\nhiermit [[kündige]] ich meinen Vertrag mit der Mitgliedsnummer 20417 zum nächsten möglichen {{Termin/Zeitpunkt}}.\nIch bin seit zwei Jahren Mitglied und war immer sehr [[zufrieden]]. Leider habe ich jetzt eine neue Arbeit mit langen Arbeitszeiten, {{deshalb/darum/deswegen/daher/also}} [[habe]] ich keine Zeit mehr für das Training.\nBitte buchen Sie ab dem Kündigungstermin kein Geld mehr von meinem Konto [[ab]].\nIch [[bitte]] Sie, mir die Kündigung schriftlich zu {{bestätigen}} und mir das genaue Enddatum [[mitzuteilen]].\n\nMit freundlichen Grüßen\nRoya Karimi"
},
{
  id: "w11", title: "Termin beim Amt verschieben", sub: "an eine Behörde · formell",
  task: "Sie haben einen Termin beim Magistrat, um einen Antrag abzugeben. An diesem Tag sind Sie krank. Sie schreiben eine E-Mail.",
  points: ["Welcher Termin (Datum, Uhrzeit, Grund)", "Warum Sie nicht kommen können", "Bitte um neuen Termin", "Frage zu den Unterlagen"],
  model: "Sehr geehrte Damen und Herren,\n\nich habe am Dienstag, dem 12. Mai, um 9.30 Uhr einen Termin bei [[Ihnen/dem Magistrat]], um meinen Antrag auf Familienbeihilfe {{abzugeben}}.\nLeider [[bin]] ich krank und habe eine Krankmeldung von meiner Ärztin. Ich kann den Termin {{deshalb/darum/deswegen/daher/also}} nicht [[wahrnehmen/einhalten]].\nKönnten Sie mir bitte einen neuen Termin [[geben/vereinbaren/anbieten]]? Am besten passt es mir in der übernächsten Woche, {{am}} liebsten am Vormittag.\nAußerdem möchte ich fragen, [[ob]] ich die Geburtsurkunde meines Kindes im Original mitbringen {{muss/soll}} oder ob eine Kopie [[reicht]].\n\nMit freundlichen Grüßen\nZeynep Öztürk"
},
{
  id: "w12", title: "Beschwerde: Hotel", sub: "an ein Hotel · formell",
  task: "Sie waren drei Nächte in einem Hotel. Vieles war nicht so wie im Internet beschrieben. Sie schreiben an das Hotel.",
  points: ["Wann Sie dort waren", "Was nicht in Ordnung war (2 Punkte)", "Was Sie schon an der Rezeption gesagt haben", "Was Sie jetzt erwarten"],
  model: "Sehr geehrte Damen und Herren,\n\nvom 3. bis 6. August [[war]] ich mit meinem Mann in Ihrem Hotel. Leider war unser Aufenthalt nicht so schön, wie wir {{gehofft/gedacht/erwartet}} hatten.\nIm Internet [[stand/hieß]], dass alle Zimmer einen Balkon und eine Klimaanlage haben. Unser Zimmer hatte {{keinen}} Balkon, und die Klimaanlage hat nicht [[funktioniert]]. Außerdem war es in der Nacht sehr laut, [[weil/da]] das Zimmer direkt über der Bar lag.\nWir haben uns schon am ersten Abend an der Rezeption [[beschwert]], aber man {{konnte/wollte}} uns kein anderes Zimmer geben.\nWir [[erwarten/hoffen/möchten/wünschen]] deshalb, dass Sie uns einen Teil des Preises {{zurückzahlen/zurückgeben/erstatten}}.\n\nMit freundlichen Grüßen\nIlham Bakr"
},
{
  id: "w13", title: "Bewerbung: Teilzeitstelle", sub: "an ein Geschäft · formell",
  task: "Eine Bäckerei sucht eine Verkäuferin in Teilzeit. Sie schreiben eine kurze Bewerbung.",
  points: ["Wo Sie die Anzeige gesehen haben", "Ihre Erfahrung", "Wann Sie arbeiten können", "Bitte um ein Gespräch"],
  model: "Sehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige im Schaufenster [[gesehen/gelesen]] und bewerbe mich {{um}} die Stelle als Verkäuferin in Teilzeit.\nIch habe schon zwei Jahre in einem Supermarkt an der Kassa [[gearbeitet]]. Dort habe ich gelernt, freundlich und {{schnell/höflich/geduldig/hilfsbereit}} mit Kunden [[umzugehen]]. Ich arbeite gern im Team und bin sehr zuverlässig.\nIch kann am Vormittag von Montag bis Freitag arbeiten, [[weil/da]] meine Kinder dann in der Schule {{sind}}. Am Samstag hätte ich auch [[Zeit]].\nÜber eine Einladung zu einem persönlichen Gespräch würde ich mich sehr [[freuen]].\n\nMit freundlichen Grüßen\nMalak Saleh"
},
{
  id: "w14", title: "Anmeldung: Schwimmkurs für das Kind", sub: "an ein Hallenbad · formell",
  task: "Sie möchten Ihren Sohn (7) für einen Schwimmkurs anmelden. Sie schreiben an das Hallenbad.",
  points: ["Wen Sie anmelden möchten", "Was Ihr Sohn schon kann", "Fragen: Zeit, Preis", "Was man mitbringen muss"],
  model: "Sehr geehrte Damen und Herren,\n\nich möchte meinen Sohn Can (7 Jahre) für [[den/einen]] Schwimmkurs für Anfänger anmelden, {{den}} Sie auf Ihrer Homepage anbieten.\nCan war schon oft mit uns im Schwimmbad, aber er [[kann]] noch nicht allein schwimmen. Er hat keine Angst vor dem Wasser und [[freut]] sich {{sehr/schon}} auf den Kurs.\nKönnten Sie mir bitte sagen, [[wann/wo]] der Kurs stattfindet und wie viel er {{kostet}}? Gibt es auch einen Kurs am Samstag?\nAußerdem möchte ich wissen, was mein Sohn [[mitbringen]] muss.\n\nVielen Dank im Voraus!\nMit freundlichen [[Grüßen]]\nSevgi Yılmaz"
},
{
  id: "w15", title: "Danke an die Nachbarin", sub: "an eine Nachbarin · halbformell",
  task: "Ihre Nachbarin hat Ihnen geholfen, als Sie krank waren. Sie schreiben ihr eine Karte.",
  points: ["Dank", "Wie es Ihnen jetzt geht", "Was die Nachbarin für Sie gemacht hat", "Einladung zum Kaffee"],
  model: "Liebe Frau Weber,\n\nich möchte mich ganz herzlich [[bei]] Ihnen bedanken! Letzte Woche war ich sehr krank, und Sie haben mir so {{viel/sehr}} geholfen.\nSie [[sind]] für mich einkaufen gegangen, haben mir Suppe gebracht und sogar meine Medikamente aus der Apotheke [[geholt]]. Das war wirklich sehr {{lieb/nett/freundlich}} von Ihnen.\nJetzt [[geht]] es mir zum Glück wieder gut, und ich kann wieder arbeiten.\nAls kleines Dankeschön [[möchte/würde]] ich Sie gern zu Kaffee und Kuchen einladen. {{Hätten/Haben}} Sie am Sonntagnachmittag Zeit?\n\nLiebe [[Grüße]]\nIhre Aylin"
},
{
  id: "w16", title: "Einladung: Feier im Büro", sub: "an die Kolleginnen und Kollegen · halbformell",
  task: "Sie haben Ihr Doktorat abgeschlossen und möchten Ihre Kolleginnen und Kollegen zu einer kleinen Feier einladen.",
  points: ["Warum Sie feiern", "Wann und wo", "Essen und Getränke", "Bitte um Antwort"],
  model: "Liebe Kolleginnen und Kollegen,\n\nich habe eine schöne Nachricht: Letzte Woche habe ich meine Prüfung [[bestanden]] und mein Studium endlich {{abgeschlossen/beendet}}!\nDas möchte ich gern mit euch [[feiern]]. Die Feier [[ist/beginnt/startet]] am Freitag, dem 20. Juni, ab 16 Uhr im großen Besprechungsraum im zweiten {{Stock/Stockwerk}}.\nIch bringe Kuchen und Getränke mit. Wenn jemand Lust hat, etwas [[mitzubringen]], freue ich mich natürlich {{auch}}!\nBitte sagt mir bis Mittwoch Bescheid, [[ob]] ihr kommt, damit ich genug Essen {{einkaufen/kaufen/bestellen/vorbereiten}} kann.\n\nIch freue mich [[auf]] euch!\nLiebe Grüße\nShirin"
},
{
  id: "w17", title: "Bitte um Hilfe beim Umzug", sub: "an einen Freund · halbformell",
  task: "Sie ziehen bald um und brauchen Hilfe. Sie schreiben einem Freund.",
  points: ["Wann und wohin Sie umziehen", "Wobei Sie Hilfe brauchen", "Was Sie anbieten (Essen …)", "Bitte um Antwort"],
  model: "Lieber Markus,\n\nwie geht es dir? Ich habe tolle Neuigkeiten: Wir haben endlich eine größere Wohnung [[gefunden]]! Am Samstag, dem 14. Oktober, {{ziehen}} wir in den 21. Bezirk.\nIch wollte dich fragen, [[ob]] du uns beim Umzug helfen kannst. Wir haben einen Transporter gemietet, aber wir brauchen noch jemanden, der die schweren Möbel [[trägt]]. Vor {{allem}} das Sofa und der Kasten sind sehr schwer.\nWir [[fangen]] um 9 Uhr an. Natürlich gibt es für alle Helfer Frühstück und am Abend {{kochen/essen/grillen/feiern}} wir zusammen.\nKannst du mir bis Mittwoch [[Bescheid]] geben?\n\nLiebe Grüße\nDeine Nur"
},
{
  id: "w18", title: "Verspätung erklären", sub: "an eine Kursleiterin · halbformell",
  task: "Sie kommen morgen später in den Deutschkurs. Sie schreiben Ihrer Kursleiterin eine kurze Nachricht.",
  points: ["Dass Sie später kommen", "Warum", "Wann Sie da sind", "Bitte um die Hausübung / Unterlagen"],
  model: "Liebe Frau Brandl,\n\nich [[muss/möchte]] Ihnen leider mitteilen, dass ich morgen später in den Kurs komme.\nIch habe am Vormittag einen wichtigen Termin beim Zahnarzt, {{den}} ich nicht verschieben [[kann]]. Ich hoffe, dass ich um 10.30 Uhr [[da/dort]] bin.\nKönnten Sie mir bitte sagen, {{welche}} Seiten wir in der ersten Stunde machen? Dann [[kann]] ich sie zu Hause nachholen.\nEs tut mir sehr leid, [[dass]] ich zu spät komme.\n\nViele Grüße\nPari"
},
{
  id: "w19", title: "Entschuldigung: Elterngespräch verpasst", sub: "an einen Lehrer · formell",
  task: "Sie hatten ein Gespräch mit dem Lehrer Ihrer Tochter, aber Sie haben es vergessen. Sie schreiben dem Lehrer.",
  points: ["Entschuldigung", "Warum Sie nicht gekommen sind", "Vorschlag für einen neuen Termin", "Frage zur Schule"],
  model: "Sehr geehrter Herr Lechner,\n\nich möchte mich bei Ihnen [[entschuldigen]], weil ich gestern nicht zu unserem Gespräch gekommen {{bin}}.\nIch hatte so viel Arbeit, dass ich den Termin leider [[vergessen]] habe. Das tut mir wirklich {{leid}}.\nDas Gespräch ist mir sehr wichtig, [[denn]] ich möchte wissen, wie es meiner Tochter in der Schule geht. [[Wäre/Ist]] es möglich, nächste Woche einen neuen Termin zu {{machen/vereinbaren/bekommen}}? Am Dienstag oder Donnerstag nach 15 Uhr hätte ich Zeit.\nAußerdem möchte ich fragen, [[wie]] ich Elif beim Lesen zu Hause {{unterstützen/helfen}} kann.\n\nMit freundlichen Grüßen\nGül Kılıç"
},
{
  id: "w20", title: "Bitte: Katze füttern", sub: "an eine Nachbarin · halbformell",
  task: "Sie fahren eine Woche in den Urlaub. Sie bitten Ihre Nachbarin, Ihre Katze zu füttern.",
  points: ["Wann Sie weg sind", "Was die Nachbarin machen soll", "Wo Futter und Schlüssel sind", "Dank / kleines Geschenk"],
  model: "Liebe Sabine,\n\nwir fahren vom 2. bis 9. Juli nach Kroatien und [[haben]] eine große Bitte: Könntest du in dieser Zeit unsere Katze Mimi [[füttern]]?\nEs reicht, wenn du einmal am Tag zu uns {{kommst/gehst}}. Bitte gib ihr eine Dose Futter und frisches Wasser und [[mach/mache]] das Katzenklo sauber.\nDas Futter [[steht/ist/liegt]] in der Küche im Kasten neben dem Kühlschrank. Den Schlüssel {{gebe/bringe}} ich dir am Freitagabend, [[wenn]] du zu Hause bist.\nVielen, vielen Dank! Wir bringen dir natürlich etwas aus dem Urlaub [[mit]].\n\nLiebe Grüße\nDeine Elena"
}
];
