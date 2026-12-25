// Probeprüfung A1 — a complete mock exam in the format of the Goethe / telc A1 exam (Start Deutsch 1).
// Hören uses the device's German voice. All texts are original.
import { T, mc, rf, ty, cl, or, sp } from './kit.js';

// listening tasks: the text is only spoken and appears nowhere on screen
const hm = (q, say, opts, tip) => ({ t: 'mc', q, say, opts, a: 0, ...(tip ? { tip } : {}) });
const hr = (prompt, say, right, tip) => ({ t: 'mc', q: 'Richtig oder falsch?', prompt, say, opts: ['richtig', 'falsch'], a: right ? 0 : 1, ...(tip ? { tip } : {}) });

const BRIEF1 = 'Liebe Samira,\n\nich bin jetzt seit drei Wochen in Dresden. Die Arbeit im Krankenhaus ist interessant, und die Kollegen sind nett. Leider habe ich noch keine Wohnung. Im Moment wohne ich bei meiner Cousine. Am Wochenende habe ich frei und sehe zwei Wohnungen an. Kannst du mich im Oktober besuchen? Dann habe ich eine Woche Urlaub.\n\nViele Grüße\nDaria';
const BRIEF2 = 'Hallo Jens,\n\nich habe zwei Karten für das Fußballspiel am Samstag. Mein Bruder kann nicht mitkommen, denn er muss arbeiten. Hast du Lust? Das Spiel beginnt um halb vier. Wir können uns um drei vor dem Stadion treffen. Du musst nichts bezahlen, die Karten sind ein Geschenk von meinem Chef. Bitte ruf mich bis morgen Abend an.\n\nBis dann\nMilan';

const anzeigen = (frage, a, b) => `${frage}\n\na · ${a}\n\nb · ${b}`;
const schild = (ort, text, satz) => `${ort}\n\n${text}\n\n→ ${satz}`;
const FORM = 'Ihre Freundin Rosa Delgado kommt aus Málaga. Sie ist am 14. Juni 1998 geboren und möchte ab September einen Tanzkurs am Abend machen. Sie wohnt in der Gartenstraße 27 in 50667 Köln und zahlt mit Karte.\n\nHelfen Sie Rosa und füllen Sie das Formular aus.';

export const exam = {
  n: 'A1',
  label: 'Probeprüfung A1',
  title: 'Probeprüfung A1',
  goals: 'a complete mock exam like the real A1 exam: Hören (about 20 min) · Lesen (25 min) · Schreiben (20 min) · Sprechen (15 min) · you pass with 60%',
  tracks: [],
  words: [],
  grammar: [],
  lessons: [
    {
      id: 'a1-hoeren', kind: 'test', title: 'Hören', sub: '15 tasks · about 20 minutes', book: '',
      items: [
        T('Hören, Teil 1', 'You hear six short conversations. Listen <b>twice</b> and choose the right answer. The text starts by itself; tap the button to hear it again.'),
        hm('Was kostet der Pullover?', 'Entschuldigung, was kostet der Pullover hier? – Der blaue? Der kostet neunundvierzig Euro. – Und der graue? – Der ist im Angebot, nur neunundzwanzig. – Gut, dann nehme ich den grauen.', ['29 Euro', '49 Euro', '39 Euro']),
        hm('Wann treffen sich die Freunde?', 'Gehen wir am Freitag ins Kino? – Am Freitag kann ich nicht, da arbeite ich. Und am Samstag? – Samstag ist gut. Der Film beginnt um acht. – Dann treffen wir uns um halb acht vor dem Kino.', ['um 19.30 Uhr', 'um 20.00 Uhr', 'um 20.30 Uhr']),
        hm('Was isst die Frau?', 'Was möchten Sie essen? – Haben Sie heute Fisch? – Tut mir leid, Fisch ist aus. Wir haben noch Schnitzel und Gemüsesuppe. – Ich esse kein Fleisch. Dann nehme ich die Suppe, bitte.', ['Suppe', 'Fisch', 'Schnitzel']),
        hm('Wie kommt der Mann zum Museum?', 'Entschuldigung, wie komme ich zum Stadtmuseum? Kann ich zu Fuß gehen? – Das ist zu weit. Nehmen Sie den Bus Nummer sieben. – Fährt auch die U-Bahn? – Heute leider nicht. – Gut, dann nehme ich den Bus.', ['mit dem Bus', 'mit der U-Bahn', 'zu Fuß']),
        hm('Welche Zimmernummer hat Herr Albers?', 'Guten Tag, ich möchte zu Herrn Albers. Ist er in Zimmer zweihundertdreizehn? – Nein, da ist jetzt Frau Kern. Herr Albers sitzt in Zimmer dreihundertzwölf. – Vielen Dank.', ['312', '213', '321']),
        hm('Was hat das Kind?', 'Praxis Doktor Wolf, guten Morgen. – Guten Morgen, mein Sohn ist krank. – Hat er Fieber? – Nein, Fieber hat er nicht, und der Hals ist auch in Ordnung. Aber er hat starke Bauchschmerzen. – Dann kommen Sie bitte um elf.', ['Bauchschmerzen', 'Fieber', 'Halsschmerzen']),
        T('Hören, Teil 2', 'You hear four announcements. In the exam you hear them <b>only once</b>, so try not to tap again. Richtig or falsch?'),
        hr('Die Fahrgäste nach Bremen sollen zu Gleis 9 gehen.', 'Achtung, eine Information für die Reisenden nach Bremen: Ihr Zug fährt heute nicht von Gleis vier ab, sondern von Gleis neun. Ich wiederhole: nach Bremen heute von Gleis neun.', true),
        hr('Das Geschäft schließt in einer Stunde.', 'Liebe Kundinnen und Kunden, es ist jetzt zehn Minuten vor acht. Wir schließen in zehn Minuten. Bitte gehen Sie zur Kasse. Vielen Dank für Ihren Einkauf und einen schönen Abend.', false),
        hr('Frau Sommer soll zur Information kommen.', 'Frau Sommer, angekommen aus Madrid, bitte kommen Sie zur Information in Halle B. Ihre Familie wartet dort auf Sie. Frau Sommer bitte zur Information.', true),
        hr('Die Gäste können jetzt im Bus essen.', 'Meine Damen und Herren, wir machen jetzt eine Pause. Sie können im Restaurant hier auf der rechten Seite etwas essen. Bitte seien Sie in vierzig Minuten wieder am Bus.', false),
        T('Hören, Teil 3', 'You hear five messages on the phone. Listen <b>twice</b> and choose the right answer.'),
        hm('Wo wartet Lisa?', 'Hallo Karim, hier ist Lisa. Ich bin schon da, aber das Café hat heute zu. Vor dem Bahnhof ist es mir zu kalt. Ich warte jetzt in der Buchhandlung auf dich. Bis gleich!', ['in der Buchhandlung', 'im Café', 'vor dem Bahnhof']),
        hm('Wann ist der neue Termin?', 'Guten Tag Frau Novak, hier ist die Zahnarztpraxis Berger. Ihr Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um neun Uhr kommen? Am Mittwoch haben wir geschlossen. Auf Wiederhören.', ['am Donnerstag', 'am Dienstag', 'am Mittwoch']),
        hm('Was soll Paul mitbringen?', 'Hi Paul, hier ist Aylin. Ich freue mich auf heute Abend. Kuchen haben wir genug, und Getränke hat Tom gekauft. Aber wir haben keine Stühle! Kannst du bitte vier Stühle mitbringen? Danke!', ['Stühle', 'Getränke', 'Kuchen']),
        hm('Welche Nummer soll man anrufen?', 'Hier ist die Autowerkstatt Lang. Ihr Auto ist fertig. Sie können es bis achtzehn Uhr abholen. Haben Sie Fragen? Dann rufen Sie bitte an: sechs, sieben, drei, null, neun. Vielen Dank.', ['6 73 09', '6 37 09', '6 73 90']),
        hm('Warum kommt Frau Peters nicht?', 'Guten Morgen Herr Adam, hier ist Peters. Ich kann heute leider nicht ins Büro kommen. Nein, ich bin nicht krank, aber meine Tochter hat Fieber, und ich muss mit ihr zum Arzt. Morgen bin ich wieder da.', ['Ihr Kind ist krank.', 'Sie ist krank.', 'Sie hat Urlaub.']),
      ],
    },
    {
      id: 'a1-lesen', kind: 'test', title: 'Lesen', sub: '15 tasks · 25 minutes', book: '',
      items: [
        T('Lesen, Teil 1', 'You read two short letters or e-mails and decide about five sentences: richtig or falsch?'),
        rf('', `${BRIEF1}\n\n→ Daria arbeitet in einem Krankenhaus.`, true),
        rf('', `${BRIEF1}\n\n→ Daria hat eine Wohnung gefunden.`, false),
        rf('', `${BRIEF2}\n\n→ Milan geht mit seinem Bruder zum Fußballspiel.`, false),
        rf('', `${BRIEF2}\n\n→ Das Spiel beginnt um 15.30 Uhr.`, true),
        rf('', `${BRIEF2}\n\n→ Jens muss seine Karte bezahlen.`, false),
        T('Lesen, Teil 2', 'You read five situations with two advertisements each. Where do you find the information: a or b?'),
        mc('', 'a oder b?', anzeigen('Sie möchten am Sonntagabend mit der Bahn von Köln nach Paris fahren und suchen eine Verbindung.', 'www.bahnreisen.example – Fahrpläne und Tickets für Züge in ganz Europa', 'www.koeln-mobil.example – Busse und Straßenbahnen in Köln: alle Linien, alle Zeiten'), ['a', 'b']),
        mc('', 'a oder b?', anzeigen('Sie suchen für Ihre Familie eine Wohnung mit Garten.', 'Zentral wohnen! Kleine Apartments für Studenten, 20–25 m², möbliert', 'Haus Lindenhof: 4 Zimmer, Küche, Bad, große Terrasse und Garten, Kinder willkommen'), ['b', 'a']),
        mc('', 'a oder b?', anzeigen('Sie möchten abends Deutsch lernen. Am Tag arbeiten Sie.', 'Sprachschule Punkt: Deutsch intensiv, Mo–Fr 9–12.30 Uhr', 'Deutsch nach der Arbeit: Di und Do 18.30–20 Uhr, alle Niveaus'), ['b', 'a']),
        mc('', 'a oder b?', anzeigen('Ihr Computer ist kaputt. Sie brauchen Hilfe zu Hause.', 'PC-Doktor: Wir kommen zu Ihnen und reparieren Laptop, Drucker und WLAN.', 'Computer-Markt: Neue Geräte zu kleinen Preisen! Jetzt in der Bahnhofstraße.'), ['a', 'b']),
        mc('', 'a oder b?', anzeigen('Sie möchten wissen: Wie wird das Wetter morgen in Hamburg?', 'www.hamburg-erleben.example – Stadtführungen, Hafen, Musicals, Hotels', 'www.wolken-und-sonne.example – Vorhersage für alle Städte, heute und in den nächsten Tagen'), ['b', 'a']),
        T('Lesen, Teil 3', 'You read five signs or notices. Richtig or falsch?'),
        rf('', schild('An der Tür der Arztpraxis', 'Die Praxis ist vom 1. bis 14. August geschlossen.\nVertretung: Dr. Yilmaz, Marktplatz 3', 'Am 10. August können Sie zu Dr. Yilmaz gehen.'), true),
        rf('', schild('Im Supermarkt', 'Bitte keine Hunde!', 'Sie dürfen Ihren Hund mitnehmen.'), false),
        rf('', schild('In der Sprachschule', 'Frau Weber ist krank. Der Kurs B findet heute nicht statt.\nNächster Termin: Mittwoch, 18 Uhr', 'Heute haben Sie bei Frau Weber keinen Unterricht.'), true),
        rf('', schild('Im Hotel', 'Frühstück: 7–10 Uhr, am Wochenende bis 11 Uhr\nim Restaurant, 1. Stock', 'Am Samstag können Sie um halb elf frühstücken.'), true),
        rf('', schild('Im Bus', 'Tickets bekommen Sie nur am Automaten oder online, nicht beim Fahrer.', 'Sie können beim Busfahrer eine Fahrkarte kaufen.'), false),
      ],
    },
    {
      id: 'a1-schreiben', kind: 'test', title: 'Schreiben', sub: 'A form and a short message · 20 minutes', book: '',
      items: [
        T('Schreiben, Teil 1', 'You help a friend and fill in <b>five gaps</b> in a form. Spelling counts.'),
        ty('', 'Formular: Familienname', FORM, 'Delgado'),
        ty('', 'Formular: Geburtsdatum', FORM, ['14.06.1998', '14.6.1998', '14.06.98', '14.6.98', '14. Juni 1998']),
        ty('', 'Formular: Postleitzahl, Wohnort', FORM, ['50667 Köln', '50667, Köln']),
        ty('', 'Formular: Kurs', FORM, ['Tanzkurs', 'Tanzen', 'Tanz', 'der Tanzkurs']),
        ty('', 'Formular: Zahlung (bar / mit Karte)', FORM, ['mit Karte', 'Karte']),
        T('Schreiben, Teil 2', 'You write about <b>30 words</b> with a greeting, three points and a closing.<br><br>Task: You want to visit Hamburg in July. Write to the tourist information:<br>• Why are you writing?<br>• Information about sights?<br>• Hotel addresses?<br><br>Write your own text on paper first. Then do the next tasks and compare.'),
        mc('', 'How do you begin an e-mail to an office?', '', ['Sehr geehrte Damen und Herren,', 'Hallo Leute,', 'Lieber Freund,']),
        ty('', 'Point 1', 'Write: I am coming to Hamburg in July. (kommen)', ['Ich komme im Juli nach Hamburg.', 'Im Juli komme ich nach Hamburg.']),
        ty('', 'Point 2', 'Write: Can you please send me information? (Sie, Informationen, schicken)', ['Können Sie mir bitte Informationen schicken?', 'Könnten Sie mir bitte Informationen schicken?', 'Können Sie mir Informationen schicken, bitte?']),
        ty('', 'Point 3', 'Write: I also need addresses of hotels. (Adressen von Hotels)', ['Ich brauche auch Adressen von Hotels.', 'Ich brauche auch [die |]Hoteladressen.']),
        or('', 'Your model letter: put it in order', '', 'Sehr geehrte Damen und Herren,|im Juli komme ich für eine Woche nach Hamburg.|Was kann man dort besichtigen? Können Sie mir bitte Informationen schicken?|Ich brauche auch Adressen von Hotels.|Vielen Dank im Voraus.|Mit freundlichen Grüßen'),
      ],
    },
    {
      id: 'a1-sprechen', kind: 'test', title: 'Sprechen', sub: 'Introduce yourself, ask, request · 15 minutes', book: '',
      items: [
        T('Sprechen, Teil 1', 'You introduce yourself. You see these words: <b>Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?</b><br>Then you spell a word and say a number.<br><br>Example: <i>Ich heiße Rosa Delgado. Ich bin 28 Jahre alt. Ich komme aus Spanien und wohne in Köln. Ich spreche Spanisch, Englisch und ein bisschen Deutsch. Ich bin Köchin. Mein Hobby ist Tanzen.</i><br><br>Say your own introduction aloud now.'),
        sp('', 'Introduce yourself: say the sentence', 'Ich komme aus Indien und wohne in Deutschland.'),
        sp('', 'Introduce yourself: say the sentence', 'Ich spreche Englisch und ein bisschen Deutsch.'),
        mc('', 'The examiner says: „Buchstabieren Sie bitte." What do you do?', '', ['You say the letters: K-Ö-L-N.', 'You say your number.', 'You repeat the sentence.']),
        T('Sprechen, Teil 2', 'You draw a card with a <b>topic</b> and a <b>word</b>, ask your partner a question and answer theirs.<br><br>Topic „Essen und Trinken", word „Frühstück": <i>Was isst du gern zum Frühstück? – Ich esse gern Brot mit Käse.</i>'),
        ty('', 'Thema: Essen und Trinken · Wort: Sonntag', 'Ask: What do you eat on Sunday? (du)', 'Was isst du am Sonntag?'),
        ty('', 'Thema: Einkaufen · Wort: Brot', 'Ask: Where do you buy bread? (du)', ['Wo kaufst du [das |dein |]Brot?']),
        mc('', 'Thema: Einkaufen · Wort: Kleidung. Which question fits?', '', ['Wo kaufst du deine Kleidung?', 'Welche Farbe hat dein Auto?', 'Was isst du am Abend?']),
        mc('', 'What is a good answer?', 'Wie oft gehst du einkaufen?', ['Zweimal in der Woche.', 'Im Supermarkt.', 'Seit zwei Jahren.']),
        T('Sprechen, Teil 3', 'You draw a card with a <b>picture</b> and make a request. Your partner reacts.<br><br>Card with a window: <i>Können Sie bitte das Fenster öffnen? – Ja, natürlich.</i>'),
        ty('', 'Karte: ein Glas Wasser', 'Ask politely: Could you give me a glass of water, please? (Sie, geben)', ['[Können|Könnten] Sie mir bitte ein Glas Wasser geben?', 'Geben Sie mir bitte ein Glas Wasser!']),
        ty('', 'Karte: ein Stift', 'Ask politely: Can I have your pen, please? (der Stift, Ihr)', ['Kann ich bitte Ihren Stift haben?', 'Kann ich Ihren Stift haben, bitte?', 'Könnte ich bitte Ihren Stift haben?']),
        mc('', 'What is a good reaction?', 'Können Sie bitte das Licht ausmachen?', ['Ja, gern.', 'Ja, ich bin das Licht.', 'Nein, danke, ich habe schon.']),
        sp('', 'Say the request', 'Können Sie mir bitte helfen?'),
      ],
    },
  ],
};
