/* Vocabulary pool (A2→B1, exam topics, Austrian words marked 🇦🇹). One line per card:
   "article|word|plural|English|example sentence"   (article empty for verbs/adjectives/phrases; plural "-" if none)
   The "+" button in Wortschatz copies cards from this pool into her own deck. */
window.APP = window.APP || {}; APP.DATA = APP.DATA || {};
APP.DATA.vocabTopics = {
"Wohnen": `
die|Wohnung|Wohnungen|flat, apartment|Wir suchen eine Wohnung mit Balkon.
der|Mietvertrag|Mietverträge|rental contract|Ich habe den Mietvertrag gestern unterschrieben.
die|Miete|Mieten|rent|Die Miete muss bis zum Fünften bezahlt werden.
die|Betriebskosten|-|service charges|Die Betriebskosten sind im Winter höher.
die|Kaution|Kautionen|deposit|Die Kaution beträgt drei Monatsmieten.
der|Vermieter|Vermieter|landlord|Der Vermieter repariert die Heizung.
der|Mieter|Mieter|tenant|Alle Mieter müssen die Hausordnung beachten.
die|Hausverwaltung|Hausverwaltungen|property management|Bitte melden Sie den Schaden der Hausverwaltung.
die|Hausordnung|Hausordnungen|house rules|Laut Hausordnung ist ab 22 Uhr Ruhe.
der|Hausmeister|Hausmeister|caretaker|Der Hausmeister wechselt die Glühbirne im Stiegenhaus.
das|Stiegenhaus|Stiegenhäuser|staircase 🇦🇹|Im Stiegenhaus dürfen keine Fahrräder stehen.
der|Stock|-|floor, storey|Wir wohnen im dritten Stock.
der|Aufzug|Aufzüge|lift|Der Aufzug ist leider kaputt.
die|Heizung|Heizungen|heating|Die Heizung funktioniert nicht.
der|Kasten|Kästen|wardrobe, cupboard 🇦🇹|Die Jacken hängen im Kasten.
der|Mistkübel|Mistkübel|rubbish bin 🇦🇹|Bitte bring den Mistkübel hinunter.
der|Müll|-|rubbish|Der Müll wird am Dienstag abgeholt.
die|Mülltrennung|-|waste separation|Mülltrennung ist in Österreich sehr wichtig.
der|Nachbar|Nachbarn|neighbour|Unser Nachbar hilft uns oft.
der|Lärm|-|noise|Der Lärm von der Baustelle stört mich.
der|Umzug|Umzüge|move (house)|Der Umzug war sehr anstrengend.
|umziehen|-|to move house|Wir ziehen nächsten Monat nach Graz um.
|einziehen|-|to move in|Wann können wir einziehen?
|ausziehen|-|to move out|Die alten Mieter sind schon ausgezogen.
die|Einrichtung|Einrichtungen|furnishing|Die Einrichtung ist modern.
|möbliert|-|furnished|Die Wohnung ist teilweise möbliert.
der|Schaden|Schäden|damage|Wer bezahlt den Schaden?
|reparieren|-|to repair|Der Installateur repariert die Dusche.
der|Installateur|Installateure|plumber 🇦🇹|Wir brauchen dringend einen Installateur.
der|Schlüssel|Schlüssel|key|Ich habe meinen Schlüssel verloren.
die|Klingel|Klingeln|doorbell|Die Klingel funktioniert nicht.
der|Meldezettel|Meldezettel|registration form 🇦🇹|Nach dem Umzug brauchen Sie einen neuen Meldezettel.
|sich anmelden|-|to register|Sie müssen sich innerhalb von drei Tagen anmelden.
die|Unterkunft|Unterkünfte|accommodation|Wir suchen eine günstige Unterkunft.
die|Genossenschaftswohnung|Genossenschaftswohnungen|cooperative flat 🇦🇹|Eine Genossenschaftswohnung ist oft günstiger.
der|Gemeindebau|Gemeindebauten|council housing (Vienna) 🇦🇹|Viele Wiener wohnen im Gemeindebau.`,
"Arbeit": `
die|Arbeit|Arbeiten|work, job|Ich fahre mit dem Rad zur Arbeit.
die|Stelle|Stellen|position, job|Sie sucht eine neue Stelle.
die|Bewerbung|Bewerbungen|application|Ich habe meine Bewerbung per E-Mail geschickt.
|sich bewerben|-|to apply|Er bewirbt sich um eine Stelle als Koch.
der|Lebenslauf|Lebensläufe|CV|Bitte schicken Sie Ihren Lebenslauf.
das|Vorstellungsgespräch|Vorstellungsgespräche|job interview|Morgen habe ich ein Vorstellungsgespräch.
der|Arbeitgeber|Arbeitgeber|employer|Mein Arbeitgeber zahlt pünktlich.
der|Arbeitnehmer|Arbeitnehmer|employee|Arbeitnehmer haben Anspruch auf Urlaub.
der|Kollege|Kollegen|colleague|Meine Kollegen sind sehr hilfsbereit.
der|Vorgesetzte|Vorgesetzten|boss, superior|Ich muss das mit meiner Vorgesetzten besprechen.
das|Gehalt|Gehälter|salary|Das Gehalt kommt am Monatsende.
der|Lohn|Löhne|wage|Der Lohn wird monatlich überwiesen.
|brutto|-|gross (before tax)|Das sind 2.800 Euro brutto.
|netto|-|net (after tax)|Netto bleiben etwa 2.000 Euro.
die|Teilzeit|-|part-time|Sie arbeitet Teilzeit, 20 Stunden pro Woche.
die|Vollzeit|-|full-time|Die Stelle ist Vollzeit.
die|Überstunde|Überstunden|overtime hour|Diese Woche habe ich viele Überstunden gemacht.
der|Urlaub|Urlaube|holiday, leave|Ich habe fünf Wochen Urlaub im Jahr.
der|Krankenstand|Krankenstände|sick leave 🇦🇹|Sie ist seit Montag im Krankenstand.
die|Krankmeldung|Krankmeldungen|sick note|Die Krankmeldung schicke ich der Firma.
die|Kündigung|Kündigungen|notice, dismissal|Er hat die Kündigung bekommen.
|kündigen|-|to quit, to give notice|Ich habe meinen Job gekündigt.
der|Vertrag|Verträge|contract|Der Vertrag ist befristet.
|befristet|-|fixed-term|Mein Vertrag ist bis März befristet.
die|Probezeit|-|probation period|Die Probezeit dauert einen Monat.
das|AMS|-|employment service 🇦🇹|Ich habe mich beim AMS arbeitslos gemeldet.
|arbeitslos|-|unemployed|Er ist seit drei Monaten arbeitslos.
die|Erfahrung|Erfahrungen|experience|Haben Sie Erfahrung im Verkauf?
die|Ausbildung|Ausbildungen|training, education|Sie macht eine Ausbildung zur Krankenpflegerin.
die|Weiterbildung|Weiterbildungen|further training|Die Firma bezahlt die Weiterbildung.
die|Besprechung|Besprechungen|meeting|Die Besprechung beginnt um zehn.
die|Schicht|Schichten|shift|Ich habe diese Woche Nachtschicht.
die|Aufgabe|Aufgaben|task|Das gehört nicht zu meinen Aufgaben.
|zuständig|-|responsible|Wer ist dafür zuständig?
die|Gewerkschaft|Gewerkschaften|trade union|Die Gewerkschaft verhandelt über die Löhne.
der|Betriebsrat|Betriebsräte|works council|Sprechen Sie mit dem Betriebsrat.`,
"Gesundheit": `
der|Arzt|Ärzte|doctor|Ich muss zum Arzt gehen.
die|Ordination|Ordinationen|doctor's practice 🇦🇹|Die Ordination ist am Mittwoch geschlossen.
der|Hausarzt|Hausärzte|GP|Mein Hausarzt hat mich zum Spezialisten überwiesen.
die|Überweisung|Überweisungen|referral; bank transfer|Für den Facharzt brauchen Sie eine Überweisung.
der|Befund|Befunde|medical report 🇦🇹|Der Befund ist zum Glück gut.
das|Rezept|Rezepte|prescription; recipe|Der Arzt hat mir ein Rezept geschrieben.
die|Apotheke|Apotheken|pharmacy|Die Apotheke hat bis 18 Uhr offen.
die|e-card|e-cards|insurance card 🇦🇹|Bitte bringen Sie Ihre e-card mit.
die|Krankenversicherung|Krankenversicherungen|health insurance|Die Krankenversicherung bezahlt die Behandlung.
die|Behandlung|Behandlungen|treatment|Die Behandlung dauert zwei Wochen.
die|Untersuchung|Untersuchungen|examination|Die Untersuchung tut nicht weh.
der|Termin|Termine|appointment|Ich hätte gern einen Termin für nächste Woche.
das|Wartezimmer|Wartezimmer|waiting room|Bitte nehmen Sie im Wartezimmer Platz.
die|Notaufnahme|Notaufnahmen|A&E|Wir mussten in der Nacht in die Notaufnahme.
der|Notruf|Notrufe|emergency call|Den Notruf erreicht man unter 144.
die|Rettung|-|ambulance 🇦🇹|Wir haben sofort die Rettung gerufen.
das|Fieber|-|fever|Mein Sohn hat hohes Fieber.
die|Grippe|Grippen|flu|Sie liegt mit Grippe im Bett.
die|Erkältung|Erkältungen|cold|Ich habe eine leichte Erkältung.
der|Husten|-|cough|Gegen den Husten hilft Tee mit Honig.
die|Schmerzen|-|pain|Ich habe starke Rückenschmerzen.
|wehtun|-|to hurt|Mir tut der Kopf weh.
die|Tablette|Tabletten|pill|Nehmen Sie dreimal täglich eine Tablette.
die|Nebenwirkung|Nebenwirkungen|side effect|Das Medikament hat kaum Nebenwirkungen.
|verschreiben|-|to prescribe|Die Ärztin verschreibt mir Antibiotika.
die|Impfung|Impfungen|vaccination|Die Impfung ist kostenlos.
die|Verletzung|Verletzungen|injury|Die Verletzung ist nicht schlimm.
|sich verletzen|-|to get hurt|Er hat sich beim Fußball verletzt.
|gesund|-|healthy|Gemüse ist sehr gesund.
die|Ernährung|-|nutrition, diet|Eine gesunde Ernährung ist wichtig.
die|Bewegung|-|exercise, movement|Mehr Bewegung tut dir gut.
|sich erholen|-|to recover|Im Urlaub habe ich mich gut erholt.
der|Zahnarzt|Zahnärzte|dentist|Ich habe Angst vor dem Zahnarzt.
die|Krankenschwester|Krankenschwestern|nurse|Die Krankenschwester misst den Blutdruck.
die|Allergie|Allergien|allergy|Ich habe eine Allergie gegen Nüsse.`,
"Ämter & Behörden": `
das|Amt|Ämter|authority, office|Ich muss morgen aufs Amt.
die|Behörde|Behörden|public authority|Die Behörde schickt einen Bescheid.
der|Bescheid|Bescheide|official decision|Den Bescheid bekommen Sie per Post.
der|Antrag|Anträge|application (form)|Ich habe einen Antrag auf Familienbeihilfe gestellt.
|beantragen|-|to apply for|Sie beantragt einen neuen Reisepass.
das|Formular|Formulare|form|Bitte füllen Sie das Formular aus.
|ausfüllen|-|to fill in|Ich habe das Formular online ausgefüllt.
|unterschreiben|-|to sign|Bitte unterschreiben Sie hier.
die|Unterschrift|Unterschriften|signature|Ohne Unterschrift ist der Antrag ungültig.
die|Frist|Fristen|deadline|Die Frist endet am Freitag.
|gültig|-|valid|Mein Reisepass ist noch fünf Jahre gültig.
|ablaufen|-|to expire|Mein Visum läuft im Jänner ab.
die|Verlängerung|Verlängerungen|extension, renewal|Ich möchte die Verlängerung beantragen.
der|Aufenthaltstitel|Aufenthaltstitel|residence permit|Mein Aufenthaltstitel muss verlängert werden.
der|Reisepass|Reisepässe|passport|Bringen Sie Ihren Reisepass mit.
der|Ausweis|Ausweise|ID card|Darf ich Ihren Ausweis sehen?
die|Staatsbürgerschaft|Staatsbürgerschaften|citizenship|Sie möchte die Staatsbürgerschaft beantragen.
die|Gebühr|Gebühren|fee|Die Gebühr beträgt 218 Euro.
die|Bestätigung|Bestätigungen|confirmation|Ich brauche eine Bestätigung vom Arbeitgeber.
die|Unterlagen|-|documents|Haben Sie alle Unterlagen dabei?
die|Kopie|Kopien|copy|Bitte bringen Sie eine Kopie mit.
die|Beglaubigung|Beglaubigungen|certification|Die Übersetzung braucht eine Beglaubigung.
das|Finanzamt|Finanzämter|tax office|Das Finanzamt hat mir Geld zurückgezahlt.
die|Steuer|Steuern|tax|Wie viel Steuer muss ich zahlen?
die|Arbeitnehmerveranlagung|-|tax return (employees) 🇦🇹|Mach die Arbeitnehmerveranlagung, dann bekommst du Geld zurück.
die|Familienbeihilfe|-|family allowance 🇦🇹|Für jedes Kind gibt es Familienbeihilfe.
die|Sozialversicherung|Sozialversicherungen|social insurance|Die Sozialversicherungsnummer steht auf der e-card.
der|Magistrat|Magistrate|municipal office 🇦🇹|Das Magistrat ist für Aufenthaltstitel zuständig.
die|Wartenummer|Wartenummern|queue number|Ziehen Sie bitte eine Wartenummer.
der|Schalter|Schalter|counter|Gehen Sie bitte zu Schalter drei.
die|Sprechstunde|Sprechstunden|office hours|Die Sprechstunde ist dienstags.
|zuständig sein|-|to be responsible|Welches Amt ist dafür zuständig?
|einreichen|-|to submit|Sie können den Antrag auch online einreichen.
die|Strafe|Strafen|fine, penalty|Falsch parken kostet eine Strafe.
die|Polizei|-|police|Ich habe den Diebstahl bei der Polizei gemeldet.`,
"Einkaufen & Geld": `
das|Geschäft|Geschäfte|shop; business|Das Geschäft hat am Sonntag zu.
der|Supermarkt|Supermärkte|supermarket|Ich gehe schnell in den Supermarkt.
das|Sackerl|Sackerl|bag 🇦🇹|Brauchen Sie ein Sackerl?
die|Kassa|Kassen|checkout, till 🇦🇹|Bitte zahlen Sie an der Kassa.
die|Rechnung|Rechnungen|bill, invoice|Die Rechnung ist noch nicht bezahlt.
der|Kassenzettel|Kassenzettel|receipt|Heben Sie den Kassenzettel gut auf.
die|Quittung|Quittungen|receipt|Kann ich bitte eine Quittung haben?
das|Angebot|Angebote|offer|Diese Woche gibt es Äpfel im Angebot.
der|Rabatt|Rabatte|discount|Mit der Kundenkarte bekommen Sie zehn Prozent Rabatt.
|günstig|-|cheap, good value|Der Markt ist günstiger als der Supermarkt.
|preiswert|-|good value|Die Schuhe waren sehr preiswert.
|umtauschen|-|to exchange (goods)|Kann ich die Hose umtauschen?
die|Reklamation|Reklamationen|complaint (about goods)|Ich habe eine Reklamation: Der Toaster ist kaputt.
die|Garantie|Garantien|warranty|Auf das Gerät gibt es zwei Jahre Garantie.
|zurückgeben|-|to return|Ich möchte das Kleid zurückgeben.
das|Konto|Konten|bank account|Ich überweise das Geld auf dein Konto.
|überweisen|-|to transfer|Bitte überweisen Sie den Betrag bis Freitag.
der|Betrag|Beträge|amount|Der Betrag wird abgebucht.
die|Bankomatkarte|Bankomatkarten|debit card 🇦🇹|Kann ich mit Bankomatkarte zahlen?
|bar zahlen|-|to pay cash|Ich zahle lieber bar.
die|Mahnung|Mahnungen|payment reminder|Wir haben eine Mahnung bekommen.
die|Ratenzahlung|Ratenzahlungen|instalment payment|Wir zahlen den Fernseher in Raten.
die|Bestellung|Bestellungen|order|Meine Bestellung ist noch nicht angekommen.
|bestellen|-|to order|Ich habe die Schuhe online bestellt.
die|Lieferung|Lieferungen|delivery|Die Lieferung ist kostenlos.
das|Paket|Pakete|parcel|Das Paket wurde beim Nachbarn abgegeben.
die|Größe|Größen|size|Haben Sie diese Hose eine Größe größer?
|anprobieren|-|to try on|Darf ich die Jacke anprobieren?
die|Öffnungszeiten|-|opening hours|Die Öffnungszeiten stehen an der Tür.
das|Pfand|-|deposit (bottle)|Auf die Flasche gibt es Pfand.`,
"Essen": `
die|Erdäpfel|-|potatoes 🇦🇹|Zum Schnitzel gibt es Erdäpfelsalat.
die|Paradeiser|-|tomatoes 🇦🇹|Ich kaufe ein Kilo Paradeiser.
der|Topfen|-|curd cheese 🇦🇹|Topfenstrudel ist mein Lieblingsdessert.
das|Obers|-|cream 🇦🇹|Einen Kaffee mit Obers, bitte.
die|Marille|Marillen|apricot 🇦🇹|Die Marillen aus der Wachau sind berühmt.
der|Karfiol|-|cauliflower 🇦🇹|Heute koche ich Karfiol mit Bröseln.
die|Semmel|Semmeln|bread roll 🇦🇹|Zum Frühstück esse ich zwei Semmeln.
das|Faschierte|-|minced meat 🇦🇹|Für die Laibchen brauche ich Faschiertes.
die|Jause|Jausen|snack 🇦🇹|Die Kinder nehmen eine Jause in die Schule mit.
das|Gericht|Gerichte|dish; court|Das Gericht ist vegetarisch.
die|Speisekarte|Speisekarten|menu|Könnten wir bitte die Speisekarte haben?
die|Zutat|Zutaten|ingredient|Welche Zutaten brauchen wir?
|vegetarisch|-|vegetarian|Gibt es auch etwas Vegetarisches?
|scharf|-|spicy|Das Essen ist mir zu scharf.
|schmecken|-|to taste|Das schmeckt wirklich gut!
die|Reservierung|Reservierungen|reservation|Ich möchte eine Reservierung für vier Personen.
das|Trinkgeld|-|tip|In Österreich gibt man etwa zehn Prozent Trinkgeld.
|zahlen, bitte|-|the bill, please|Zahlen, bitte!
das|Lebensmittel|Lebensmittel|food (items)|Lebensmittel sind teurer geworden.
|haltbar|-|durable, keeps|Die Milch ist bis Freitag haltbar.
|frisch|-|fresh|Das Brot ist ganz frisch.
|biologisch / bio|-|organic|Wir kaufen nur Bio-Eier.
|kochen|-|to cook|Am Wochenende koche ich gern.
|braten|-|to fry, roast|Das Fleisch wird in der Pfanne gebraten.`,
"Verkehr & Reisen": `
die|Öffis|-|public transport (coll.) 🇦🇹|In Wien fahre ich nur mit den Öffis.
die|Straßenbahn|Straßenbahnen|tram|Die Straßenbahn kommt alle fünf Minuten.
die|Haltestelle|Haltestellen|stop|Steigen Sie an der nächsten Haltestelle aus.
|umsteigen|-|to change (trains)|Am Karlsplatz müssen Sie umsteigen.
|einsteigen|-|to get on|Bitte einsteigen und Türen schließen!
|aussteigen|-|to get off|Wo muss ich aussteigen?
die|Fahrkarte|Fahrkarten|ticket|Die Fahrkarte kann man am Automaten kaufen.
die|Jahreskarte|Jahreskarten|annual pass|Mit der Jahreskarte fährt man günstig.
die|Verspätung|Verspätungen|delay|Der Zug hat zehn Minuten Verspätung.
der|Bahnsteig|Bahnsteige|platform|Der Zug fährt von Bahnsteig 4 ab.
die|Durchsage|Durchsagen|announcement|Haben Sie die Durchsage verstanden?
die|Abfahrt|Abfahrten|departure|Die Abfahrt ist um 7.15 Uhr.
die|Ankunft|Ankünfte|arrival|Die Ankunft in Salzburg ist um 10 Uhr.
der|Stau|Staus|traffic jam|Auf der Autobahn gibt es Stau.
die|Baustelle|Baustellen|roadworks|Wegen einer Baustelle ist die Straße gesperrt.
|gesperrt|-|closed (road)|Die Brücke ist gesperrt.
die|Umleitung|Umleitungen|detour|Bitte folgen Sie der Umleitung.
der|Führerschein|Führerscheine|driving licence|Ich mache gerade den Führerschein.
die|Parkgarage|Parkgaragen|car park|Wir parken in der Parkgarage.
der|Parkschein|Parkscheine|parking ticket|In der Kurzparkzone brauchen Sie einen Parkschein.
die|Vignette|Vignetten|motorway sticker 🇦🇹|Für die Autobahn braucht man eine Vignette.
die|Unterkunft|Unterkünfte|accommodation|Die Unterkunft war sauber und ruhig.
die|Buchung|Buchungen|booking|Die Buchung wurde bestätigt.
|stornieren|-|to cancel (booking)|Kann ich die Reise kostenlos stornieren?
das|Gepäck|-|luggage|Haben Sie viel Gepäck?
die|Sehenswürdigkeit|Sehenswürdigkeiten|sight, attraction|Der Stephansdom ist eine bekannte Sehenswürdigkeit.
der|Ausflug|Ausflüge|trip, outing|Am Sonntag machen wir einen Ausflug in die Wachau.`,
"Familie & Schule": `
die|Verwandten|-|relatives|Am Wochenende besuchen wir unsere Verwandten.
die|Ehe|Ehen|marriage|Ihre Ehe ist sehr glücklich.
|verheiratet|-|married|Ich bin verheiratet und habe keine Kinder.
|geschieden|-|divorced|Meine Eltern sind geschieden.
|ledig|-|single|Auf dem Formular kreuze ich „ledig“ an.
der|Kindergarten|Kindergärten|nursery school|Unser Sohn geht in den Kindergarten.
die|Volksschule|Volksschulen|primary school 🇦🇹|Die Volksschule dauert vier Jahre.
die|Schulpflicht|-|compulsory schooling|In Österreich gibt es neun Jahre Schulpflicht.
der|Elternabend|Elternabende|parents' evening|Am Dienstag ist Elternabend.
das|Zeugnis|Zeugnisse|school report; certificate|Sie hat ein sehr gutes Zeugnis.
die|Matura|-|school-leaving exam 🇦🇹|Nach der Matura möchte er studieren.
die|Hausübung|Hausübungen|homework 🇦🇹|Hast du deine Hausübung schon gemacht?
die|Ferien|-|school holidays|Im Sommer haben die Kinder neun Wochen Ferien.
die|Kinderbetreuung|-|childcare|Die Kinderbetreuung ist am Nachmittag kostenlos.
die|Karenz|-|parental leave 🇦🇹|Er geht für sechs Monate in Karenz.
die|Erziehung|-|upbringing|Erziehung ist nicht immer einfach.
|sich kümmern um|-|to take care of|Die Großeltern kümmern sich um die Kinder.
der|Ausflug|Ausflüge|school trip|Morgen macht die Klasse einen Ausflug.
der|Schulbeginn|-|start of school|Zum Schulbeginn brauchen wir neue Hefte.
die|Lehrerin|Lehrerinnen|teacher (f)|Die Lehrerin hat uns eine Nachricht geschickt.`,
"Freizeit & Gefühle": `
die|Freizeit|-|free time|In meiner Freizeit lese ich gern.
das|Hobby|Hobbys|hobby|Mein Hobby ist Wandern.
der|Verein|Vereine|club, association|Ich bin Mitglied in einem Sportverein.
das|Mitglied|Mitglieder|member|Als Mitglied zahlt man weniger.
die|Veranstaltung|Veranstaltungen|event|Die Veranstaltung ist kostenlos.
die|Eintrittskarte|Eintrittskarten|admission ticket|Die Eintrittskarten sind schon ausverkauft.
|ausverkauft|-|sold out|Das Konzert ist leider ausverkauft.
der|Eintritt|-|admission|Der Eintritt ist frei.
|sich verabreden|-|to arrange to meet|Wir haben uns fürs Kino verabredet.
die|Einladung|Einladungen|invitation|Danke für die Einladung!
|einladen|-|to invite|Ich lade dich zu meinem Geburtstag ein.
|absagen|-|to cancel|Leider muss ich den Termin absagen.
|zusagen|-|to accept (invitation)|Hast du schon zugesagt?
|sich freuen|-|to be happy|Ich freue mich sehr auf dich!
|enttäuscht|-|disappointed|Ich war ein bisschen enttäuscht.
|zufrieden|-|satisfied|Wir sind mit dem Hotel sehr zufrieden.
|nervös|-|nervous|Vor der Prüfung bin ich nervös.
|aufgeregt|-|excited, nervous|Die Kinder sind vor Weihnachten aufgeregt.
|erleichtert|-|relieved|Nach der Prüfung war ich erleichtert.
|stolz|-|proud|Ich bin stolz auf dich!
|sich ärgern|-|to be annoyed|Ich ärgere mich über den Lärm.
die|Sorge|Sorgen|worry|Mach dir keine Sorgen!
die|Geduld|-|patience|Hab Geduld mit dir selbst.
|entspannt|-|relaxed|Nach dem Urlaub bin ich ganz entspannt.
|sich entspannen|-|to relax|Am Abend entspanne ich mich mit Musik.`,
"Kommunikation & Medien": `
die|Nachricht|Nachrichten|message; news|Ich schicke dir eine Nachricht.
die|Mitteilung|Mitteilungen|notice, message|Bitte lesen Sie die Mitteilung der Schule.
die|Anzeige|Anzeigen|advertisement|Ich habe Ihre Anzeige im Internet gelesen.
die|Auskunft|Auskünfte|information|Können Sie mir eine Auskunft geben?
|sich erkundigen|-|to enquire|Ich möchte mich nach dem Kurs erkundigen.
|sich beschweren|-|to complain|Ich möchte mich über den Service beschweren.
die|Beschwerde|Beschwerden|complaint|Ich schreibe eine Beschwerde an die Firma.
|sich entschuldigen|-|to apologise|Ich entschuldige mich für die Verspätung.
die|Entschuldigung|Entschuldigungen|apology; excuse note|Bitte schreiben Sie eine Entschuldigung für die Schule.
|antworten|-|to answer|Bitte antworten Sie bis Montag.
|erreichen|-|to reach|Sie erreichen uns telefonisch von 8 bis 12 Uhr.
der|Anrufbeantworter|Anrufbeantworter|answering machine|Ich habe eine Nachricht auf dem Anrufbeantworter.
|Bescheid geben|-|to let know|Gib mir bitte Bescheid, wenn du ankommst.
|ausrichten|-|to pass on (a message)|Kann ich etwas ausrichten?
der|Betreff|-|subject (letter)|Was schreibe ich in den Betreff?
die|Anlage|Anlagen|attachment, enclosure|In der Anlage finden Sie meinen Lebenslauf.
|mit freundlichen Grüßen|-|kind regards|Mit freundlichen Grüßen, Maria Novak
|Sehr geehrte Damen und Herren|-|Dear Sir or Madam|Sehr geehrte Damen und Herren, ich schreibe Ihnen, weil …
die|Meinung|Meinungen|opinion|Meiner Meinung nach ist das eine gute Idee.
der|Vorschlag|Vorschläge|suggestion|Ich habe einen Vorschlag.
|vorschlagen|-|to suggest|Ich schlage vor, dass wir uns um zehn treffen.
|einverstanden|-|agreed|Damit bin ich einverstanden.
|überzeugen|-|to convince|Das Argument hat mich überzeugt.
das|Missverständnis|Missverständnisse|misunderstanding|Das war ein Missverständnis.`,
"B1 Verben": `
|abholen|-|to pick up|Ich hole dich um sieben ab.
|anbieten|-|to offer|Darf ich Ihnen etwas zu trinken anbieten?
|ändern|-|to change|Können wir den Termin ändern?
|annehmen|-|to accept|Ich nehme das Angebot gern an.
|aufhören|-|to stop|Hör bitte auf, so laut zu sein!
|ausgeben|-|to spend (money)|Wir geben zu viel Geld für Essen aus.
|beachten|-|to observe, note|Bitte beachten Sie die Öffnungszeiten.
|bedeuten|-|to mean|Was bedeutet dieses Wort?
|sich bedanken|-|to thank|Ich möchte mich herzlich bedanken.
|benötigen|-|to need (formal)|Sie benötigen einen gültigen Ausweis.
|berichten|-|to report|Die Zeitung berichtet über den Unfall.
|beschreiben|-|to describe|Beschreiben Sie bitte das Bild.
|besorgen|-|to get, obtain|Kannst du noch Brot besorgen?
|bestätigen|-|to confirm|Bitte bestätigen Sie den Termin.
|sich beeilen|-|to hurry|Wir müssen uns beeilen.
|empfehlen|-|to recommend|Können Sie mir ein Restaurant empfehlen?
|entscheiden|-|to decide|Ich habe mich für den Kurs entschieden.
|erklären|-|to explain|Können Sie mir das bitte erklären?
|erledigen|-|to get done|Ich muss noch ein paar Dinge erledigen.
|erlauben|-|to allow|Das ist hier nicht erlaubt.
|erwarten|-|to expect|Wir erwarten Ihre Antwort.
|funktionieren|-|to work, function|Der Drucker funktioniert nicht.
|gelten|-|to be valid|Das Ticket gilt einen Tag.
|genießen|-|to enjoy|Wir genießen die Sonne.
|sich gewöhnen an|-|to get used to|Ich habe mich an das Wetter gewöhnt.
|kennenlernen|-|to get to know|Wir haben uns im Deutschkurs kennengelernt.
|leihen|-|to lend, borrow|Kannst du mir dein Rad leihen?
|lösen|-|to solve|Wir lösen das Problem zusammen.
|merken|-|to notice|Ich habe den Fehler nicht gemerkt.
|sich merken|-|to remember|Ich kann mir Zahlen schlecht merken.
|organisieren|-|to organise|Wer organisiert die Feier?
|passieren|-|to happen|Was ist passiert?
|sparen|-|to save|Wir sparen für den Urlaub.
|teilnehmen|-|to take part|Ich nehme an einem Kurs teil.
|treffen|-|to meet|Ich treffe meine Freundin im Café.
|unterstützen|-|to support|Meine Familie unterstützt mich.
|verbessern|-|to improve|Ich möchte mein Deutsch verbessern.
|verbringen|-|to spend (time)|Wir verbringen den Sommer am See.
|vergleichen|-|to compare|Vergleichen Sie die Preise.
|verlangen|-|to demand|Der Vermieter verlangt eine Kaution.
|verpassen|-|to miss|Ich habe den Bus verpasst.
|versprechen|-|to promise|Ich verspreche dir, ich komme.
|verwenden|-|to use|Verwenden Sie bitte einen Kugelschreiber.
|sich vorbereiten|-|to prepare|Ich bereite mich auf die Prüfung vor.
|vorhaben|-|to plan|Was hast du am Wochenende vor?
|sich vorstellen|-|to introduce oneself; imagine|Darf ich mich vorstellen?
|wiederholen|-|to repeat|Können Sie das bitte wiederholen?
|zustimmen|-|to agree|Da stimme ich dir zu.`,
"B1 Wörter & Wendungen": `
|allerdings|-|however|Das Hotel war schön, allerdings sehr teuer.
|außerdem|-|besides, moreover|Außerdem brauche ich noch Brot.
|ehrlich gesagt|-|to be honest|Ehrlich gesagt, habe ich keine Lust.
|eigentlich|-|actually|Eigentlich wollte ich heute früh schlafen.
|jedenfalls|-|in any case|Jedenfalls rufe ich dich morgen an.
|leider|-|unfortunately|Leider kann ich nicht kommen.
|meiner Meinung nach|-|in my opinion|Meiner Meinung nach ist das zu teuer.
|ungefähr|-|approximately|Das dauert ungefähr eine Stunde.
|vor allem|-|above all|Vor allem die Kinder hatten Spaß.
|zum Beispiel|-|for example|Ich mag Obst, zum Beispiel Äpfel.
|zum Glück|-|luckily|Zum Glück war niemand verletzt.
|trotzdem|-|nevertheless|Es war kalt, trotzdem sind wir gegangen.
|deshalb|-|therefore|Ich war krank, deshalb bin ich zu Hause geblieben.
|sofort|-|immediately|Bitte rufen Sie sofort zurück.
|rechtzeitig|-|in time|Bitte melden Sie sich rechtzeitig an.
|pünktlich|-|on time|Der Zug war pünktlich.
|dringend|-|urgent(ly)|Ich brauche dringend einen Termin.
|möglich|-|possible|Ist es möglich, den Termin zu verschieben?
|notwendig|-|necessary|Eine Anmeldung ist notwendig.
|kostenlos|-|free of charge|Der Kurs ist kostenlos.
|freiwillig|-|voluntary|Die Teilnahme ist freiwillig.
|regelmäßig|-|regular(ly)|Ich lerne regelmäßig Vokabeln.
|selbstständig|-|independent(ly); self-employed|Sie arbeitet selbstständig.
|verantwortlich|-|responsible|Wer ist dafür verantwortlich?
|zuverlässig|-|reliable|Unser Babysitter ist sehr zuverlässig.
|hilfsbereit|-|helpful|Die Nachbarn sind sehr hilfsbereit.
|höflich|-|polite|Bitte sei höflich zu den Gästen.
|anstrengend|-|exhausting|Die Arbeit war heute sehr anstrengend.
|bequem|-|comfortable|Das Sofa ist sehr bequem.
|gemütlich|-|cosy|Das Café ist klein und gemütlich.
die|Möglichkeit|Möglichkeiten|possibility|Gibt es eine andere Möglichkeit?
die|Voraussetzung|Voraussetzungen|requirement|Deutschkenntnisse sind eine Voraussetzung.
der|Grund|Gründe|reason|Aus welchem Grund rufen Sie an?
die|Lösung|Lösungen|solution|Wir finden sicher eine Lösung.
der|Vorteil|Vorteile|advantage|Ein Vorteil ist der günstige Preis.
der|Nachteil|Nachteile|disadvantage|Der Nachteil ist der lange Weg.
die|Erfahrung|Erfahrungen|experience|Ich habe gute Erfahrungen damit gemacht.
die|Gelegenheit|Gelegenheiten|opportunity|Bei Gelegenheit rufe ich dich an.
die|Verantwortung|-|responsibility|Eltern tragen viel Verantwortung.
die|Umwelt|-|environment|Wir sollten die Umwelt schützen.`,
"Gesellschaft & Staat": `
die|Demokratie|Demokratien|democracy|Österreich ist eine Demokratie.
die|Wahl|Wahlen|election|Die nächste Wahl ist im Herbst.
|wählen|-|to vote; to choose|Ab 16 Jahren darf man in Österreich wählen.
die|Regierung|Regierungen|government|Die Regierung plant ein neues Gesetz.
das|Parlament|Parlamente|parliament|Das Parlament ist in Wien.
der|Bundespräsident|Bundespräsidenten|federal president|Der Bundespräsident wird für sechs Jahre gewählt.
das|Bundesland|Bundesländer|federal state|Österreich hat neun Bundesländer.
das|Gesetz|Gesetze|law|Das Gesetz gilt für alle.
die|Verfassung|Verfassungen|constitution|Die Verfassung schützt die Grundrechte.
die|Gleichberechtigung|-|equal rights|Gleichberechtigung von Frauen und Männern ist ein Grundwert.
die|Religionsfreiheit|-|freedom of religion|In Österreich gibt es Religionsfreiheit.
die|Meinungsfreiheit|-|freedom of speech|Die Meinungsfreiheit ist ein Grundrecht.
das|Ehrenamt|Ehrenämter|voluntary work|Viele Menschen engagieren sich im Ehrenamt.
die|Gewalt|-|violence|Gewalt in der Familie ist verboten.
die|Pflicht|Pflichten|duty|Die Schulpflicht dauert neun Jahre.
das|Recht|Rechte|right|Jeder Mensch hat das Recht auf Bildung.
die|Neutralität|-|neutrality|Österreich ist seit 1955 neutral.
die|Europäische Union|-|European Union|Österreich ist seit 1995 Mitglied der EU.
der|Bürger|Bürger|citizen|Alle Bürger sind vor dem Gesetz gleich.
die|Integration|-|integration|Sprache ist wichtig für die Integration.`
};
/* flatten into one pool with stable ids */
APP.DATA.vocab = [];
Object.keys(APP.DATA.vocabTopics).forEach(topic => {
  APP.DATA.vocabTopics[topic].trim().split("\n").forEach((line, i) => {
    const p = line.split("|"); if (p.length < 5) return;
    APP.DATA.vocab.push({ id: topic.slice(0, 3) + "." + i + "." + p[1].slice(0, 12), topic, art: p[0], de: p[1], pl: p[2] === "-" ? "" : p[2], en: p[3], ex: p[4] });
  });
});
