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
  model: "Sehr geehrte Damen und Herren,\n\nmein Name ist Elif Kaya und ich [[wohne]] in der Wohnung 12 im dritten Stock. Ich schreibe Ihnen, [[weil]] es seit drei Wochen ein Problem {{mit}} meinem Nachbarn in Wohnung 14 gibt.\nFast jede Nacht hört er bis zwei Uhr laute Musik. Ich muss um sechs Uhr [[aufstehen]] und kann {{deshalb}} nicht schlafen.\nIch habe schon zweimal freundlich mit ihm [[gesprochen]], {{aber}} leider hat sich nichts geändert.\n[[Könnten]] Sie bitte mit ihm sprechen {{oder}} ihm einen Brief schreiben? Ich möchte, [[dass]] die Nachtruhe ab 22 Uhr {{eingehalten}} wird.\n\nVielen Dank im Voraus!\nMit [[freundlichen]] Grüßen\nElif Kaya"
},
{
  id: "w2", title: "Arzttermin absagen", sub: "an eine Ordination · formell",
  task: "Sie haben morgen einen Termin bei der Zahnärztin, können aber nicht kommen. Sie schreiben eine E-Mail an die Ordination.",
  points: ["Welcher Termin", "Warum Sie nicht kommen können", "Neuer Termin: wann passt es Ihnen?", "Entschuldigung"],
  model: "Sehr geehrte Damen und Herren,\n\nich [[habe]] morgen, am Donnerstag um 10 Uhr, einen Termin bei Frau Dr. Berger. Leider [[kann]] ich nicht kommen, {{weil}} mein Sohn krank ist und ich bei ihm bleiben [[muss]].\nKönnten Sie mir bitte einen [[neuen]] Termin geben? Nächste Woche passt es mir am besten am Montag {{oder}} am Mittwoch, [[am]] liebsten am Vormittag.\nEs tut mir sehr leid, {{dass}} ich so kurzfristig [[absage]].\n\nMit freundlichen Grüßen\nSara Demir"
},
{
  id: "w3", title: "Anfrage: Deutschkurs", sub: "an eine Sprachschule · formell",
  task: "Sie haben eine Anzeige für einen Deutschkurs B1 gelesen. Sie schreiben an die Sprachschule.",
  points: ["Warum Sie schreiben", "Wann Sie Zeit haben", "Preis und Dauer", "Prüfung am Ende?"],
  model: "Sehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige im Internet [[gelesen]] und interessiere mich {{für}} den Deutschkurs B1. Ich möchte im Frühling die Integrationsprüfung machen.\nIch arbeite [[tagsüber]], {{deshalb}} kann ich nur am Abend oder am Samstag lernen. Gibt es auch Kurse [[am]] Abend?\nAußerdem möchte ich [[wissen]], wie viel der Kurs kostet und wie lange er {{dauert}}. Kann man am Ende des Kurses auch die Prüfung bei Ihnen [[machen]]?\n\nIch freue mich [[auf]] Ihre Antwort.\nMit freundlichen Grüßen\nNadia Rahimi"
},
{
  id: "w4", title: "Reklamation: falsche Lieferung", sub: "an einen Online-Shop · formell",
  task: "Sie haben online eine Jacke bestellt, aber eine falsche Größe und Farbe bekommen. Sie schreiben an den Kundenservice.",
  points: ["Was Sie bestellt haben (Bestellnummer)", "Was Sie bekommen haben", "Was Sie jetzt möchten", "Bitte um schnelle Antwort"],
  model: "Sehr geehrte Damen und Herren,\n\nam 3. März habe ich bei Ihnen eine Winterjacke in Größe M und in Blau [[bestellt]] (Bestellnummer 48213). Gestern ist das Paket {{angekommen}}, aber leider ist die Jacke [[rot]] und in Größe XL.\nIch möchte die Jacke gern [[umtauschen]]. Bitte schicken Sie mir die richtige Jacke {{und}} sagen Sie mir, [[wie]] ich die falsche Jacke zurückschicken kann. Muss ich für den Versand etwas [[bezahlen]]?\nIch [[brauche]] die Jacke dringend, {{weil}} es sehr kalt ist. Ich würde mich über eine schnelle Antwort {{freuen}}.\n\nMit freundlichen Grüßen\nAnna Kovač"
},
{
  id: "w5", title: "Entschuldigung für die Schule", sub: "an die Lehrerin · formell",
  task: "Ihre Tochter war zwei Tage krank und nicht in der Schule. Sie schreiben an die Klassenlehrerin.",
  points: ["Warum Ihre Tochter gefehlt hat", "Wie lange", "Hausübungen / Schulstoff", "Wann sie wiederkommt"],
  model: "Sehr geehrte Frau Hofer,\n\nmeine Tochter Lina [[war]] am Montag und Dienstag nicht in der Schule, weil sie {{Fieber}} hatte. Wir waren beim Kinderarzt und sie [[musste]] im Bett bleiben.\nJetzt [[geht]] es ihr schon viel besser und sie kommt am Mittwoch {{wieder}} in die Schule.\nKönnten Sie mir bitte [[sagen]], welche Hausübungen sie machen soll? Sie möchte den Stoff gern [[nachholen]].\nVielen Dank {{für}} Ihr Verständnis.\n\nMit freundlichen Grüßen\nMaryam Haddad"
},
{
  id: "w6", title: "Einladung absagen", sub: "an eine Kollegin · halbformell",
  task: "Ihre Kollegin hat Sie zu ihrer Geburtstagsfeier am Samstag eingeladen. Sie können nicht kommen.",
  points: ["Dank für die Einladung", "Warum Sie nicht kommen können", "Vorschlag für ein anderes Treffen", "Glückwünsche"],
  model: "Liebe Petra,\n\nvielen Dank [[für]] deine Einladung! Ich habe mich sehr {{darüber}} gefreut.\nLeider [[kann]] ich am Samstag nicht kommen, weil meine Eltern {{uns}} an diesem Wochenende besuchen. Sie [[kommen]] aus dem Ausland und wir haben sie lange nicht gesehen.\nWollen wir nächste Woche zusammen [[essen]] gehen? Ich lade dich {{ein}}! Am Dienstag oder Donnerstag nach der Arbeit [[hätte]] ich Zeit.\nIch wünsche dir schon jetzt alles Gute zum Geburtstag {{und}} eine schöne Feier!\n\nLiebe [[Grüße]]\nDeine Selin"
},
{
  id: "w7", title: "Anfrage: Wohnungsanzeige", sub: "an einen Vermieter · formell",
  task: "Sie haben eine Anzeige für eine 3-Zimmer-Wohnung gelesen. Sie schreiben an den Vermieter.",
  points: ["Wer Sie sind (Familie, Beruf)", "Fragen zur Wohnung (Kosten, Haustiere …)", "Besichtigungstermin", "Kontakt"],
  model: "Sehr geehrter Herr Wagner,\n\nich habe Ihre Anzeige für die 3-Zimmer-Wohnung in der Lindengasse gelesen und [[interessiere]] mich sehr dafür. Ich bin verheiratet und wir {{haben}} eine kleine Tochter. Mein Mann und ich [[arbeiten]] beide Vollzeit.\nIch hätte noch einige Fragen: Sind die Betriebskosten in der Miete schon [[enthalten]]? Und dürfen wir eine Katze {{haben}}?\nWir würden die Wohnung gern [[besichtigen]]. Am besten passt es {{uns}} am Abend oder am Wochenende.\nSie erreichen mich [[unter]] der Nummer 0660 / 123 45 67.\n\nMit freundlichen Grüßen\nLeyla Aydın"
},
{
  id: "w8", title: "Schadensmeldung an die Versicherung", sub: "an eine Versicherung · formell",
  task: "Ihr Fahrrad wurde vor Ihrem Haus gestohlen. Sie schreiben an Ihre Versicherung.",
  points: ["Name und Anschrift / Versicherungsnummer", "Was passiert ist (wann, wo)", "Welcher Schaden", "Was Sie wollen"],
  model: "Sehr geehrte Damen und Herren,\n\nmein Name ist Daria Popescu, ich wohne in der Brunnengasse 8, 1160 Wien. Meine Versicherungsnummer ist 552-0981.\nGestern [[wurde]] mein Fahrrad vor meinem Haus gestohlen. Ich hatte es um 18 Uhr {{abgesperrt}}, aber am nächsten Morgen war es [[nicht]] mehr da.\nDas Fahrrad war zwei Jahre alt und hat 650 Euro [[gekostet]]. Ich habe den Diebstahl schon bei der Polizei {{gemeldet}}.\nIch [[möchte]] Sie bitten, den Schaden zu bezahlen. Die Rechnung und die Anzeige der Polizei schicke ich Ihnen [[im]] Anhang.\n\nMit freundlichen Grüßen\nDaria Popescu"
}
];
