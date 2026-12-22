// Kapitel 7 — Arbeitsalltag
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
// Answers may hold alternatives in brackets: "[Zuerst|Erst] fahre ich …" (see js/compare.js).

const T = (title, html) => ({ t: 'info', title, html });
const RF = (ref, prompt, right, tip) => ({ ref, t: 'mc', q: 'Richtig oder falsch?', prompt, opts: ['richtig', 'falsch'], a: right ? 0 : 1, ...(tip ? { tip } : {}) });

const BLOG = 'Mein Praktikum in Graz\nEndlich bin ich in Graz! Ich mache drei Monate ein Praktikum bei einer Reisefirma. Das Büro ist klein, aber die Kollegen sind sehr nett. Ich muss schon um acht Uhr da sein – das ist schwer für mich!\nAm Vormittag haben wir oft Besprechungen. Die finde ich langweilig. Danach telefoniere ich mit Kunden. Das macht Spaß, aber ich mache noch viele Fehler. Meine Chefin korrigiert meine Mails und erklärt alles.\nMittags essen wir zusammen oder ich gehe allein in den Park. Am Abend lerne ich Deutsch. Ich möchte gern noch lange bleiben!\nMateo';

const CLUB = 'Deutsch-Polnischer Club · Hafenstraße 12 · 24103 Kiel\n\nHerrn\nOskar Lange\nBergweg 4\n24105 Kiel\n\n3. April\n\nEinladung zum Frühlingsfest\n\nLieber Herr Lange,\nherzlich willkommen im Club! Wir treffen uns jeden Donnerstag um 19 Uhr im Café Luna. Wir sprechen Deutsch und Polnisch, sehen Serien oder singen Lieder. Neue Mitglieder können auch eine kurze Präsentation machen.\nAm 28. April feiern wir unser Frühlingsfest im Stadtpark. Es gibt Spezialitäten aus Polen und ab 20 Uhr spielt eine Musikgruppe.\nViele Grüße\nEwa Nowak';

const TALK = 'Im Aufzug, in der Küche oder im Bus: Man trifft Kollegen und will kurz reden. Aber worüber? Das Wetter geht immer. Auch das Wochenende, der Urlaub, Sport, Filme und Serien sind gute Themen. Nach den Kindern kann man auch fragen, aber bitte nicht zu persönlich. Über Geld, Politik, Religion und Krankheiten sprechen die meisten Leute im Büro nicht gern. Und: Bitte nicht schlecht über andere Kollegen reden!';

export const ch07 = {
  n: 7,
  title: 'Arbeitsalltag',
  goals: 'understand a blog post · write about daily work · mit + dative · say where you are going, where you are and where you come from · describe steps at the computer · understand and answer letters · make small talk',
  tracks: [...Array.from({ length: 11 }, (_, i) => `kb/2-${String(i + 1).padStart(2, '0')}.mp3`),
           ...Array.from({ length: 11 }, (_, i) => `ub/2-${String(i + 1).padStart(2, '0')}.mp3`)],

  words: [
    { id: 'c7w01', de: 'der Arbeitsalltag (Sg.)', en: 'daily working life' },
    { id: 'c7w02', de: 'das Paket', pl: 'die Pakete', en: 'parcel' },
    { id: 'c7w03', de: 'an·nehmen (er nimmt an)', en: 'to accept, take in (a parcel)' },
    { id: 'c7w04', de: 'mit·nehmen (er nimmt mit)', en: 'to take along' },
    { id: 'c7w05', de: 'der Nachbar / die Nachbarin', pl: 'die Nachbarn / die Nachbarinnen', en: 'neighbour' },
    { id: 'c7w06', de: 'doch (Haben Sie keinen Zucker? – Doch.)', en: 'yes, I do (answer to a negative question)' },
    { id: 'c7w07', de: 'Alles klar.', en: 'All right. / Got it.' },
    { id: 'c7w08', de: 'Bis dann!', en: 'See you then!' },
    { id: 'c7w09', de: 'später', en: 'later' },
    { id: 'c7w10', de: 'das Praktikum', pl: 'die Praktika', en: 'internship' },
    { id: 'c7w11', de: 'der Blog', pl: 'die Blogs', en: 'blog' },
    { id: 'c7w12', de: 'der Mitarbeiter / die Mitarbeiterin', pl: 'die Mitarbeiter / die Mitarbeiterinnen', en: 'employee, member of staff' },
    { id: 'c7w13', de: 'der Hausmeister', pl: 'die Hausmeister', en: 'caretaker' },
    { id: 'c7w14', de: 'die Pause', pl: 'die Pausen', en: 'break' },
    { id: 'c7w15', de: 'erklären', en: 'to explain' },
    { id: 'c7w16', de: 'der Fehler', pl: 'die Fehler', en: 'mistake' },
    { id: 'c7w17', de: 'korrigieren', en: 'to correct' },
    { id: 'c7w18', de: 'bedeuten (Was bedeutet das?)', en: 'to mean' },
    { id: 'c7w19', de: 'bleiben', en: 'to stay' },
    { id: 'c7w20', de: 'das Leben', pl: 'die Leben', en: 'life' },
    { id: 'c7w21', de: 'anders', en: 'different' },
    { id: 'c7w22', de: 'leicht / schwer', en: 'easy / difficult' },
    { id: 'c7w23', de: 'endlich', en: 'finally, at last' },
    { id: 'c7w24', de: 'gar nicht', en: 'not at all' },
    { id: 'c7w25', de: 'der Urlaub', pl: 'die Urlaube', en: 'holiday, leave' },
    { id: 'c7w26', de: 'eigentlich', en: 'actually' },
    { id: 'c7w27', de: 'wohin?', en: 'where to?' },
    { id: 'c7w28', de: 'nach Hause (gehen)', en: '(to go) home' },
    { id: 'c7w29', de: 'zu (Ich gehe zum Chef.)', en: 'to (a person or place)' },
    { id: 'c7w30', de: 'der Bäcker', pl: 'die Bäcker', en: 'baker' },
    { id: 'c7w31', de: 'der Zahnarzt / die Zahnärztin', pl: 'die Zahnärzte / die Zahnärztinnen', en: 'dentist' },
    { id: 'c7w32', de: 'der Bericht', pl: 'die Berichte', en: 'report' },
    { id: 'c7w33', de: 'die Präsentation', pl: 'die Präsentationen', en: 'presentation' },
    { id: 'c7w34', de: 'dauern', en: 'to last, take (time)' },
    { id: 'c7w35', de: 'die Bank', pl: 'die Banken', en: 'bank' },
    { id: 'c7w36', de: 'der Automat', pl: 'die Automaten', en: 'machine (cash, ticket …)' },
    { id: 'c7w37', de: 'holen (Geld holen)', en: 'to fetch, get' },
    { id: 'c7w38', de: 'das Konto', pl: 'die Konten', en: 'account' },
    { id: 'c7w39', de: 'die Kontonummer', pl: 'die Kontonummern', en: 'account number' },
    { id: 'c7w40', de: 'überweisen', en: 'to transfer (money)' },
    { id: 'c7w41', de: 'die Kreditkarte', pl: 'die Kreditkarten', en: 'credit card' },
    { id: 'c7w42', de: 'bar (bar zahlen)', en: 'in cash' },
    { id: 'c7w43', de: 'die Post (Sg.)', en: 'post office; post, mail' },
    { id: 'c7w44', de: 'die Medien (Pl.)', en: 'media' },
    { id: 'c7w45', de: 'hoch·fahren (er fährt hoch)', en: 'to start up (a computer)' },
    { id: 'c7w46', de: 'an·machen / aus·machen', en: 'to switch on / to switch off' },
    { id: 'c7w47', de: 'die Datei', pl: 'die Dateien', en: 'file' },
    { id: 'c7w48', de: 'öffnen', en: 'to open' },
    { id: 'c7w49', de: 'speichern', en: 'to save' },
    { id: 'c7w50', de: 'drucken', en: 'to print' },
    { id: 'c7w51', de: 'der Drucker', pl: 'die Drucker', en: 'printer' },
    { id: 'c7w52', de: 'das Passwort', pl: 'die Passwörter', en: 'password' },
    { id: 'c7w53', de: 'ein·geben (er gibt ein)', en: 'to enter, type in' },
    { id: 'c7w54', de: 'der Akku', pl: 'die Akkus', en: 'battery (rechargeable)' },
    { id: 'c7w55', de: 'leer', en: 'empty' },
    { id: 'c7w56', de: 'das WLAN (Sg.)', en: 'Wi-Fi' },
    { id: 'c7w57', de: 'das Netz (Ich habe kein Netz.)', en: 'network, signal' },
    { id: 'c7w58', de: 'offline', en: 'offline' },
    { id: 'c7w59', de: 'verwenden', en: 'to use' },
    { id: 'c7w60', de: 'das Mitglied', pl: 'die Mitglieder', en: 'member' },
    { id: 'c7w61', de: 'kennen·lernen (er lernt kennen)', en: 'to get to know, to meet' },
    { id: 'c7w62', de: 'der Kontakt', pl: 'die Kontakte', en: 'contact' },
    { id: 'c7w63', de: 'das Lied', pl: 'die Lieder', en: 'song' },
    { id: 'c7w64', de: 'die Musikgruppe', pl: 'die Musikgruppen', en: 'music group' },
    { id: 'c7w65', de: 'die Spezialität', pl: 'die Spezialitäten', en: 'speciality' },
    { id: 'c7w66', de: 'diskutieren', en: 'to discuss' },
    { id: 'c7w67', de: 'das Sprachinstitut', pl: 'die Sprachinstitute', en: 'language institute' },
    { id: 'c7w68', de: 'der/die Erwachsene', pl: 'die Erwachsenen', en: 'adult' },
    { id: 'c7w69', de: 'der Brief', pl: 'die Briefe', en: 'letter' },
    { id: 'c7w70', de: 'der Absender', pl: 'die Absender', en: 'sender' },
    { id: 'c7w71', de: 'der Empfänger', pl: 'die Empfänger', en: 'recipient' },
    { id: 'c7w72', de: 'die Unterschrift', pl: 'die Unterschriften', en: 'signature' },
    { id: 'c7w73', de: 'Sehr geehrte Damen und Herren,', en: 'Dear Sir or Madam,' },
    { id: 'c7w74', de: 'Mit freundlichen Grüßen', en: 'Yours sincerely / Kind regards' },
    { id: 'c7w75', de: 'an (ein Brief an Frau Müller)', en: 'to (a letter to …)' },
    { id: 'c7w76', de: 'der Small Talk', en: 'small talk' },
    { id: 'c7w77', de: 'reden', en: 'to talk' },
    { id: 'c7w78', de: 'interessieren', en: 'to interest' },
    { id: 'c7w79', de: 'denken', en: 'to think' },
    { id: 'c7w80', de: 'aktuell / neutral', en: 'current / neutral' },
    { id: 'c7w81', de: 'der Aufzug', pl: 'die Aufzüge', en: 'lift, elevator' },
    { id: 'c7w82', de: 'die Politik / die Religion', en: 'politics / religion' },
    { id: 'c7w83', de: 'die Serie', pl: 'die Serien', en: 'series' },
    { id: 'c7w84', de: 'die meisten (Leute)', en: 'most (people)' },
    { id: 'c7w85', de: 'beliebt', en: 'popular' },
    { id: 'c7w86', de: 'langweilig', en: 'boring' },
    { id: 'c7w87', de: 'heiß', en: 'hot' },
    { id: 'c7w88', de: 'schrecklich', en: 'terrible, awful' },
    { id: 'c7w89', de: 'gestern', en: 'yesterday' },
    { id: 'c7w90', de: '…, oder?', en: '…, isn\'t it? / right?' },
    { id: 'c7w91', de: 'So ein Zufall!', en: 'What a coincidence!' },
  ],

  grammar: [
    { title: 'Joining sentences: und, oder, aber', html: `
      <table><tr><th>sentence 1</th><th></th><th>sentence 2</th></tr>
      <tr><td>Ich bin in Graz</td><td><b>und</b></td><td>ich mache ein Praktikum.</td></tr>
      <tr><td>Wir essen zusammen</td><td><b>oder</b></td><td>ich gehe in den Park.</td></tr>
      <tr><td>Das Büro ist klein,</td><td><b>aber</b></td><td>die Kollegen sind nett.</td></tr></table>
      The word order does not change: after und / oder / aber comes a normal sentence with the verb in position 2.<br>
      Same subject? You can leave it out after und and oder: <i>Ich lese Mails und (ich) telefoniere.</i><br>
      There is always a <b>comma before aber</b>.` },
    { title: 'doch: the answer to a question with nicht / kein', html: `
      ○ Haben Sie Zucker? – <b>Ja.</b> / <b>Nein.</b><br>
      ○ Haben Sie <b>keinen</b> Zucker? – <b>Doch</b>, hier ist er. (= yes, I do) / <b>Nein.</b> (= right, I don't)<br>
      ○ Kommst du <b>nicht</b> mit? – <b>Doch</b>, ich komme gleich.` },
    { title: 'Dative after mit', html: `
      <table><tr><th></th><th>Nominativ</th><th>mit + Dativ</th></tr>
      <tr><td>masculine</td><td>der / ein Chef</td><td>mit <b>dem / einem</b> Chef</td></tr>
      <tr><td>neuter</td><td>das / ein Kind</td><td>mit <b>dem / einem</b> Kind</td></tr>
      <tr><td>feminine</td><td>die / eine Chefin</td><td>mit <b>der / einer</b> Chefin</td></tr>
      <tr><td>plural</td><td>die / – Freunde</td><td>mit <b>den / –</b> Freunde<b>n</b></td></tr></table>
      <b>Mit wem</b> sprichst du? – Mit dem Chef.<br>
      In the plural the noun gets an extra <b>-n</b>: die Kinder → mit den Kinder<b>n</b>. Not after -n or -s: mit den Frauen, mit den Chefs.<br>
      Kollege, Kunde, Nachbar and Herr also add an ending in the singular, -(e)n: mit dem Kollege<b>n</b>, mit dem Nachbar<b>n</b>, mit Herr<b>n</b> Roth.` },
    { title: 'Wohin? Wo? Woher? (places and people)', html: `
      <table><tr><th></th><th>Wohin? →</th><th>Wo? •</th><th>Woher? ←</th></tr>
      <tr><td>person</td><td><b>zum</b> Chef / <b>zur</b> Chefin</td><td><b>beim</b> Chef / <b>bei der</b> Chefin</td><td><b>vom</b> Chef / <b>von der</b> Chefin</td></tr>
      <tr><td>place</td><td><b>zum</b> Supermarkt / <b>zur</b> Bank</td><td><b>im</b> Supermarkt / <b>in der</b> Bank</td><td><b>aus dem</b> Supermarkt / <b>aus der</b> Bank</td></tr></table>
      zu, bei, aus and von always take the <b>dative</b>. in takes the dative with <b>Wo?</b><br>
      Short forms: zu + dem = <b>zum</b> · zu + der = <b>zur</b> · bei + dem = <b>beim</b> · von + dem = <b>vom</b> · in + dem = <b>im</b><br>
      Names have no article: <i>Ich gehe zu Frau Müller. Heute bin ich bei Tom.</i><br>
      Home: <i>Ich gehe <b>nach Hause</b>.</i> (wohin?) · <i>Ich bin <b>zu Hause</b>.</i> (wo?)` },
    { title: 'Accusative or dative?', html: `
      <table><tr><th>Akkusativ</th><th>Dativ</th></tr>
      <tr><td>direct object: Ich rufe <b>den</b> Chef an.</td><td><b>mit, zu, bei, von, aus</b>: Ich spreche mit <b>dem</b> Chef.</td></tr>
      <tr><td><b>für</b>: für <b>den</b> Termin</td><td><b>helfen</b>: Ich helfe <b>dem</b> Kollegen / <b>der</b> Kollegin.</td></tr></table>` },
    { title: 'zuerst … dann …', html: `
      <table><tr><th>1</th><th>2 (verb)</th><th></th></tr>
      <tr><td><b>Zuerst</b></td><td>fahre</td><td>ich den Computer hoch.</td></tr>
      <tr><td><b>Dann</b></td><td>öffne</td><td>ich die Datei.</td></tr></table>
      zuerst and dann take position 1, so the verb comes next and the subject after it.` },
    { title: 'Letters and formal e-mails', html: `
      <b>Order:</b> Absender · Empfänger (+ Adresse) · Datum · Betreff · Anrede · Text · Gruß · Unterschrift<br><br>
      <table><tr><th></th><th>formal</th><th>friendly</th></tr>
      <tr><td>Anrede</td><td>Sehr geehrte Frau Roth, / Sehr geehrter Herr Roth, / Sehr geehrte Damen und Herren,</td><td>Liebe Frau Roth, / Lieber Herr Roth, / Hallo Tom,</td></tr>
      <tr><td>Gruß</td><td>Mit freundlichen Grüßen</td><td>Viele Grüße / Liebe Grüße</td></tr></table>
      After the Anrede comes a comma and the text begins with a <b>small letter</b>: <i>Liebe Frau Roth,<br>vielen Dank …</i><br>
      There is <b>no comma</b> after the Gruß.` },
    { title: 'st and sch in speech', html: `
      At the <b>start</b> of a word or word part, st sounds like <b>scht</b>: <i><b>St</b>art, <b>St</b>ress, auf<b>st</b>ehen, Früh<b>st</b>ück</i>.<br>
      In the <b>middle or at the end</b> it stays <b>st</b>: <i>lu<b>st</b>ig, Fe<b>st</b>, Dien<b>st</b>ag, mei<b>st</b>ens</i>.` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 (KB 1, ÜB 1)
    {
      id: 'c7-l1', title: 'Am Morgen', sub: 'Short conversations before work · doch', book: 'KB S. 80–81 · ÜB S. 86',
      words: ['c7w01', 'c7w02', 'c7w03', 'c7w04', 'c7w05', 'c7w06', 'c7w07', 'c7w08', 'c7w09'],
      items: [
        T('Unterwegs zur Arbeit', `das Kind in den Kindergarten <b>bringen</b> · ein Paket <b>annehmen</b> · beim Ticketkauf <b>helfen</b> · einen Kaffee <b>mitnehmen</b> · eine Kollegin <b>grüßen</b><br><br>
          <b>doch</b> = "yes" after a question with nicht or kein:<br>
          ○ Haben Sie <b>keinen</b> Zucker? ● <b>Doch</b>, hier steht er.`),
        { ref: 'KB 1a', t: 'match', q: 'What is happening in the photo?', speakLeft: false, pairs: [['a man gets coffee to go', 'einen Kaffee mitnehmen'], ['a man signs for a box', 'ein Paket annehmen'], ['two people at a ticket machine', 'beim Ticketkauf helfen'], ['a father at the nursery door', 'das Kind in den Kindergarten bringen'], ['two people say hello', 'eine Kollegin grüßen']] },
        { ref: 'KB 1b', t: 'audio', src: 'kb/2-01.mp3', track: 'KB 2.01', q: 'Conversation 1: which photo fits?', opts: ['einen Kaffee mitnehmen', 'ein Paket annehmen', 'eine Kollegin grüßen'], a: 0 },
        { ref: 'KB 1b', t: 'audio', src: 'kb/2-02.mp3', track: 'KB 2.02', q: 'Conversation 2: which photo fits?', opts: ['eine Kollegin grüßen', 'beim Ticketkauf helfen', 'einen Kaffee mitnehmen'], a: 0 },
        { ref: 'KB 1b', t: 'audio', src: 'kb/2-03.mp3', track: 'KB 2.03', q: 'Conversation 3: which photo fits?', opts: ['ein Paket annehmen', 'beim Ticketkauf helfen', 'das Kind in den Kindergarten bringen'], a: 0 },
        { ref: 'KB 1b', t: 'audio', src: 'kb/2-04.mp3', track: 'KB 2.04', q: 'Conversation 4: which photo fits?', opts: ['beim Ticketkauf helfen', 'ein Paket annehmen', 'einen Kaffee mitnehmen'], a: 0 },
        { ref: 'KB 1b', t: 'audio', src: 'kb/2-05.mp3', track: 'KB 2.05', q: 'Conversation 5: which photo fits?', opts: ['das Kind in den Kindergarten bringen', 'eine Kollegin grüßen', 'ein Paket annehmen'], a: 0 },
        { ref: 'KB 1c', t: 'audio', src: 'kb/2-01.mp3', track: 'KB 2.01', type: 'type', q: 'How much is the coffee? (e.g. 2,50)', a: ['3,60[| €| Euro]', '3.60'], ph: 'Preis …' },
        { ref: 'KB 1c', t: 'audio', src: 'kb/2-02.mp3', track: 'KB 2.02', q: 'What do the two colleagues have later?', opts: ['an appointment at another company at 3', 'lunch together at 3', 'an appointment with the boss at 2'], a: 0 },
        { ref: 'KB 1c', t: 'order', q: 'At the café: put the dialogue in order', prompt: 'The shop assistant speaks first.', a: 'Guten Morgen! Morgen! Einen Tee zum Mitnehmen, bitte. Groß oder klein? Klein, bitte. Alles klar. Das macht 2,40 Euro.', words: ['Guten Morgen!', 'Morgen! Einen Tee zum Mitnehmen, bitte.', 'Groß oder klein?', 'Klein, bitte.', 'Alles klar. Das macht 2,40 Euro.'] },
        { ref: 'KB 1c', t: 'order', q: 'Two colleagues: put the dialogue in order', prompt: 'Start with the greeting.', a: 'Morgen, Mia! Hallo, Jan. Wie geht\'s? Danke, gut. Sehen wir uns später? Klar, wir haben um zwei eine Besprechung. Stimmt. Dann bis später!', words: ['Morgen, Mia!', 'Hallo, Jan. Wie geht\'s?', 'Danke, gut. Sehen wir uns später?', 'Klar, wir haben um zwei eine Besprechung.', 'Stimmt. Dann bis später!'] },
        { ref: 'KB 1d', t: 'speak', q: 'Play the dialogue: order a coffee', a: 'Guten Morgen! Einen Kaffee zum Mitnehmen, bitte.' },
        { ref: 'KB 1e', t: 'type', q: 'Your morning (example)', prompt: 'Write: In the morning I go shopping. Sometimes I meet a neighbour. (female)', a: ['[Am Morgen|Morgens] [gehe ich einkaufen|kaufe ich ein]. Manchmal treffe ich eine Nachbarin.', 'Ich gehe [am Morgen|morgens] einkaufen. [Manchmal treffe ich|Ich treffe manchmal] eine Nachbarin.'] },
        { ref: 'ÜB 1a', t: 'match', q: 'Name game: find a verb for each noun', speakLeft: false, pairs: [['das Paket', 'annehmen'], ['die Nachbarin', 'grüßen'], ['der Kaffee', 'trinken'], ['die Zeitung', 'lesen']] },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/2-01.mp3', track: 'ÜB 2.01', q: 'Dialogue 1: when is their appointment today?', opts: ['at 11', 'at 1', 'at 12'], a: 0 },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/2-02.mp3', track: 'ÜB 2.02', q: 'Dialogue 2: what does the person need?', opts: ['a day ticket', 'a ticket to the airport', 'change for the machine'], a: 0 },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/2-02.mp3', track: 'ÜB 2.02', type: 'type', q: 'Dialogue 2: how much is it? (e.g. 2,50)', a: ['5,50[| €| Euro]', '5.50'], ph: 'Preis …' },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/2-03.mp3', track: 'ÜB 2.03', q: 'Dialogue 3: what does the man ask Frau König to do?', opts: ['take in a parcel for him', 'take a parcel to the post office', 'help him carry a parcel'], a: 0 },
        { ref: 'ÜB 1b', t: 'cloze', q: 'Complete: mitnehmen or annehmen?', prompt: '○ Ich bin heute nicht zu Hause. Können Sie bitte mein Paket ___?', a: ['annehmen'] },
        { ref: 'ÜB 1b', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Um vier habe ich Zeit. ● Alles ___! Dann bis später.', a: ['klar'] },
        { ref: 'ÜB 1c', t: 'cloze', q: 'ja, doch or nein?', prompt: '○ Haben Sie keine Milch? ● ___, hier ist sie.', a: ['Doch'], tip: 'Question with kein + the answer is "yes" → doch.' },
        { ref: 'ÜB 1c', t: 'cloze', q: 'ja, doch or nein?', prompt: '○ Haben wir heute einen Termin? ● ___, um neun Uhr.', a: ['Ja'], tip: 'No nicht or kein in the question → ja.' },
        { ref: 'ÜB 1c', t: 'cloze', q: 'ja, doch or nein?', prompt: '○ Kommst du heute nicht ins Büro? ● ___, ich bin krank.', a: ['Nein'], tip: 'Being ill means: right, I\'m not coming → nein.' },
        { ref: 'ÜB 1c', t: 'cloze', q: 'ja, doch or nein?', prompt: '○ Trinkst du keinen Kaffee? ● ___, sehr gern sogar!', a: ['Doch'] },
      ],
    },
    // ------------------------------------------------------------ L2 (KB 2, ÜB 2)
    {
      id: 'c7-l2', title: 'Mein Praktikum', sub: 'A blog post · und, oder, aber', book: 'KB S. 82 · ÜB S. 87–88',
      words: ['c7w10', 'c7w11', 'c7w12', 'c7w13', 'c7w14', 'c7w15', 'c7w16', 'c7w17', 'c7w18', 'c7w19', 'c7w20', 'c7w21', 'c7w22', 'c7w23', 'c7w24'],
      items: [
        T('und, oder, aber', `<i>Ich bin in Graz <b>und</b> (ich) mache ein Praktikum.</i> → plus<br>
          <i>Wir essen zusammen <b>oder</b> ich gehe allein in den Park.</i> → a choice<br>
          <i>Das Büro ist klein, <b>aber</b> die Kollegen sind nett.</i> → a contrast (always with a comma)<br><br>
          The word order stays normal after all three: subject, then verb.`),
        { ref: 'KB 2a', t: 'mc', q: 'Read the blog. Which picture fits?', prompt: BLOG, opts: ['a young man on the phone in a small office', 'a young man selling tickets at the station', 'a young man teaching a class'], a: 0 },
        { ref: 'KB 2a', t: 'mc', q: 'Same blog: what does the boss do for Mateo?', prompt: 'Das macht Spaß, aber ich mache noch viele Fehler. Meine Chefin korrigiert meine Mails und erklärt alles.', opts: ['She corrects his e-mails and explains things.', 'She writes his e-mails for him.', 'She is angry about his mistakes.'], a: 0 },
        { ref: 'KB 2b', t: 'mc', q: 'Does Mateo like it?', prompt: 'Danach telefoniere ich mit Kunden. Das macht Spaß.', opts: ['Er telefoniert gern.', 'Er telefoniert nicht so gern.'], a: 0 },
        { ref: 'KB 2b', t: 'mc', q: 'Does Mateo like it?', prompt: 'Am Vormittag haben wir oft Besprechungen. Die finde ich langweilig.', opts: ['Er mag Besprechungen.', 'Er mag Besprechungen nicht so gern.'], a: 1 },
        { ref: 'KB 2b', t: 'mc', q: 'Does Mateo like it?', prompt: 'Ich muss schon um acht Uhr da sein – das ist schwer für mich!', opts: ['Er steht gern früh auf.', 'Er steht nicht so gern früh auf.'], a: 1 },
        { ref: 'KB 2c', t: 'type', q: 'Join the sentences with aber', prompt: 'Die Firma ist klein. Sie hat viele Kunden.', a: ['Die Firma ist klein, aber sie hat viele Kunden.'], tip: 'Comma before aber, then a normal sentence.' },
        { ref: 'KB 2c', t: 'type', q: 'Join the sentences with und', prompt: 'Die Chefin ist nett. Sie erklärt viel.', a: ['Die Chefin ist nett und [sie |]erklärt viel.'], tip: 'Same subject → you can leave out the second sie.' },
        { ref: 'KB 2c', t: 'type', q: 'Join the sentences with oder', prompt: 'Am Abend kocht er. Er geht ins Restaurant.', a: ['Am Abend kocht er oder [er |]geht ins Restaurant.'] },
        { ref: 'KB 2d', t: 'type', q: 'Write about your day (example)', prompt: 'Write: In the break I drink coffee and talk to friends. (mit Freunden)', a: ['In der Pause trinke ich [Kaffee|einen Kaffee] und [ich |][rede|spreche] mit Freunden.', 'Ich trinke in der Pause [Kaffee|einen Kaffee] und [ich |][rede|spreche] mit Freunden.'] },
        { ref: 'ÜB 2a', t: 'type', q: 'Find the word in the word snake. Write it with article', prompt: 'QUPAUSEMXI', a: ['die Pause'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 2a', t: 'type', q: 'Find the word in the word snake. Write it with article', prompt: 'EBPRAKTIKUMTS', a: ['das Praktikum'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 2a', t: 'cloze', q: 'Complete the text', prompt: 'Aylin macht ein ___ in einem Hotel. (Pause · Praktikum · Kollegen)', a: ['Praktikum'] },
        { ref: 'ÜB 2a', t: 'cloze', q: 'Complete the text', prompt: 'Ihre ___ sind sehr nett. (Pause · Praktikum · Kollegen)', a: ['Kollegen'] },
        RF('ÜB 2b', `${BLOG}\n\nMateo bleibt drei Monate in Graz.`, true),
        RF('ÜB 2b', `${BLOG}\n\nAm Vormittag telefoniert er zuerst und dann hat er Besprechungen.`, false, 'First the meetings, "danach" (after that) the phone calls.'),
        RF('ÜB 2b', `${BLOG}\n\nMittags ist Mateo manchmal allein.`, true, '"… oder ich gehe allein in den Park."'),
        { ref: 'ÜB 2c', t: 'match', q: 'Dream jobs: what fits?', speakLeft: false, pairs: [['Ich koche gern und gut.', 'Koch'], ['Ich repariere gern alles im Haus.', 'Hausmeister'], ['Ich erkläre gern und mag Kinder.', 'Lehrerin'], ['Ich spreche vier Sprachen und reise gern.', 'Reiseleiterin']] },
        { ref: 'ÜB 2d', t: 'cloze', q: 'und, aber or oder?', prompt: 'Die Arbeit ist interessant, ___ sie ist auch schwer.', a: ['aber'], tip: 'A contrast, and there is a comma → aber.' },
        { ref: 'ÜB 2d', t: 'cloze', q: 'und, aber or oder?', prompt: 'Möchtest du Kaffee ___ Tee?', a: ['oder'] },
        { ref: 'ÜB 2d', t: 'cloze', q: 'und, aber or oder?', prompt: 'Ich fahre den Computer hoch ___ lese dann meine Mails.', a: ['und'] },
        { ref: 'ÜB 2e', t: 'type', q: 'Complete the sentence (example)', prompt: 'Ich gehe gern ins Büro, aber …  (Write the whole sentence: but I like sleeping long.)', a: ['Ich gehe gern ins Büro, aber ich schlafe [auch |]gern [lange|lang].', 'aber ich schlafe [auch |]gern [lange|lang]'] },
        { ref: 'ÜB 2e', t: 'order', q: 'Complete the sentence', prompt: 'Am Sonntag schlafe ich viel oder … (read a book)', a: 'Am Sonntag schlafe ich viel oder ich lese ein Buch.', words: ['Am Sonntag', 'schlafe', 'ich', 'viel', 'oder', 'ich', 'lese', 'ein Buch.'] },
      ],
    },
    // ------------------------------------------------------------ L3 (KB 3, ÜB 3)
    {
      id: 'c7-l3', title: 'Mit wem muss ich sprechen?', sub: 'mit + dative', book: 'KB S. 83 · ÜB S. 88–89',
      words: ['c7w25', 'c7w26'],
      items: [
        T('mit + Dativ', `<table><tr><td>der / ein</td><td>mit <b>dem / einem</b> Chef</td></tr>
          <tr><td>das / ein</td><td>mit <b>dem / einem</b> Kind</td></tr>
          <tr><td>die / eine</td><td>mit <b>der / einer</b> Chefin</td></tr>
          <tr><td>die (Pl.) / –</td><td>mit <b>den / –</b> Freunde<b>n</b></td></tr></table>
          <b>Mit wem?</b> asks for a person: <i>Mit wem fährst du? – Mit einer Freundin.</i><br>
          Transport too: <i>mit dem Bus, mit dem Auto, mit der U-Bahn</i>.`),
        { ref: 'KB 3a', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'Laura has a lot of questions. Which topic do they NOT talk about?', opts: ['das Sommerfest', 'der Urlaub', 'der Geburtstag'], a: 0 },
        { ref: 'KB 3a', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'And which topic do they talk about?', opts: ['die Arbeitszeit', 'das Abendessen', 'das Praktikum'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'On which day would Laura like to be off?', opts: ['Mittwoch', 'Dienstag', 'Freitag'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', type: 'type', q: 'Laura fährt zu einem … nach Stuttgart. (one word)', a: ['Konzert', 'zu einem Konzert'], ph: 'Wort …' },
        { ref: 'KB 3b', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'Who does she have to talk to about her day off?', opts: ['mit der Chefin', 'mit dem Kunden', 'mit einer Freundin'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'How do they perhaps get to the customer?', opts: ['by underground and taxi', 'by bus', 'by car'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/2-06.mp3', track: 'KB 2.06', q: 'What does Laura bring for her birthday?', opts: ['a chocolate cake', 'coffee and rolls', 'an apple cake'], a: 0 },
        { ref: 'KB 3c', t: 'cloze', q: 'Complete the rule', prompt: 'der Freund → mit ___ Freund / mit ___ Freund (dem/der … · ein…)', a: ['dem, einem'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 3c', t: 'cloze', q: 'Complete the rule', prompt: 'die Freundin → mit ___ Freundin / mit ___ Freundin', a: ['der, einer'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 3c', t: 'cloze', q: 'Complete the rule', prompt: 'die Kinder (Pl.) → mit ___ Kinder___', a: ['den, n', 'den Kindern'], ph: 'Artikel, Endung …', tip: 'Dative plural: den + noun with -n.' },
        { ref: 'KB 3d', t: 'type', q: 'Dice: sprechen + das Mädchen', prompt: 'Ich spreche …', a: ['[Ich spreche |]mit [dem|einem] Mädchen.'] },
        { ref: 'KB 3d', t: 'type', q: 'Dice: telefonieren + die Kollegin', prompt: 'Ich telefoniere …', a: ['[Ich telefoniere |]mit [der|einer|meiner] Kollegin.'] },
        { ref: 'KB 3d', t: 'type', q: 'Dice: Sport machen + ein Freund', prompt: 'Ich mache …', a: ['[Ich mache |]mit [einem|dem|meinem] Freund Sport.', '[Ich mache |]Sport mit [einem|dem|meinem] Freund.'] },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/2-04.mp3', track: 'ÜB 2.04', q: 'Question 1: which topic?', opts: ['Urlaub', 'Pause', 'Arbeitszeit'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/2-04.mp3', track: 'ÜB 2.04', q: 'Question 2: which topic?', opts: ['Essen', 'Geburtstag', 'Termin'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/2-04.mp3', track: 'ÜB 2.04', q: 'Question 3: which topic?', opts: ['Arbeitszeit', 'Urlaub', 'Essen'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/2-04.mp3', track: 'ÜB 2.04', q: 'Question 6: which topic?', opts: ['Pause', 'Termin', 'Geburtstag'], a: 0 },
        { ref: 'ÜB 3b', t: 'audio', src: 'ub/2-05.mp3', track: 'ÜB 2.05', q: 'Listen again. Which answer fits question 4?', opts: ['Doch, um zehn.', 'Ja, sehr gern.', 'Mit einer Kollegin.'], a: 0, tip: 'The question has "keine" → doch.' },
        { ref: 'ÜB 3b', t: 'audio', src: 'ub/2-05.mp3', track: 'ÜB 2.05', q: 'Which answer fits question 2?', opts: ['Mit meinen Freunden.', 'Um acht Uhr.', '25 Tage.'], a: 0 },
        { ref: 'ÜB 3c', t: 'order', q: 'What do you do with …?', prompt: 'I go to the cinema with a friend. (female)', a: 'Ich gehe mit einer Freundin ins Kino.', words: ['Ich', 'gehe', 'mit', 'einer', 'Freundin', 'ins Kino.'], extra: ['einem'] },
        { ref: 'ÜB 3c', t: 'type', q: 'What do you do with …?', prompt: 'Write: I learn German with a teacher. (male)', a: ['Ich lerne [mit einem Lehrer Deutsch|Deutsch mit einem Lehrer].'] },
        { ref: 'ÜB 3d', t: 'mc', q: 'Which form is right?', prompt: 'Herr Aydin spricht mit ___ Chefin.', opts: ['dem', 'den', 'der'], a: 2 },
        { ref: 'ÜB 3d', t: 'mc', q: 'Which form is right?', prompt: 'Er arbeitet gern mit ___ Kollegen zusammen. (plural)', opts: ['dem', 'den', 'die'], a: 1 },
        { ref: 'ÜB 3d', t: 'mc', q: 'Which form is right?', prompt: 'Am Abend geht er mit ___ Freund ins Stadion.', opts: ['einen', 'einem', 'einer'], a: 1 },
        { ref: 'ÜB 3e', t: 'order', q: 'Write the sentence. Start with the marked word', prompt: 'HEUTE / Eva / nach Bern / fahren / mit – der Zug', a: 'Heute fährt Eva mit dem Zug nach Bern.', words: ['Heute', 'fährt', 'Eva', 'mit', 'dem', 'Zug', 'nach', 'Bern.'], extra: ['den'] },
        { ref: 'ÜB 3e', t: 'type', q: 'Write the sentence. Start with the marked word', prompt: 'DANN / sie / ins Museum / gehen / mit – eine Freundin', a: ['Dann geht sie mit einer Freundin ins Museum.', 'Dann geht sie ins Museum mit einer Freundin.'] },
        { ref: 'ÜB 3e', t: 'type', q: 'Write the sentence. Start with the marked words', prompt: 'AM ABEND / sie / telefonieren / mit – die Kinder', a: ['Am Abend telefoniert sie mit den Kindern.'] },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Accusative or dative?', prompt: 'Ich muss ___ Chef anrufen. (der)', a: ['den'], tip: 'anrufen + accusative.' },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Accusative or dative?', prompt: 'Danach helfe ich ___ Kollegin. (die)', a: ['der'], tip: 'helfen + dative.' },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Accusative or dative?', prompt: 'Für ___ Termin brauche ich eine Stunde. (der)', a: ['den'], tip: 'für + accusative.' },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Accusative or dative?', prompt: 'Mittags esse ich mit ___ Kunden. (der, Singular)', a: ['dem'] },
      ],
    },
    // ------------------------------------------------------------ L4 (KB 4, ÜB 4)
    {
      id: 'c7-l4', title: 's, sch, st', sub: 'Pronunciation', book: 'KB S. 83 · ÜB S. 89',
      words: [],
      items: [
        T('st oder scht?', `At the <b>start</b> of a word or word part you say <b>scht</b>: <i>Start, Stress, aufstehen, Frühstück</i>.<br>
          In the <b>middle</b> or at the <b>end</b> you say <b>st</b>: <i>lustig, Fest, Dienstag</i>.`),
        { ref: 'KB 4a', t: 'audio', src: 'kb/2-07.mp3', track: 'KB 2.07', q: 'Word 2: do you hear s or sch?', opts: ['s', 'sch'], a: 1, tip: 'Tisch' },
        { ref: 'KB 4a', t: 'audio', src: 'kb/2-07.mp3', track: 'KB 2.07', q: 'Word 3: do you hear s or sch?', opts: ['s', 'sch'], a: 0, tip: 'Bus' },
        { ref: 'KB 4b', t: 'dictation', q: 'Listen and write the word', say: 'der Tisch', a: ['der Tisch', 'Tisch'] },
        { ref: 'KB 4b', t: 'speak', q: 'Say the words', a: 'Tisch, Bus, Schule, Essen' },
        { ref: 'KB 4c', t: 'audio', src: 'kb/2-08.mp3', track: 'KB 2.08', q: 'Word 3 (stehen): st or scht?', opts: ['st', 'scht'], a: 1 },
        { ref: 'KB 4c', t: 'audio', src: 'kb/2-08.mp3', track: 'KB 2.08', q: 'Word 5 (meistens): st or scht?', opts: ['st', 'scht'], a: 0 },
        { ref: 'KB 4c', t: 'audio', src: 'kb/2-08.mp3', track: 'KB 2.08', q: 'Word 9 (Frühstück): st or scht?', opts: ['st', 'scht'], a: 1, tip: 'Früh + Stück: st is at the start of a word part.' },
        { ref: 'KB 4c', t: 'audio', src: 'kb/2-08.mp3', track: 'KB 2.08', q: 'Word 12 (Durst): st or scht?', opts: ['st', 'scht'], a: 0 },
        { ref: 'KB 4c', t: 'mc', q: 'The rule: st at the start of a word sounds like …', opts: ['scht', 'st'], a: 0 },
        { ref: 'ÜB 4a', t: 'audio', src: 'ub/2-06.mp3', track: 'ÜB 2.06', q: 'The maze: which group has only sch words?', opts: ['Schule, Tisch, falsch', 'Schule, Essen, Kurs', 'Pause, Tisch, müssen'], a: 0 },
        { ref: 'ÜB 4a', t: 'mc', q: 'Listen. Do you hear s or sch?', say: 'zusammen', opts: ['s', 'sch'], a: 0 },
        { ref: 'ÜB 4b', t: 'audio', src: 'ub/2-07.mp3', track: 'ÜB 2.07', q: 'Pair 3 is "Stift – Test". Which word has scht?', opts: ['Stift', 'Test', 'both'], a: 0 },
        { ref: 'ÜB 4b', t: 'speak', q: 'Say the pair', a: 'Donnerstag, aufstehen' },
        { ref: 'ÜB 4c', t: 'audio', src: 'ub/2-08.mp3', track: 'ÜB 2.08', q: 'What does Stefanie do on Saturday?', opts: ['She has a party.', 'She visits her sons.', 'She works for an hour.'], a: 0 },
        { ref: 'ÜB 4c', t: 'speak', q: 'Say it slowly, then fast', a: 'Meine Schwester steht am Samstag erst spät auf.' },
      ],
    },
    // ------------------------------------------------------------ L5 (KB 5, ÜB 5)
    {
      id: 'c7-l5', title: 'Wohin gehst du?', sub: 'zu, bei, von, aus, in · at the bank', book: 'KB S. 84–85 · ÜB S. 89–92',
      words: ['c7w27', 'c7w28', 'c7w29', 'c7w30', 'c7w31', 'c7w32', 'c7w33', 'c7w34', 'c7w35', 'c7w36', 'c7w37', 'c7w38', 'c7w39', 'c7w40', 'c7w41', 'c7w42', 'c7w43'],
      items: [
        T('Wohin? Wo? Woher?', `<table><tr><th></th><th>Wohin? →</th><th>Wo? •</th><th>Woher? ←</th></tr>
          <tr><td>person</td><td><b>zum</b> Arzt, <b>zur</b> Chefin</td><td><b>beim</b> Arzt, <b>bei der</b> Chefin</td><td><b>vom</b> Arzt, <b>von der</b> Chefin</td></tr>
          <tr><td>place</td><td><b>zum</b> Markt, <b>zur</b> Bank</td><td><b>im</b> Büro, <b>in der</b> Bank</td><td><b>aus dem</b> Büro, <b>aus der</b> Bank</td></tr></table>
          zum = zu dem · zur = zu der · beim = bei dem · vom = von dem · im = in dem`),
        { ref: 'KB 5a', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', q: 'Tom and Julia: who are they and where are they going?', opts: ['colleagues on the way to work', 'colleagues on the way home', 'friends on the way to the weekend market'], a: 0 },
        { ref: 'KB 5a', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', q: 'What do they talk about?', opts: ['their working day', 'their weekend', 'their holidays'], a: 0 },
        { ref: 'KB 5b', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', q: 'Richtig oder falsch?', prompt: 'Tom hat heute viel Stress.', opts: ['richtig', 'falsch'], a: 1, tip: 'He expects a calm day without stress.' },
        { ref: 'KB 5b', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', q: 'Richtig oder falsch?', prompt: 'Der Termin bei der Bank dauert ungefähr eine Stunde.', opts: ['richtig', 'falsch'], a: 0 },
        { ref: 'KB 5b', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', q: 'Richtig oder falsch?', prompt: 'Julia geht zuerst zur Post.', opts: ['richtig', 'falsch'], a: 0 },
        { ref: 'KB 5b', t: 'audio', src: 'kb/2-09.mp3', track: 'KB 2.09', type: 'type', q: 'When is Julia\'s appointment with the boss? (00:00)', a: ['15:00', 'um 15 Uhr', '15 Uhr', '15'], ph: '00:00' },
        { ref: 'KB 5c', t: 'match', q: 'Wohin, wo or woher?', speakLeft: false, pairs: [['Ali geht zur Bank.', 'Wohin?'], ['Ali ist in der Bank.', 'Wo?'], ['Ali kommt aus der Bank.', 'Woher?']] },
        { ref: 'KB 5c', t: 'match', q: 'Wohin, wo or woher?', speakLeft: false, pairs: [['Mia kommt vom Chef.', 'Woher?'], ['Mia ist beim Chef.', 'Wo?'], ['Mia geht zum Chef.', 'Wohin?']] },
        { ref: 'KB 5d', t: 'cloze', q: 'Complete the rule: short forms', prompt: 'zu + dem = ___ · zu + der = ___', a: ['zum, zur'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 5d', t: 'cloze', q: 'Complete the rule: short forms', prompt: 'bei + dem = ___ · von + dem = ___ · in + dem = ___', a: ['beim, vom, im'], ph: 'drei Wörter, mit Komma …' },
        { ref: 'KB 5e', t: 'type', q: 'Write the sentence. Start with the marked words', prompt: 'HEUTE VORMITTAG / ich / sein / bei / der Zahnarzt', a: ['Heute Vormittag bin ich [beim|bei dem] Zahnarzt.'] },
        { ref: 'KB 5e', t: 'type', q: 'Write the sentence. Start with the marked word', prompt: 'DANN / ich / gehen / zu / die Post', a: ['Dann gehe ich [zur|zu der] Post.'] },
        { ref: 'KB 5e', t: 'type', q: 'Write the sentence. Start with the marked words', prompt: 'UM 16 UHR / ich / kommen / aus / das Büro', a: ['Um 16 Uhr komme ich aus dem Büro.'] },
        { ref: 'KB 5e', t: 'order', q: 'Build the sentence', prompt: 'In the evening I drive to friends.', a: 'Am Abend fahre ich zu Freunden.', words: ['Am Abend', 'fahre', 'ich', 'zu', 'Freunden.'], extra: ['Freunde.', 'bei'] },
        { ref: 'KB 5f', t: 'type', q: 'Ask and answer', prompt: '○ Wohin gehst du? ● (der Supermarkt)', a: ['[Ich gehe |][zum|zu dem|in den] Supermarkt.'] },
        { ref: 'KB 5f', t: 'type', q: 'Ask and answer', prompt: '○ Wo warst du? ● (die Ärztin)', a: ['[Ich war |]bei der Ärztin.'], tip: 'A person → bei.' },
        { ref: 'KB 5f', t: 'type', q: 'Ask and answer', prompt: '○ Woher kommst du? ● (die Schule)', a: ['[Ich komme |][aus der|von der] Schule.'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Bank und Geld', prompt: 'Ich habe kein Geld dabei. Kann ich mit ___ zahlen? (Kreditkarte · Konto · bar)', a: ['Kreditkarte'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Bank und Geld', prompt: 'Hier kann man nur ___ zahlen, nicht mit Karte. (Kreditkarte · Konto · bar)', a: ['bar'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Bank und Geld', prompt: '○ Kannst du mir das Geld ___? ● Klar, wie ist deine Kontonummer? (holen · überweisen · zahlen)', a: ['überweisen'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Bank und Geld', prompt: 'Ich gehe zum Automaten. Ich muss Geld ___. (holen · dauern · drucken)', a: ['holen'] },
        { ref: 'ÜB 5b', t: 'mc', q: 'Who says "Am Samstag muss ich oft arbeiten"?', prompt: 'Jana, 28: Ich arbeite von Montag bis Freitag in einer Bank und berate Kunden.\nDavid, 35: Ich bin Verkäufer in einem Sportgeschäft. Samstags ist immer viel los.\nSamira, 41: Ich bringe Pakete. Ich beginne um sechs Uhr, aber das Wochenende ist frei.', opts: ['Jana', 'David', 'Samira'], a: 1 },
        { ref: 'ÜB 5b', t: 'mc', q: 'Who says "Ich stehe sehr früh auf"?', prompt: 'Jana, 28: Ich arbeite von Montag bis Freitag in einer Bank und berate Kunden.\nDavid, 35: Ich bin Verkäufer in einem Sportgeschäft. Samstags ist immer viel los.\nSamira, 41: Ich bringe Pakete. Ich beginne um sechs Uhr, aber das Wochenende ist frei.', opts: ['Jana', 'David', 'Samira'], a: 2 },
        { ref: 'ÜB 5c', t: 'mc', q: 'A man walks out of the doctor\'s surgery. Which sentence fits?', opts: ['Er kommt vom Arzt.', 'Er geht zum Arzt.', 'Er ist beim Arzt.'], a: 0 },
        { ref: 'ÜB 5c', t: 'mc', q: 'A man stands at the bank counter. Which sentence fits?', opts: ['Er geht zur Bank.', 'Er ist in der Bank.', 'Er kommt aus der Bank.'], a: 1 },
        { ref: 'ÜB 5d', t: 'cloze', q: 'zum, zur, beim, vom, in der or aus der?', prompt: 'Wohin geht Leo? – ___ Post. Dann geht er ___ Chef.', a: ['Zur, zum'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 5d', t: 'cloze', q: 'zum, zur, beim, vom, in der or aus der?', prompt: 'Wo ist Leo? – ___ Chef.', a: ['Beim'] },
        { ref: 'ÜB 5d', t: 'cloze', q: 'zum, zur, beim, vom, in der or aus der?', prompt: 'Woher kommt Leo? – ___ Post. (the building)', a: ['Aus der', 'Von der'] },
        { ref: 'ÜB 5e', t: 'mc', q: 'What is right?', prompt: 'Ina ist krank. Sie ist ___ Arzt.', opts: ['zum', 'beim', 'im'], a: 1 },
        { ref: 'ÜB 5e', t: 'mc', q: 'What is right?', prompt: 'Es ist 17 Uhr. Ben kommt ___ Büro.', opts: ['aus dem', 'zum', 'beim'], a: 0, tip: 'With ist or arbeitet it would be im Büro. kommt … aus dem Büro = he leaves it.' },
        { ref: 'ÜB 5e', t: 'mc', q: 'What is right?', prompt: 'Wir brauchen Brot. Gehst du ___ Bäcker?', opts: ['zum', 'zur', 'beim'], a: 0 },
        { ref: 'ÜB 5f', t: 'cloze', q: 'Write the short form', prompt: 'Warum gehst du ___ Lehrerin? (zu + der)', a: ['zur'] },
        { ref: 'ÜB 5f', t: 'cloze', q: 'Write the short form', prompt: 'Ich arbeite heute ___ Garten. (in + dem)', a: ['im'] },
        { ref: 'ÜB 5f', t: 'cloze', q: 'Write the short form', prompt: 'Wann kommst du ___ Zahnarzt? (von + dem)', a: ['vom'] },
        { ref: 'ÜB 5g', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Ich gehe jetzt ___ Essen. (zu – das) Kommt Eva mit? ● Nein, sie ist noch ___ Chefin. (bei – die)', a: ['zum, bei der'], ph: 'mit Komma trennen …' },
        { ref: 'ÜB 5g', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Haben Sie kurz Zeit? ● Später, bitte. Ich komme gerade ___ Besprechung und muss telefonieren. (aus – eine)', a: ['aus einer'] },
        { ref: 'ÜB 5h', t: 'cloze', q: 'Messages: preposition and article', prompt: '○ Wo bist du? ● ___ Uni. Ich lerne noch. (die Uni)', a: ['In der', 'An der'] },
        { ref: 'ÜB 5h', t: 'cloze', q: 'Messages: names have no article', prompt: '○ Kommst du mit ins Kino? ● Nein, heute Abend bin ich ___ Sofia.', a: ['bei'], tip: 'Names: no article → bei Sofia.' },
        { ref: 'ÜB 5h', t: 'cloze', q: 'Messages: names have no article', prompt: '○ Ich fahre jetzt ___ Tom. Kommst du auch?', a: ['zu'] },
        { t: 'speak', q: 'Say it out loud', a: 'Zuerst gehe ich zur Bank und dann zum Chef.' },
      ],
    },
    // ------------------------------------------------------------ L6 (KB 6, ÜB 6)
    {
      id: 'c7-l6', title: 'Am Computer', sub: 'zuerst … dann … · problems with your phone and Wi-Fi', book: 'KB S. 85 · ÜB S. 92–93',
      words: ['c7w44', 'c7w45', 'c7w46', 'c7w47', 'c7w48', 'c7w49', 'c7w50', 'c7w51', 'c7w52', 'c7w53', 'c7w54', 'c7w55', 'c7w56', 'c7w57', 'c7w58', 'c7w59'],
      items: [
        T('Im Büro', `den Computer <b>hochfahren</b> · das Passwort <b>eingeben</b> · die Datei <b>öffnen / speichern</b> · den Text <b>schreiben / drucken</b> · den Drucker <b>anmachen / ausmachen</b><br><br>
          <b>Zuerst</b> fährt er den Computer <b>hoch</b>. <b>Dann</b> gibt er das Passwort <b>ein</b>.<br>
          The verb is in position 2, and separable verbs put the prefix at the end.`),
        { ref: 'KB 6a', t: 'match', q: 'What fits?', speakLeft: false, pairs: [['press the power button', 'den Computer hochfahren'], ['double-click a document', 'die Datei öffnen'], ['type ••••••', 'das Passwort eingeben'], ['click the disk symbol', 'die Datei speichern'], ['get it on paper', 'den Text drucken']] },
        { ref: 'KB 6a', t: 'mc', q: 'The printer is still on. It is evening. What do you do?', opts: ['den Drucker ausmachen', 'den Drucker anmachen', 'den Drucker hochfahren'], a: 0 },
        { ref: 'KB 6', t: 'audio', src: 'kb/2-10.mp3', track: 'KB 2.10', q: 'Gut gesagt: which problem is NOT in the recording?', opts: ['Der Drucker ist kaputt.', 'Das WLAN ist langsam.', 'Der Akku ist leer.'], a: 0 },
        { ref: 'KB 6', t: 'match', q: 'Gut gesagt: problem ↔ meaning', pairs: [['Ich habe kein Netz.', 'no signal'], ['Mein Akku ist leer.', 'no battery'], ['Das WLAN ist so langsam.', 'slow Wi-Fi'], ['Ich bin offline.', 'no internet connection']] },
        { ref: 'KB 6b', t: 'order', q: 'What does Tom have to do first, and then?', prompt: 'Put the steps in order.', a: 'Zuerst macht er den Computer an. Dann gibt er das Passwort ein. Dann schreibt er den Text. Zum Schluss druckt er den Text.', words: ['Zuerst macht er den Computer an.', 'Dann gibt er das Passwort ein.', 'Dann schreibt er den Text.', 'Zum Schluss druckt er den Text.'] },
        { ref: 'KB 6b', t: 'order', q: 'Build the sentence', prompt: 'First he has to open the file.', a: 'Zuerst muss er die Datei öffnen.', words: ['Zuerst', 'muss', 'er', 'die', 'Datei', 'öffnen.'], extra: ['öffnet'] },
        { ref: 'KB 6c', t: 'type', q: 'What do you often do at the computer? (example)', prompt: 'Write: I write e-mails and watch series.', a: ['Ich schreibe [oft |][E-Mails|Mails|Emails] und [ich |][sehe|schaue|gucke] Serien.'] },
        { ref: 'ÜB 6a', t: 'type', q: 'Complete the word. Write it with article', prompt: 'P _ S S W _ R T', a: ['das Passwort'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 6a', t: 'type', q: 'Complete the word. Write it with article', prompt: 'D R _ C K _ R', a: ['der Drucker'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 6a', t: 'type', q: 'Complete the word. Write it with article', prompt: 'D _ T _ I', a: ['die Datei'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 6b', t: 'mc', q: 'Which verb does NOT fit?', prompt: 'eine Datei …', opts: ['eingeben', 'speichern', 'öffnen'], a: 0 },
        { ref: 'ÜB 6b', t: 'mc', q: 'Which verb does NOT fit?', prompt: 'einen Text …', opts: ['hochfahren', 'schreiben', 'drucken'], a: 0 },
        { ref: 'ÜB 6b', t: 'match', q: 'Noun + verb', speakLeft: false, pairs: [['den Computer', 'hochfahren'], ['ein Passwort', 'eingeben'], ['einen Text', 'drucken']] },
        { ref: 'ÜB 6c', t: 'type', q: 'Write a sentence with zuerst and dann (ich)', prompt: 'den Drucker anmachen → den Text drucken', a: ['Zuerst mache ich den Drucker an[ und dann|. Dann|, dann] drucke ich den Text.'], tip: 'After zuerst and dann comes the verb.' },
        { ref: 'ÜB 6c', t: 'type', q: 'Write a sentence with zuerst and dann (ich)', prompt: 'das Passwort eingeben → die Mails lesen', a: ['Zuerst gebe ich das Passwort ein[ und dann|. Dann|, dann] lese ich die Mails.'] },
        { ref: 'ÜB 6c', t: 'type', q: 'Write a sentence with zuerst and dann (ich)', prompt: 'die Datei speichern → den Computer ausmachen', a: ['Zuerst speichere ich die Datei[ und dann|. Dann|, dann] mache ich den Computer aus.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Mist, mein Akku ist leer und ich habe kein Netz.' },
      ],
    },
    // ------------------------------------------------------------ L7 (KB 7–8, ÜB 7–8)
    {
      id: 'c7-l7', title: 'Im Club: ein Brief', sub: 'Language contacts · reading and answering letters', book: 'KB S. 86 · ÜB S. 93–94',
      words: ['c7w60', 'c7w61', 'c7w62', 'c7w63', 'c7w64', 'c7w65', 'c7w66', 'c7w67', 'c7w68', 'c7w69', 'c7w70', 'c7w71', 'c7w72', 'c7w73', 'c7w74', 'c7w75'],
      items: [
        T('Einen Brief schreiben', `<b>Absender</b> (from) · <b>Empfänger</b> (to) · <b>Datum</b> · <b>Betreff</b> (subject) · <b>Anrede</b> · Text · <b>Gruß</b> · <b>Unterschrift</b><br><br>
          formal: <i>Sehr geehrte Frau …, / Sehr geehrter Herr …, / Sehr geehrte Damen und Herren,</i> → <i>Mit freundlichen Grüßen</i><br>
          friendly: <i>Liebe Frau …, / Lieber Herr …,</i> → <i>Viele Grüße</i>`),
        { ref: 'KB 7a', t: 'mc', q: 'Read the letter. What do the members do together?', prompt: CLUB, opts: ['watch series and sing songs', 'cook and play football', 'travel to Poland every year'], a: 0 },
        { ref: 'KB 7a', t: 'mc', q: 'Read the letter again. When and where do they meet every week?', prompt: CLUB, opts: ['on Thursday in a café', 'on 28 April in the park', 'on Thursday in the park'], a: 0 },
        { ref: 'KB 7b', t: 'type', q: 'Language contacts in your city (example)', prompt: 'Write: We have a language institute. There you can watch German films. (man)', a: ['[Wir haben|Bei uns gibt es|Hier gibt es|Es gibt] ein Sprachinstitut. [Dort|Da] kann man deutsche Filme [sehen|anschauen|ansehen].'] },
        { ref: 'KB 8a', t: 'match', q: 'Parts of a letter', speakLeft: false, pairs: [['Lieber Herr Lange,', 'die Anrede'], ['3. April', 'das Datum'], ['Einladung zum Frühlingsfest', 'der Betreff'], ['Viele Grüße', 'der Gruß'], ['Ewa Nowak (by hand)', 'die Unterschrift']] },
        { ref: 'KB 8a', t: 'mc', q: 'Who is the Empfänger in the letter from the club?', prompt: CLUB, opts: ['Oskar Lange', 'Ewa Nowak', 'der Deutsch-Polnische Club'], a: 0 },
        { ref: 'KB 8b', t: 'mc', q: 'Anrede or Gruß?', prompt: 'Sehr geehrte Damen und Herren', opts: ['Anrede', 'Gruß'], a: 0 },
        { ref: 'KB 8b', t: 'mc', q: 'Anrede or Gruß?', prompt: 'Mit freundlichen Grüßen', opts: ['Anrede', 'Gruß'], a: 1 },
        { ref: 'KB 8b', t: 'mc', q: 'You write to a company, but you don\'t know a name. How do you start?', opts: ['Sehr geehrte Damen und Herren,', 'Liebe Firma,', 'Hallo Leute,'], a: 0 },
        { ref: 'KB 8c', t: 'order', q: 'Put the reply in order', prompt: 'You want to come to the party.', a: 'Liebe Frau Nowak, vielen Dank für Ihren Brief. Donnerstags habe ich leider keine Zeit. Aber ich möchte gern zum Frühlingsfest kommen. Kann ich etwas mitbringen? Viele Grüße Oskar Lange', words: ['Liebe Frau Nowak,', 'vielen Dank für Ihren Brief.', 'Donnerstags habe ich leider keine Zeit.', 'Aber ich möchte gern zum Frühlingsfest kommen.', 'Kann ich etwas mitbringen?', 'Viele Grüße', 'Oskar Lange'] },
        { ref: 'KB 8c', t: 'type', q: 'Write one sentence of the reply', prompt: 'Write: Thank you very much for your letter. (formal: Ihr)', a: ['Vielen Dank für Ihren Brief.', '[Herzlichen Dank|Danke] für Ihren Brief.'] },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/2-09.mp3', track: 'ÜB 2.09', q: 'Lili: what does she do?', opts: ['She listens to German music and has friends in Germany.', 'She takes a language course.', 'She works in Cologne.'], a: 0 },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/2-10.mp3', track: 'ÜB 2.10', q: 'Wayne: what does he do?', opts: ['He takes a course and watches films in German.', 'He learns at the computer.', 'He writes messages to German friends.'], a: 0 },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/2-11.mp3', track: 'ÜB 2.11', q: 'Aneta: how does she practise her German?', opts: ['She talks to tourists and does exercises online.', 'She goes to a language course.', 'She travels to Austria.'], a: 0 },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/2-11.mp3', track: 'ÜB 2.11', type: 'type', q: 'Which city does Aneta come from?', a: ['Prag', 'aus Prag'], ph: 'Stadt …' },
        { ref: 'ÜB 7b', t: 'type', q: 'When and where do you learn German? (example)', prompt: 'Write: At the weekend I learn at home.', a: ['Am Wochenende lerne ich zu Hause.', 'Ich lerne am Wochenende zu Hause.'], tip: 'Wo? → zu Hause. Wohin? → nach Hause.' },
        { ref: 'ÜB 8a', t: 'type', q: 'Letter words: write the word with article', prompt: 'A B S _ N D _ R', a: ['der Absender'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 8a', t: 'type', q: 'Letter words: write the word with article', prompt: 'U N T _ R S C H R _ F T', a: ['die Unterschrift'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 8b', t: 'cloze', q: 'Complete the Anrede', prompt: 'Sehr ___ Herr Winkler,', a: ['geehrter'], tip: 'Herr → geehrter / Lieber · Frau → geehrte / Liebe' },
        { ref: 'ÜB 8b', t: 'cloze', q: 'Complete the Anrede (friendly)', prompt: '___ Frau Winkler,', a: ['Liebe'] },
        { ref: 'ÜB 8b', t: 'cloze', q: 'Complete the Gruß', prompt: 'Mit freundlichen ___', a: ['Grüßen'], tip: 'mit + dative plural → Grüßen. But: Viele Grüße.' },
        { ref: 'ÜB 8c', t: 'mc', q: 'Read the invitation. What must you do by Friday?', prompt: 'Liebe Kolleginnen und Kollegen,\nunser Ausflug geht dieses Jahr nach Lübeck.\nWann? am 9. September\nTreffpunkt: 8:30 Uhr vor der Firma\nMöchten Sie mitkommen? Dann schreiben Sie mir bitte bis Freitag eine Mail.\nViele Grüße\nPetra Sander', opts: ['write an e-mail', 'pay for the trip', 'phone Petra Sander'], a: 0 },
        { ref: 'ÜB 8c', t: 'type', q: 'Answer the invitation', prompt: 'Liebe Frau Sander,\nvielen Dank für die Einladung.\n(Write: I would like to come along.)', a: ['Ich [möchte|würde] [gern |sehr gern |]mitkommen.', 'Ich komme [gern|sehr gern] mit.'] },
      ],
    },
    // ------------------------------------------------------------ L8 (KB 9, ÜB 9)
    {
      id: 'c7-l8', title: 'Small Talk im Büro', sub: 'Good topics, bad topics', book: 'KB S. 87 · ÜB S. 94',
      words: ['c7w76', 'c7w77', 'c7w78', 'c7w79', 'c7w80', 'c7w81', 'c7w82', 'c7w83', 'c7w84', 'c7w85', 'c7w86', 'c7w87', 'c7w88', 'c7w89', 'c7w90', 'c7w91'],
      items: [
        T('Small Talk', `<b>Wetter:</b> Heute ist es wieder heiß, oder? · <b>Wochenende:</b> Wie war Ihr Wochenende? · <b>Sport:</b> Mögen Sie Fußball?<br>
          <b>Familie:</b> Wie geht es den Kindern?<br><br>
          <b>…, oder?</b> at the end of a sentence invites the other person to agree.<br>
          Ending: <i>Einen schönen Tag noch! – Danke, Ihnen auch.</i>`),
        { ref: 'KB 9a', t: 'mc', q: 'Lunch break with a new colleague. Which topic is safest?', opts: ['das Wetter', 'das Geld', 'die Religion'], a: 0 },
        { ref: 'KB 9b', t: 'audio', src: 'kb/2-11.mp3', track: 'KB 2.11', q: 'Conversation 1: what do they talk about?', opts: ['das Wetter', 'der Sport', 'die Arbeit'], a: 0 },
        { ref: 'KB 9b', t: 'audio', src: 'kb/2-11.mp3', track: 'KB 2.11', q: 'Conversation 2: what do they talk about?', opts: ['Sport', 'Filme und Serien', 'das Wochenende'], a: 0 },
        { ref: 'KB 9b', t: 'audio', src: 'kb/2-11.mp3', track: 'KB 2.11', q: 'Conversation 3: what do they talk about?', opts: ['das Wochenende', 'das Wetter', 'Politik'], a: 0 },
        { ref: 'KB 9b', t: 'audio', src: 'kb/2-11.mp3', track: 'KB 2.11', q: 'Conversation 2: what was the result of the match?', opts: ['3 : 2', '2 : 3', '3 : 0'], a: 0 },
        { ref: 'KB 9c', t: 'mc', q: 'Read. Which topic is good for small talk?', prompt: TALK, opts: ['Serien', 'Krankheiten', 'Politik'], a: 0 },
        { ref: 'KB 9c', t: 'mc', q: 'Read. Which topic is NOT good?', prompt: TALK, opts: ['Geld', 'Urlaub', 'Sport'], a: 0 },
        RF('KB 9c', `${TALK}\n\nMan kann auch nach den Kindern fragen.`, true),
        { ref: 'KB 9d', t: 'match', q: 'Which topic?', speakLeft: false, pairs: [['Ach, es regnet schon wieder.', 'Wetter'], ['Endlich Freitag! Was machen Sie morgen?', 'Wochenende'], ['Mögen Sie Tennis?', 'Sport'], ['Wie alt ist Ihr Sohn?', 'Familie']] },
        { ref: 'KB 9e', t: 'mc', q: 'Your colleague says: "Schrecklich, dieses Wetter, oder?" You say:', opts: ['Ja, es ist wirklich zu kalt.', 'Ja, um neun Uhr.', 'Nein, ich war beim Chef.'], a: 0 },
        { ref: 'KB 9e', t: 'speak', q: 'Start a conversation', a: 'Guten Morgen! Heute ist es wieder heiß, oder?' },
        { ref: 'KB 9e', t: 'speak', q: 'Ask about the weekend', a: 'Na, wie war Ihr Wochenende?' },
        { ref: 'ÜB 9', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Wie war Ihr ___? ● Sehr schön, danke. Wir waren am Sonntag am See. (Wetter · Wochenende · Arbeit)', a: ['Wochenende'] },
        { ref: 'ÜB 9', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Das ___ ist heute super, oder? ● Ja, endlich Sonne! (Wetter · Wochenende · Tochter)', a: ['Wetter'] },
        { ref: 'ÜB 9', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Geht Ihre ___ schon in die Schule? ● Ja, sie ist jetzt sieben. (Tochter · Sommer · Arbeit)', a: ['Tochter'] },
        { ref: 'ÜB 9', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Fahren Sie immer mit dem Bus zur ___? ● Nein, im Sommer fahre ich Rad. (Arbeit · Familie · Wetter)', a: ['Arbeit'] },
      ],
    },
    // ------------------------------------------------------------ L9 (ÜB R1–R3)
    {
      id: 'c7-l9', title: 'Das kann ich', sub: 'Self-check (ÜB p. 95)', book: 'ÜB S. 95',
      items: [
        { ref: 'ÜB R1', t: 'type', q: 'Wohin gehen Sie?', prompt: 'um 8 Uhr · die Arbeit', a: ['Um [8|acht] Uhr [gehe|fahre] ich [zur|zu der] Arbeit.', 'Ich [gehe|fahre] um [8|acht] Uhr [zur|zu der] Arbeit.', '[Zur|zu der] Arbeit.'] },
        { ref: 'ÜB R1', t: 'type', q: 'Wo sind Sie?', prompt: 'am Nachmittag · der Friseur', a: ['Am Nachmittag bin ich [beim|bei dem] Friseur.', 'Ich bin am Nachmittag [beim|bei dem] Friseur.', '[Beim|bei dem] Friseur.'] },
        { ref: 'ÜB R1', t: 'type', q: 'Wohin gehen Sie?', prompt: 'mittags · der Supermarkt', a: ['Mittags [gehe|fahre] ich [zum|zu dem|in den] Supermarkt.', 'Ich [gehe|fahre] mittags [zum|zu dem|in den] Supermarkt.', '[Zum|zu dem|in den] Supermarkt.'] },
        { ref: 'ÜB R2', t: 'order', q: 'You want to write and print a text. What do you do?', prompt: 'Put the steps in order.', a: 'Zuerst muss ich den Computer hochfahren. Dann schreibe ich den Text. Danach speichere ich die Datei. Zum Schluss drucke ich den Text.', words: ['Zuerst muss ich den Computer hochfahren.', 'Dann schreibe ich den Text.', 'Danach speichere ich die Datei.', 'Zum Schluss drucke ich den Text.'] },
        { ref: 'ÜB R2', t: 'cloze', q: 'Complete', prompt: 'Zuerst ___ ich den Computer ___. (hochfahren)', a: ['fahre, hoch'], ph: 'zwei Teile, mit Komma …' },
        { ref: 'ÜB R3', t: 'mc', q: 'Read the letter. How do you answer?', prompt: 'Sehr geehrte Kolleginnen und Kollegen,\nam 14. Juni um 16 Uhr feiern wir unser Sommerfest im Hof der Firma. Haben Sie Zeit? Bitte antworten Sie bis zum 1. Juni.\nMit freundlichen Grüßen\nAnton Huber', opts: ['Sehr geehrter Herr Huber, vielen Dank für die Einladung. Ich komme gern.', 'Sehr geehrte Herr Huber, ich habe morgen Geburtstag.', 'Mit freundlichen Grüßen, Herr Huber. Ich komme.'], a: 0 },
        { ref: 'ÜB R3', t: 'type', q: 'Write the formal greeting at the start', prompt: 'to Herr Huber', a: ['Sehr geehrter Herr Huber,'] },
        { ref: 'ÜB R3', t: 'type', q: 'You can\'t come. Write one sentence', prompt: 'Write: Unfortunately I have no time on 14 June. (am 14. Juni)', a: ['Leider habe ich am [14.|14|vierzehnten] Juni keine Zeit.', 'Am [14.|14|vierzehnten] Juni habe ich leider keine Zeit.', 'Ich habe am [14.|14|vierzehnten] Juni leider keine Zeit.', 'Ich habe leider am [14.|14|vierzehnten] Juni keine Zeit.'] },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c7-test', kind: 'test', title: 'Kapiteltest 7', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Choose', prompt: 'Ich fahre mit ___ Bus ins Büro.', opts: ['dem', 'den', 'der'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Sie telefoniert mit ___ Kundin.', opts: ['einer', 'eine', 'einem'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Wir feiern mit den ___.', opts: ['Kindern', 'Kinder', 'Kind'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Ich habe Zahnschmerzen. Ich gehe ___ Zahnarzt.', opts: ['zum', 'beim', 'vom'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Tom ist nicht hier. Er ist ___ Chefin.', opts: ['bei der', 'zur', 'von der'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Gerade kommt Mia ___ Bank.', opts: ['aus der', 'in der', 'zur'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Heute Abend bin ich ___ Lena.', opts: ['bei', 'beim', 'zu'], a: 0 },
        { t: 'mc', q: '"Hast du keinen Hunger?" – You are very hungry. You say:', opts: ['Doch!', 'Ja!', 'Nein!'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Das WLAN ist langsam, ___ es geht.', opts: ['aber', 'oder', 'doch'], a: 0 },
        { t: 'mc', q: 'Which question fits?', prompt: '● Mit einer Freundin.', opts: ['Mit wem fährst du?', 'Wohin fährst du?', 'Wer fährt mit?'], a: 0 },
        { t: 'mc', q: 'What do you do with a file?', opts: ['speichern', 'eingeben', 'hochfahren'], a: 0 },
        { t: 'mc', q: 'Formal letter to a woman:', opts: ['Sehr geehrte Frau Klein,', 'Sehr geehrter Frau Klein,', 'Mit freundlichen Grüßen Frau Klein,'], a: 0 },
        { t: 'mc', q: 'Which topic is NOT good for small talk at work?', opts: ['Krankheiten', 'Urlaub', 'Wetter'], a: 0 },
        { t: 'mc', q: 'Listen to the word. Is it st or scht?', say: 'Stunde', prompt: 'Stunde', opts: ['scht', 'st'], a: 0 },
        { t: 'cloze', q: 'Short form', prompt: 'Ich gehe ___ Post. (zu + der)', a: ['zur'] },
        { t: 'cloze', q: 'Complete', prompt: 'Zuerst ___ ich das Passwort ein. (eingeben)', a: ['gebe'] },
        { t: 'cloze', q: 'Accusative or dative?', prompt: 'Ich helfe ___ Nachbarin. (die)', a: ['der'] },
        { t: 'cloze', q: 'Complete', prompt: 'Mein Akku ist ___. Kann ich dein Handy verwenden? (empty)', a: ['leer'] },
        { t: 'cloze', q: 'Complete the Gruß', prompt: '___ freundlichen Grüßen', a: ['Mit'] },
        { t: 'type', q: 'Join with aber', prompt: 'Ich bin müde. Ich muss arbeiten.', a: ['Ich bin müde, aber ich muss arbeiten.'] },
        { t: 'type', q: 'Plural (with die)', prompt: 'das Passwort', a: ['die Passwörter'] },
        { t: 'type', q: 'Translate', prompt: 'I am going home.', a: ['Ich gehe [jetzt |]nach Hause.', 'Ich fahre [jetzt |]nach Hause.'] },
        { t: 'order', q: 'Build the sentence', prompt: 'Then I print the text.', a: 'Dann drucke ich den Text.', words: ['Dann', 'drucke', 'ich', 'den', 'Text.'], extra: ['dem'] },
        { t: 'order', q: 'Build the question', prompt: 'Who do you have to talk to?', a: 'Mit wem musst du sprechen?', words: ['Mit', 'wem', 'musst', 'du', 'sprechen?'], extra: ['wen'] },
        { t: 'dictation', q: 'Listen and write', say: 'Um drei Uhr bin ich beim Chef.', a: ['Um drei Uhr bin ich beim Chef.', 'Um 3 Uhr bin ich beim Chef.'] },
        { t: 'mc', q: 'Read and answer', prompt: 'Am Vormittag war Nora bei einer Kundin. Um 14 Uhr hat sie eine Besprechung mit dem Chef und danach muss sie noch einen Bericht schreiben.\n\nWas macht Nora zuletzt?', opts: ['Sie schreibt einen Bericht.', 'Sie spricht mit dem Chef.', 'Sie besucht eine Kundin.'], a: 0 },
      ],
    },
  ],
};
