/* Sprechen: sentence blocks, examiner questions, picture situations, planning tasks. All original. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.speaking = {
  calm: [
    "**Das Format wird langweilig = gut.** Übe dieselben drei Teile immer wieder in derselben Reihenfolge. Was bekannt ist, macht weniger Angst.",
    "**Kurze, richtige Sätze** sind besser als lange, kaputte Sätze. Deine Aussprache ist schon stark — einfache Sätze klingen bei dir flüssig.",
    "**Du darfst nachfragen.** „Können Sie die Frage bitte wiederholen?“ ist erlaubt und zählt als gute Kommunikation.",
    "**Pausen sind normal.** Nutze Füllwörter: „Moment …“, „Wie soll ich sagen …“, „Also …“.",
    "**Es ist eine Paarprüfung.** Dein Partner/deine Partnerin spricht auch. Die Stille liegt nicht nur bei dir.",
    "**Vor der Prüfung:** dreimal langsam ein- und ausatmen (4 Sekunden ein, 6 Sekunden aus). Sag einmal deine Vorstellung (Teil 1) laut — dann ist die Stimme „warm“.",
    "**Fehler passieren.** Wenn du einen Fehler merkst, korrigiere kurz („… ich meine: ich bin gefahren“) und sprich weiter."
  ],
  calmTR: "Kaygı için: Aynı üç bölümü hep aynı sırayla çalış — tanıdık olan daha az korkutur. Kısa ve doğru cümleler yeterli; telaffuzun zaten güçlü. Soruyu tekrar ettirmek serbest ve iyi iletişim sayılır. Duraklamak normal: 'Moment…', 'Also…' de. Sınav çiftler hâlinde — sessizlik sadece senin sorumluluğun değil. Sınavdan önce: 4 saniye nefes al, 6 saniye ver; 1. bölümdeki tanıtımını bir kez yüksek sesle söyle.",
  rescue: ["Moment, wie sagt man das …", "Können Sie die Frage bitte wiederholen?", "Entschuldigung, das habe ich nicht verstanden.", "Ich meine …", "Wie soll ich sagen …", "Ich weiß das Wort nicht, aber es ist so etwas wie …", "Darf ich kurz nachdenken?", "Also, ich glaube …"],
  introTemplate: "Mein Name ist … .\nIch komme aus … und lebe seit … Jahren in Österreich, in Wien.\nIch bin verheiratet. / Ich habe … Kinder.\nIch habe an der Universität … studiert. Jetzt mache ich … .\nIch arbeite als … .\nIch spreche …, Englisch und Deutsch.\nIn meiner Freizeit … ich gern … .\nIch lerne Deutsch, weil … .",
  introTips: ["Schreib deinen Text einmal, lass ihn korrigieren und lerne ihn auswendig — dieses Thema kommt sicher.", "Benutze die drei Muster: Verb auf Position 2 („Seit zehn Jahren **wohne** ich …“), weil + Verb am Ende, Perfekt („Ich **habe** … **studiert**“).", "Nicht zu lang: 8–10 Sätze reichen. Danach stellt die Prüferin Fragen (Teil 1B)."],
  questions: [
    "Wie lange leben Sie schon in Österreich?", "Was gefällt Ihnen an Wien besonders gut?", "Was war am Anfang in Österreich schwierig für Sie?", "Was machen Sie beruflich?", "Was ist Ihr Forschungsthema? Erklären Sie es einfach.", "Wie sieht ein normaler Tag bei Ihnen aus?", "Was machen Sie am Wochenende?", "Wie haben Sie Deutsch gelernt?", "Welche Sprachen sprechen Sie zu Hause?", "Was kochen Sie gern?", "Wo machen Sie am liebsten Urlaub?", "Haben Sie Haustiere?", "Wie kommen Sie zur Arbeit?", "Was möchten Sie in fünf Jahren machen?", "Was vermissen Sie aus Ihrem Heimatland?", "Treiben Sie Sport?", "Wie feiern Sie Feste in Ihrer Familie?", "Was ist für Sie wichtig bei einer Wohnung?", "Lesen Sie gern? Was?", "Welchen Rat würden Sie jemandem geben, der neu nach Österreich kommt?"
  ],
  qFrame: "Kurz antworten + 1 Grund + 1 Beispiel: „Ich … . Das ist so, weil … . Zum Beispiel …“",
  qFrameTR: "Kısa cevap + 1 sebep + 1 örnek: 'Ich … . Das ist so, weil … . Zum Beispiel …'",
  pictureFrame: ["Auf dem Bild sehe ich …", "Im Vordergrund / Im Hintergrund ist …", "Ich glaube, die Personen sind … / machen gerade …", "Die Situation erinnert mich an …", "Bei mir war das so: Letztes Jahr habe ich …", "In meinem Heimatland ist das ähnlich / anders, weil …"],
  pictures: [
    { id: "b1", icon: "🏥", title: "Im Krankenhaus", scene: "Eine ältere Frau liegt im Krankenhausbett. Ihre Familie besucht sie und bringt Blumen. Alle lächeln.", q: ["Waren Sie schon einmal im Krankenhaus oder haben Sie jemanden besucht?", "Was bringt man bei einem Besuch mit?"] },
    { id: "b2", icon: "🚚", title: "Umzug", scene: "Zwei junge Leute tragen Kartons in eine neue Wohnung. Im Hintergrund steht ein Transporter. Ein Freund hilft mit einem Sofa.", q: ["Wie war Ihr letzter Umzug?", "Wer hat Ihnen geholfen?"] },
    { id: "b3", icon: "🛒", title: "Auf dem Markt", scene: "Eine Frau kauft Obst und Gemüse an einem Marktstand. Der Verkäufer zeigt ihr Tomaten. Es ist sonnig und viele Leute sind da.", q: ["Wo kaufen Sie lieber ein: am Markt oder im Supermarkt?", "Was kaufen Sie jede Woche?"] },
    { id: "b4", icon: "🎓", title: "Abschlussfeier", scene: "Eine junge Frau in festlicher Kleidung hält ein Zeugnis. Ihre Eltern stehen neben ihr und machen ein Foto.", q: ["Erzählen Sie von einem Abschluss oder einer Prüfung in Ihrem Leben.", "Wie haben Sie gefeiert?"] },
    { id: "b5", icon: "🚲", title: "Mit dem Rad zur Arbeit", scene: "Ein Mann fährt mit dem Fahrrad auf einem Radweg in der Stadt. Er trägt einen Helm und einen Rucksack. Daneben stehen Autos im Stau.", q: ["Wie kommen Sie zur Arbeit oder Uni?", "Was ist besser: Auto, Rad oder Öffis?"] },
    { id: "b6", icon: "👩‍🍳", title: "Gemeinsam kochen", scene: "Eine Familie kocht zusammen in der Küche. Ein Kind rührt in einem Topf, die Mutter schneidet Gemüse.", q: ["Kochen Sie gern? Mit wem?", "Was ist ein typisches Gericht aus Ihrem Land?"] },
    { id: "b7", icon: "🏢", title: "Auf dem Amt", scene: "Mehrere Menschen warten in einem Warteraum mit Nummern. Eine Frau sitzt am Schalter und gibt Unterlagen ab.", q: ["Welche Erfahrungen haben Sie mit Ämtern in Österreich gemacht?", "Was war schwierig oder einfach?"] },
    { id: "b8", icon: "🎄", title: "Ein Fest feiern", scene: "Viele Menschen sitzen an einem großen Tisch. Es gibt viel Essen, Kerzen und Geschenke. Alle lachen.", q: ["Welches Fest feiern Sie gern?", "Wie feiert man es in Ihrer Familie?"] },
    { id: "b9", icon: "🧑‍💻", title: "Homeoffice", scene: "Eine Frau sitzt mit Laptop am Küchentisch. Neben ihr spielt ein kleines Kind. Sie telefoniert.", q: ["Arbeiten Sie manchmal von zu Hause?", "Was sind Vor- und Nachteile?"] },
    { id: "b10", icon: "🌳", title: "Im Park", scene: "Ältere Menschen machen gemeinsam Gymnastik in einem Park. Eine Trainerin zeigt die Übungen.", q: ["Wie halten Sie sich fit?", "Gibt es so etwas auch in Ihrem Heimatland?"] }
  ],
  plan: [
    { id: "p1", title: "Nachbarin hilft", situation: "Ihre Nachbarin (80) hatte eine Operation und kann eine Woche nicht aus dem Haus gehen.", points: ["Was tun? (einkaufen, kochen, Apotheke)", "Wann? Wer macht was?", "Wie lange?", "Andere Hilfe organisieren? (Familie, Hilfsdienst)"] },
    { id: "p2", title: "Abschiedsfest im Kurs", situation: "Ihre Kursleiterin geht in Pension. Sie möchten mit dem Kurs ein kleines Abschiedsfest organisieren.", points: ["Wann und wo?", "Essen und Getränke?", "Geschenk?", "Wer macht was?"] },
    { id: "p3", title: "Ausflug am Wochenende", situation: "Sie möchten mit Ihrem Kurspartner/Ihrer Kurspartnerin am Wochenende einen Ausflug machen.", points: ["Wohin?", "Wie hinfahren?", "Was mitnehmen?", "Was, wenn es regnet?"] },
    { id: "p4", title: "Hausfest", situation: "Im Haus wohnen viele neue Familien. Sie möchten ein Hoffest organisieren, damit sich alle kennenlernen.", points: ["Wann?", "Wen einladen und wie?", "Essen (jeder bringt etwas?)", "Musik / Programm für Kinder?"] },
    { id: "p5", title: "Kollegin hat ein Baby", situation: "Eine Kollegin hat ein Baby bekommen. Sie möchten mit dem Team ein Geschenk kaufen.", points: ["Was schenken?", "Wie viel Geld pro Person?", "Wer kauft es?", "Besuch oder Karte?"] },
    { id: "p6", title: "Umzug eines Freundes", situation: "Ein Freund zieht am Samstag um und braucht Hilfe.", points: ["Wann treffen?", "Was mitbringen? (Kartons, Auto)", "Essen für die Helfer?", "Wer hilft noch?"] },
    { id: "p7", title: "Lerngruppe für die Prüfung", situation: "Sie und Ihr Partner/Ihre Partnerin möchten sich gemeinsam auf die B1-Prüfung vorbereiten.", points: ["Wann und wie oft treffen?", "Wo lernen?", "Was üben?", "Wer hilft bei Fragen?"] },
    { id: "p8", title: "Geburtstag eines Kindes", situation: "Das Kind von Freunden wird 6 Jahre alt. Sie helfen bei der Planung der Feier.", points: ["Drinnen oder draußen?", "Spiele?", "Essen und Kuchen?", "Wie viele Kinder einladen?"] },
    { id: "p9", title: "Gemeinsam gesünder leben", situation: "Sie und Ihr Partner/Ihre Partnerin möchten mehr Sport machen und gesünder essen.", points: ["Welcher Sport?", "Wann (Tage, Uhrzeit)?", "Was essen?", "Wie motivieren?"] },
    { id: "p10", title: "Spielplatz reparieren", situation: "Der Spielplatz in Ihrem Wohnhaus ist kaputt. Sie möchten etwas tun.", points: ["Wen informieren?", "Brief oder Gespräch?", "Unterschriften sammeln?", "Bis dahin: wo spielen die Kinder?"] }
  ],
  planPhrases: {
    "Vorschlagen": ["Ich schlage vor, dass wir …", "Wir könnten …", "Wie wäre es, wenn wir …?", "Was hältst du davon, wenn …?", "Ich hätte eine Idee: …"],
    "Zustimmen": ["Gute Idee!", "Ja, das finde ich auch.", "Einverstanden.", "Das passt mir gut.", "Genau, so machen wir es."],
    "Ablehnen / Alternative": ["Das ist eine gute Idee, aber …", "Hm, ich weiß nicht. Vielleicht lieber …", "Am Samstag kann ich leider nicht. Geht es am Sonntag?", "Das ist zu teuer. Wir könnten auch …"],
    "Nachfragen": ["Was meinst du?", "Wann passt es dir?", "Wer übernimmt …?", "Hast du eine andere Idee?"],
    "Zusammenfassen": ["Also, dann machen wir es so: …", "Gut, ich kümmere mich um …, und du …", "Super, dann ist alles klar."]
  }
};
