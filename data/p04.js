// Plattform 4 — Wiederholung Kapitel 10–12 und Prüfungstraining.
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, range } from './kit.js';

const MAIL = 'Liebe Vera, lieber Omar,\n\nab morgen habe ich Urlaub, und in zehn Tagen bin ich wieder da. Ich habe leider noch nicht alles geschafft. Könnt ihr bitte das Angebot für die Firma Holm fertig schreiben? Danach müsst ihr es der Chefin zeigen. Bitte ruft auch Herrn Zeller an: Er braucht einen neuen Termin.\nUnd noch etwas: Paula geht in Rente, und wir haben noch kein Geschenk. Vielleicht ein Buch oder eine Pflanze?\nDie neuen Prospekte sind in der Druckerei. Könnt ihr sie abholen?\n\nVielen Dank und bis bald\nKatrin';
const VERA = 'Hallo Katrin,\n\nwie war es am Meer? Hier war viel los! Das Angebot für Holm ist fertig, und die Chefin findet es sehr gut. Gestern war ich auch bei der Druckerei, aber sie hatte schon geschlossen. Die Prospekte sind also noch dort.\n\nLiebe Grüße\nVera';
const OMAR = 'Hi Katrin,\n\nmit Herrn Zeller habe ich telefoniert. Er kommt jetzt am Donnerstag um 10 Uhr. Für Paula habe ich ein Kochbuch gekauft, denn sie kocht so gern. Aber wir brauchen noch eine Karte. Kannst du eine mitbringen?\n\nBis Montag\nOmar';

const schild = (ort, text, satz) => `${ort}\n\n${text}\n\n→ ${satz}`;

export const p04 = {
  n: 'P4',
  label: 'Plattform 4',
  title: 'Wiederholung und Prüfungstraining',
  goals: 'review Kapitel 10–12 · holiday role plays · the past with zuerst, dann, danach · quiz about Germany, Austria and Switzerland · exam practice: Hören Teil 2, Lesen Teil 3, Schreiben Teil 2',
  tracks: range('ub', 51, 57),
  words: [],
  grammar: [],
  lessons: [
    {
      id: 'p4-l1', title: 'Ein Urlaubstag', sub: 'Role plays: pack, shop, plan, talk', book: 'KB S. 146–147',
      items: [
        mc('KB 1a', 'Situation 1: which sentence fits when you pack together?', '', ['Nehmen wir auch die Regenjacken mit?', 'Haben Sie das auch in Blau?', 'Wie hat dir das Museum gefallen?']),
        ty('KB 1a', 'Situation 1: ask your travel partner', 'Write: What else do we need?', 'Was brauchen wir noch?'),
        ty('KB 1a', 'Situation 1: ask your travel partner', 'Write: Are you taking the guidebook with you? (mitnehmen)', 'Nimmst du den Reiseführer mit?'),
        or('KB 1a', 'Situation 2: buying a souvenir', 'Look, the bag looks great!', 'Schau mal,|die Tasche|sieht|toll|aus!', { extra: ['ausseht'] }),
        ty('KB 1a', 'Situation 2: react', 'Write: No, I don\'t like that. (gefallen)', 'Nein, das gefällt mir nicht.'),
        mc('KB 1a', 'Situation 3: your partner says „Es regnet." What do you suggest?', '', ['Wollen wir ins Museum gehen?', 'Wollen wir am Strand liegen?', 'Wollen wir im Park picknicken?']),
        ty('KB 1a', 'Situation 3: plan the day', 'Write: First we can visit the old town. (zuerst, besichtigen)', ['Zuerst können wir die Altstadt [besichtigen|besuchen].', 'Wir können zuerst die Altstadt [besichtigen|besuchen].']),
        ty('KB 1a', 'Situation 4: in the restaurant, talk about the day', 'Write: How did you like the trip? (der Ausflug, gefallen, du)', 'Wie hat dir der Ausflug gefallen?'),
        or('KB 1b', 'Play the evening dialogue: put it in order', '', 'Wie hat dir die Stadtführung gefallen?|Sie war super. Und wie findest du unser Hotel?|Es ist schön, aber etwas laut.|Stimmt. Was machen wir morgen?|Morgen fahren wir ans Meer, oder?|Gute Idee!'),
      ],
    },
    {
      id: 'p4-l2', title: 'Wortspiele', sub: 'Past, time questions, word groups', book: 'KB S. 148',
      items: [
        cl('KB 2', 'haben or sein?', 'Zuerst ___ ich einen Kaffee getrunken. Dann ___ ich zum Kurs gegangen.', 'habe, bin'),
        cl('KB 2', 'Partizip: anrufen, treffen, essen', 'Zuerst habe ich meine Eltern ___. Danach habe ich Freunde ___. Zum Schluss haben wir Pizza ___.', 'angerufen, getroffen, gegessen'),
        ty('KB 2', 'What did you do yesterday?', 'Write: Later I exchanged a jacket. (später, umtauschen)', 'Später habe ich eine Jacke umgetauscht.'),
        ty('KB 2', 'Report about Lin', 'Then I watched a film. → Dann … Lin', ['Dann hat Lin einen Film [gesehen|angesehen].']),
        ma('KB 3a', 'Find the question for the answer', [['Im Juli.', 'Wann hast du Geburtstag?'], ['Seit zwei Jahren.', 'Seit wann wohnst du hier?'], ['Um sieben Uhr.', 'Wann stehst du auf?'], ['Ab Freitag.', 'Ab wann hast du Urlaub?']]),
        ty('KB 3b', 'Ask (du)', '… – Seit drei Monaten. (Deutsch lernen)', ['Seit wann lernst du Deutsch?', 'Wie lange lernst du schon Deutsch?', 'Wie lange lernst du Deutsch?']),
        ma('KB 4', 'Which topic?', [['die Rezeption', 'Urlaub'], ['die Überstunde', 'Arbeit und Beruf'], ['die Bluse', 'Kleidung'], ['der Flur', 'Wohnung'], ['das Knie', 'Körper']]),
        mc('KB 4', 'Which word does NOT belong to „Stadt"?', '', ['die Salbe', 'die Kirche', 'der Bahnhof', 'die Brücke']),
        mc('KB 4', 'Which word does NOT belong to „Kleidung"?', '', ['der Herd', 'der Rock', 'der Mantel', 'die Mütze']),
      ],
    },
    {
      id: 'p4-l3', title: 'Die Kollegen helfen', sub: 'Three e-mails from the office', book: 'KB S. 149',
      items: [
        mc('KB 5a', 'Who should Vera and Omar phone?', MAIL, ['Herrn Zeller', 'die Chefin', 'Paula']),
        mc('KB 5a', 'What should they pick up?', MAIL, ['die Prospekte', 'eine Pflanze', 'das Angebot']),
        rf('KB 5a', `${MAIL}\n\n→ Vera und Omar sollen ein Geschenk für Paula finden.`, true),
        mc('KB 5b', 'What has Vera already done?', VERA, ['Das Angebot ist fertig.', 'Sie hat die Prospekte abgeholt.', 'Sie hat ein Geschenk gekauft.']),
        mc('KB 5b', 'What has Omar already done?', OMAR, ['Er hat Herrn Zeller angerufen und ein Geschenk gekauft.', 'Er hat eine Karte geschrieben.', 'Er hat Herrn Zeller besucht.']),
        mc('KB 5c', 'Compare the e-mails. What does Katrin still have to do?', `${VERA}\n\n———\n\n${OMAR}`, ['die Prospekte abholen und eine Karte kaufen', 'das Angebot schreiben und Herrn Zeller anrufen', 'mit der Chefin sprechen und ein Buch kaufen']),
        ty('KB 5c', 'Write it down', 'Write: Katrin has to buy a card.', 'Katrin muss [noch |]eine Karte kaufen.'),
      ],
    },
    {
      id: 'p4-l4', title: 'Eine Reise durch D-A-CH', sub: 'Quiz: Germany, Austria, Switzerland', book: 'KB S. 150–151',
      items: [
        ma('KB 6a', 'Which capital?', [['Deutschland', 'Berlin'], ['Österreich', 'Wien'], ['die Schweiz', 'Bern']]),
        ma('KB 6a', 'How many people live there (about)?', [['Deutschland', '83 Millionen'], ['Österreich', '9 Millionen'], ['Liechtenstein', '40.000']]),
        ma('KB 6a', 'Where is it?', [['das Brandenburger Tor', 'in Berlin'], ['die Frauenkirche mit zwei Türmen', 'in München'], ['die Elbphilharmonie', 'in Hamburg'], ['der Prater', 'in Wien']]),
        mc('KB 6a', 'Which two countries are neighbours of Germany?', '', ['Dänemark und Österreich', 'Italien und Polen', 'Spanien und Belgien']),
        ma('KB 6a', 'Where does the dish come from?', [['Rösti', 'aus der Schweiz'], ['Sachertorte', 'aus Österreich'], ['Currywurst', 'aus Deutschland']]),
        mc('KB 6a', 'Which language is NOT an official language in Switzerland?', '', ['Spanisch', 'Italienisch', 'Französisch', 'Rätoromanisch']),
        mc('KB 6a', 'What does the Austrian flag look like?', '', ['rot – weiß – rot', 'schwarz – rot – gold', 'weißes Kreuz auf Rot']),
        mc('KB 6a', 'Which place is NOT in Vienna?', '', ['der Potsdamer Platz', 'der Prater', 'das Schloss Schönbrunn']),
        ty('KB 6c', 'Write your own quiz question (example)', 'Write: Which river flows through Vienna? (durch Wien, fließen)', 'Welcher Fluss fließt durch Wien?', 'Die Antwort: die Donau.'),
        ty('KB 6c', 'Write your own quiz question (example)', 'Write: In which city is the cathedral „Kölner Dom"? (sein)', ['In welcher Stadt ist der Kölner Dom?']),
      ],
    },
    {
      id: 'p4-l5', title: 'Hören Teil 2', sub: 'Exam practice: announcements', book: 'ÜB S. 162',
      items: [
        T('Hören, Teil 2', 'You hear four short announcements, for example at the station, the airport or in a shop. You hear them <b>only once</b>. Read the sentence first, then decide: richtig or falsch?'),
        ma('ÜB 2a', 'Which words mean the same?', [['die Passagiere', 'die Fluggäste'], ['das Flugzeug', 'die Maschine'], ['die Zugreisenden', 'die Fahrgäste'], ['der Speisewagen', 'das Bordrestaurant']]),
        arf('ub/2-51', 'ÜB 2b', 'Die Fluggäste nach Berlin können jetzt in das Flugzeug einsteigen.', true),
        arf('ub/2-52', 'ÜB 2b', 'Die Reisenden können im Bordbistro Getränke kaufen.', false, 'Das Personal kommt zu den Plätzen.'),
        arf('ub/2-53', 'ÜB 3 · 0', 'Herr Huber soll zur Kasse kommen.', true),
        arf('ub/2-54', 'ÜB 3 · 1', 'Der Zug nach Hannover fährt auf Gleis 3 ein.', true),
        arf('ub/2-55', 'ÜB 3 · 2', 'Die Touristen haben jetzt eine Stunde Pause.', false),
        arf('ub/2-56', 'ÜB 3 · 3', 'Herr Glaser soll schnell zum Ausgang kommen.', true),
        arf('ub/2-57', 'ÜB 3 · 4', 'Alles für den Schwimmsport ist heute im zweiten Stock billiger.', false, 'Die Abteilung ist im dritten Stock.'),
      ],
    },
    {
      id: 'p4-l6', title: 'Lesen Teil 3', sub: 'Exam practice: signs and notices', book: 'ÜB S. 163–164',
      items: [
        T('Lesen, Teil 3', 'You read five signs or notices, each with one sentence. Read the sentence first: what information do you need? The text usually says it <b>in other words</b>.'),
        rf('ÜB 5', schild('An einer Bäckerei', 'Unsere Öffnungszeiten:\nMontag bis Samstag 6–18 Uhr\nSonntag 8–11 Uhr', 'Es ist Sonntag, zehn Uhr. Sie können hier Brot kaufen.'), true),
        rf('ÜB 5', schild('An der Bibliothek', 'Heute, am 3. Mai, geschlossen: Betriebsausflug!\nAb morgen sind wir wieder für Sie da.', 'Sie können heute Bücher ausleihen.'), false),
        rf('ÜB 6', schild('Am Bahnhof', 'Infopunkt\nFahrpläne, Tickets, Hotelauskunft\ntäglich 7–21 Uhr', 'Es ist Samstag, 20 Uhr. Sie bekommen hier eine Fahrkarte.'), true),
        rf('ÜB 6', schild('An der Haltestelle', 'Straßenbahn 4\nBaustelle! Von 21 bis 5 Uhr fährt die Bahn nicht zum Zoo.', 'Sie können um 23 Uhr mit der Linie 4 zum Zoo fahren.'), false),
        rf('ÜB 6', schild('Im Sprachcafé', 'Jeden Freitag Spieleabend!\nBringt eure Lieblingsspiele mit. Der Eintritt ist frei, Getränke könnt ihr kaufen.', 'Sie müssen für den Spieleabend Eintritt bezahlen.'), false),
        rf('ÜB 6', schild('Im Schwimmbad', 'Unser Trainer Emil hat Urlaub. Den Schwimmkurs macht in dieser Woche Jana.', 'Der Schwimmkurs findet diese Woche statt.'), true),
        rf('ÜB 6', schild('Am Restaurant', 'Neu: Mittagsmenü!\nMontag bis Freitag 11.30–14.30 Uhr\nam Wochenende nur Abendkarte', 'Am Samstag können Sie hier das Mittagsmenü essen.'), false),
        rf('ÜB 6', schild('Am Autohaus', 'Sonntag: Tag der offenen Tür\nSehen Sie sich unsere neuen Autos an und fragen Sie unser Team.\nKein Verkauf!', 'Sie können am Sonntag ein Auto kaufen.'), false),
      ],
    },
    {
      id: 'p4-l7', title: 'Schreiben Teil 2', sub: 'Exam practice: a short message', book: 'ÜB S. 165',
      items: [
        T('Schreiben, Teil 2', 'You write a short e-mail or letter (about 30 words) with <b>three points</b>. Write one or two sentences for every point.<br>Learn the frame by heart: <i>Liebe … / Lieber …, – Viele Grüße</i>.<br>At the end check: greeting? all three points? verb endings and word order?'),
        ma('ÜB 8', 'You passed your exam and invite your friend Ali. Which sentence answers which point?', [['Warum schreiben Sie?', 'Ich habe meine Prüfung geschafft und möchte feiern.'], ['Party: Wann?', 'Kommst du am Freitag um 19 Uhr?'], ['Mitbringen?', 'Kannst du bitte Musik mitbringen?']]),
        or('ÜB 9', 'You want to go on a trip on Saturday and invite your friend Nele. Put the e-mail in order', '• Why are you writing?\n• Trip: where to?\n• Meeting point?', 'Liebe Nele,|am Samstag möchte ich einen Ausflug machen. Hast du Lust?|Ich fahre an den Bodensee, denn dort kann man gut baden.|Treffen wir uns um 9 Uhr am Bahnhof?|Viele Grüße|Tim'),
        ty('ÜB 9', 'Now write it yourself: the first point', 'Write: On Sunday I would like to go on a trip. (einen Ausflug machen)', ['Am Sonntag möchte ich [gern |]einen Ausflug machen.', 'Ich möchte am Sonntag [gern |]einen Ausflug machen.']),
        ty('ÜB 9', 'Now write it yourself: the second point', 'Write: We can go to the mountains. (fahren)', ['Wir können in die Berge fahren.']),
        ty('ÜB 9', 'Now write it yourself: the third point', 'Write: Shall we meet at 10 o\'clock at the station? (sollen)', ['Sollen wir uns um [zehn|10] Uhr am Bahnhof treffen?', 'Sollen wir uns am Bahnhof um [zehn|10] Uhr treffen?', 'Treffen wir uns um [zehn|10] Uhr am Bahnhof?']),
      ],
    },
    {
      id: 'p4-test', kind: 'test', title: 'Test Plattform 4', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Choose', '___ Hose gefällt dir? – Die blaue.', ['Welche', 'Welcher', 'Welches']),
        mc('', 'Choose', 'Der Mantel gefällt ___ gut. (ich)', ['mir', 'mich', 'ich']),
        mc('', 'Choose', 'Wir ___ gestern im Kaufhaus.', ['waren', 'hatten', 'war']),
        mc('', 'Choose', '___ du schon mal in Wien gewesen?', ['Bist', 'Hast', 'Warst']),
        mc('', 'Choose', 'Ich komme später, ___ der Bus hat Verspätung.', ['denn', 'oder', 'aber']),
        mc('', 'Choose', 'Nach ___ Arbeit gehe ich einkaufen.', ['der', 'die', 'dem']),
        mc('', 'Choose', '___ hast du im Urlaub kennengelernt? – Einen Musiker.', ['Wen', 'Wer', 'Wem']),
        mc('', 'Choose', 'Hier ___ man nicht rauchen.', ['darf', 'dürfen', 'darfst']),
        mc('', 'Choose', 'Seit ___ Woche habe ich eine neue Stelle.', ['einer', 'eine', 'einem']),
        cl('', 'Partizip (verkaufen)', 'Er hat sein Auto ___.', 'verkauft'),
        cl('', 'Partizip (anprobieren)', 'Ich habe drei Jacken ___.', 'anprobiert'),
        cl('', 'Partizip (aufstehen)', 'Heute bin ich spät ___.', 'aufgestanden'),
        cl('', 'Partizip (studieren)', 'Sie hat in Graz ___.', 'studiert'),
        cl('', 'Perfekt (fahren)', 'Im Sommer ___ wir ans Meer ___.', 'sind, gefahren'),
        cl('', 'Complete (umsteigen)', 'Sie müssen in Ulm ___.', 'umsteigen'),
        ty('', 'Ask in the shop', 'Write: Where can I find the shoes? (finden)', ['Wo finde ich [die |]Schuhe?', 'Wo kann ich [die |]Schuhe finden?']),
        ty('', 'On the phone', 'Write: Could I speak to Mrs Lang, please? (Könnte ich …)', ['Könnte ich [bitte |]Frau Lang sprechen[, bitte|]?', 'Könnte ich [bitte |]mit Frau Lang sprechen[, bitte|]?']),
        ty('', 'Translate', 'It is raining.', 'Es regnet.'),
        ty('', 'Article and plural', 'dress', 'das Kleid, die Kleider'),
        ty('', 'Article and plural', 'flight', 'der Flug, die Flüge'),
        or('', 'Build the sentence', 'First I had breakfast.', 'Zuerst|habe|ich|gefrühstückt.', { extra: ['bin'] }),
        or('', 'Build the sentence', 'In summer you can swim there.', 'Im Sommer|kann|man|dort|schwimmen.', { extra: ['können'] }),
      ],
    },
  ],
};
