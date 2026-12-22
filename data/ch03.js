// Kapitel 3 — In Hamburg
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const ch03 = {
  n: 3,
  title: 'In Hamburg',
  goals: 'places and buildings · asking about places · ein/der/kein · transport · asking the way · months and seasons',
  tracks: [...Array.from({ length: 17 }, (_, i) => `kb/1-${i + 21}.mp3`),
           ...Array.from({ length: 8 }, (_, i) => `ub/1-${i + 28}.mp3`)],

  words: [
    { id: 'c3w01', de: 'die Stadt', pl: 'die Städte', en: 'city, town' },
    { id: 'c3w02', de: 'der Mensch', pl: 'die Menschen', en: 'person' },
    { id: 'c3w03', de: 'das Haus', pl: 'die Häuser', en: 'house' },
    { id: 'c3w04', de: 'das Rathaus', pl: 'die Rathäuser', en: 'town hall' },
    { id: 'c3w05', de: 'das Konzerthaus', pl: 'die Konzerthäuser', en: 'concert hall' },
    { id: 'c3w06', de: 'die Kirche', pl: 'die Kirchen', en: 'church' },
    { id: 'c3w07', de: 'der Turm', pl: 'die Türme', en: 'tower' },
    { id: 'c3w08', de: 'das Hotel', pl: 'die Hotels', en: 'hotel' },
    { id: 'c3w09', de: 'die Brücke', pl: 'die Brücken', en: 'bridge' },
    { id: 'c3w10', de: 'der Park', pl: 'die Parks', en: 'park' },
    { id: 'c3w11', de: 'der Markt', pl: 'die Märkte', en: 'market' },
    { id: 'c3w12', de: 'der Bahnhof', pl: 'die Bahnhöfe', en: 'train station' },
    { id: 'c3w13', de: 'der Hafen', pl: 'die Häfen', en: 'port, harbour' },
    { id: 'c3w14', de: 'der See', pl: 'die Seen', en: 'lake' },
    { id: 'c3w15', de: 'der Fluss', pl: 'die Flüsse', en: 'river' },
    { id: 'c3w16', de: 'das Meer', pl: 'die Meere', en: 'sea' },
    { id: 'c3w17', de: 'sehen (er sieht)', en: 'to see' },
    { id: 'c3w18', de: 'interessant', en: 'interesting' },
    { id: 'c3w19', de: 'schön', en: 'beautiful, nice' },
    { id: 'c3w20', de: 'der Meter', pl: 'die Meter', en: 'metre' },
    { id: 'c3w21', de: 'der Kilometer', pl: 'die Kilometer', en: 'kilometre' },
    { id: 'c3w22', de: 'lang', en: 'long' },
    { id: 'c3w23', de: 'breit', en: 'wide' },
    { id: 'c3w24', de: 'hoch', en: 'high, tall' },
    { id: 'c3w25', de: 'über (über 100 Jahre alt)', en: 'over, more than' },
    { id: 'c3w26', de: 'die Kosten (Pl.)', en: 'costs' },
    { id: 'c3w27', de: 'zu Fuß gehen', en: 'to walk, go on foot' },
    { id: 'c3w28', de: 'das Fahrrad', pl: 'die Fahrräder', en: 'bicycle' },
    { id: 'c3w29', de: 'der Bus', pl: 'die Busse', en: 'bus' },
    { id: 'c3w30', de: 'die Straßenbahn', pl: 'die Straßenbahnen', en: 'tram' },
    { id: 'c3w31', de: 'der Zug', pl: 'die Züge', en: 'train' },
    { id: 'c3w32', de: 'die U-Bahn', pl: 'die U-Bahnen', en: 'underground, metro' },
    { id: 'c3w33', de: 'die S-Bahn', pl: 'die S-Bahnen', en: 'suburban train' },
    { id: 'c3w34', de: 'das Schiff', pl: 'die Schiffe', en: 'ship' },
    { id: 'c3w35', de: 'das Flugzeug', pl: 'die Flugzeuge', en: 'plane' },
    { id: 'c3w36', de: 'die Fahrkarte', pl: 'die Fahrkarten', en: 'ticket (bus, train)' },
    { id: 'c3w37', de: 'schnell', en: 'fast, quick' },
    { id: 'c3w38', de: 'der Weg', pl: 'die Wege', en: 'way, route' },
    { id: 'c3w39', de: 'Wo ist bitte …?', en: 'Where is … please?' },
    { id: 'c3w40', de: 'Das ist ganz einfach.', en: 'That\'s really easy.' },
    { id: 'c3w41', de: 'rechts', en: 'right' },
    { id: 'c3w42', de: 'links', en: 'left' },
    { id: 'c3w43', de: 'geradeaus', en: 'straight ahead' },
    { id: 'c3w44', de: 'genau', en: 'exactly' },
    { id: 'c3w45', de: 'das Ziel', pl: 'die Ziele', en: 'destination, goal' },
    { id: 'c3w46', de: 'das Festival', pl: 'die Festivals', en: 'festival' },
    { id: 'c3w47', de: 'das Ticket', pl: 'die Tickets', en: 'ticket (event)' },
    { id: 'c3w48', de: 'das Konzert', pl: 'die Konzerte', en: 'concert' },
    { id: 'c3w49', de: 'das Orchester', pl: 'die Orchester', en: 'orchestra' },
    { id: 'c3w50', de: 'der Film', pl: 'die Filme', en: 'film' },
    { id: 'c3w51', de: 'der Schauspieler / die Schauspielerin', en: 'actor / actress' },
    { id: 'c3w52', de: 'der Gast', pl: 'die Gäste', en: 'guest' },
    { id: 'c3w53', de: 'das Publikum (Sg.)', en: 'audience' },
    { id: 'c3w54', de: 'die Jahreszeit', pl: 'die Jahreszeiten', en: 'season' },
    { id: 'c3w55', de: 'der Frühling', en: 'spring' },
    { id: 'c3w56', de: 'der Sommer', en: 'summer' },
    { id: 'c3w57', de: 'der Herbst', en: 'autumn' },
    { id: 'c3w58', de: 'der Winter', en: 'winter' },
    { id: 'c3w59', de: 'der Monat', pl: 'die Monate', en: 'month' },
    { id: 'c3w60', de: 'Januar, Februar, März, April, Mai, Juni', en: 'January – June' },
    { id: 'c3w61', de: 'Juli, August, September, Oktober, November, Dezember', en: 'July – December' },
    { id: 'c3w62', de: 'das Glück (So ein Glück!)', en: 'luck (What luck!)' },
    { id: 'c3w63', de: 'heute', en: 'today' },
    { id: 'c3w64', de: 'jetzt', en: 'now' },
  ],

  grammar: [
    { title: 'ein / eine and der / das / die', html: `
      <table><tr><th></th><th>indefinite (new)</th><th>definite (known)</th></tr>
      <tr><td>masculine</td><td>Das ist <b>ein</b> Turm.</td><td><b>Der</b> Turm ist alt.</td></tr>
      <tr><td>neuter</td><td>Das ist <b>ein</b> Hotel.</td><td><b>Das</b> Hotel heißt „Sonne".</td></tr>
      <tr><td>feminine</td><td>Das ist <b>eine</b> Brücke.</td><td><b>Die</b> Brücke ist lang.</td></tr>
      <tr><td>plural</td><td>Das sind – Häuser.</td><td><b>Die</b> Häuser sind schön.</td></tr></table>
      First time you mention something → <b>ein / eine</b> (no article in the plural). After that, it's known → <b>der / das / die</b>.` },
    { title: 'kein / keine (negation)', html: `
      <table><tr><th></th><th>ein</th><th>kein</th></tr>
      <tr><td>masculine</td><td>ein Bus</td><td><b>kein</b> Bus</td></tr>
      <tr><td>neuter</td><td>ein Fahrrad</td><td><b>kein</b> Fahrrad</td></tr>
      <tr><td>feminine</td><td>eine U-Bahn</td><td><b>keine</b> U-Bahn</td></tr>
      <tr><td>plural</td><td>– Autos</td><td><b>keine</b> Autos</td></tr></table>
      <i>Ist das ein Bus? – Nein, das ist <b>kein</b> Bus, das ist <b>eine</b> Straßenbahn.</i>` },
    { title: 'Imperative with Sie', html: `
      gehen → <b>Gehen Sie</b> links! · fahren → <b>Fahren Sie</b> geradeaus!<br>
      The verb goes to <b>position 1</b>, then <b>Sie</b>. It is the same form as the infinitive.<br>
      <i>Gehen Sie rechts und dann geradeaus. Da ist der Bahnhof.</i>` },
    { title: 'Adjective with sein', html: `
      <i>Der Turm <b>ist</b> 90 Meter <b>hoch</b>.</i> · <i>Die Brücke <b>ist</b> 2 Kilometer <b>lang</b>.</i> · <i>Der Fluss <b>ist</b> sehr <b>breit</b>.</i><br>
      The adjective stays at the end and has <b>no ending</b> after sein.` },
    { title: 'Long and short vowels', html: `
      Long: J<b>a</b>hr, f<b>a</b>hren, s<b>e</b>hen, h<b>ie</b>r, h<b>o</b>ch, g<b>u</b>t · Short: <b>a</b>lt, St<b>a</b>dt, M<b>i</b>tte, S<b>o</b>nntag, Fl<b>u</b>ss.<br>
      A vowel is usually <b>long</b> before h (fahren), as <b>ie</b> (hier) or as a double vowel (Meer, See).<br>
      Before a <b>double consonant</b> (ff, nn, ss, tt …) it is always <b>short</b>: Schi<b>ff</b>, Flu<b>ss</b>, Mi<b>tt</b>e, bi<b>tt</b>e.` },
    { title: 'Months and seasons: im …', html: `
      Januar · Februar · März · April · Mai · Juni · Juli · August · September · Oktober · November · Dezember — all <b>der</b>.<br>
      der Frühling (März–Mai) · der Sommer (Juni–August) · der Herbst (September–November) · der Winter (Dezember–Februar)<br>
      "In July" = <b>im</b> Juli. "In summer" = <b>im</b> Sommer. (im = in dem)<br>
      Compare: <b>am</b> Montag (days) · <b>im</b> Mai (months, seasons).` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 Stadttour (KB 1, ÜB 1)
    {
      id: 'c3-l1', title: 'Eine Stadttour', sub: 'Places and buildings in a city', book: 'KB S. 28–29 · ÜB S. 30',
      words: ['c3w01', 'c3w02', 'c3w03', 'c3w04', 'c3w05', 'c3w06', 'c3w07', 'c3w09', 'c3w12', 'c3w13', 'c3w15', 'c3w16', 'c3w17', 'c3w20', 'c3w21', 'c3w22', 'c3w23', 'c3w24', 'c3w25', 'c3w26'],
      items: [
        T('In der Stadt', `der Bahnhof · der Hafen · der Fluss · der Turm · der See · das Rathaus · das Konzerthaus · das Hotel · die Kirche · die Brücke<br><br>
          Sizes: <i>Der Turm ist 90 Meter <b>hoch</b>. Die Brücke ist 400 Meter <b>lang</b>. Der Fluss ist 300 Meter <b>breit</b>. Das Haus ist <b>über</b> 100 Jahre <b>alt</b>.</i>`),
        { ref: 'KB 1a', t: 'audio', src: 'kb/1-21.mp3', track: 'KB 1.21', q: 'City tour, station 1: which place is it?', opts: ['der Hafen', 'der Bahnhof', 'die Kirche'], a: 0 },
        { ref: 'KB 1a', t: 'audio', src: 'kb/1-22.mp3', track: 'KB 1.22', q: 'Station 2: which place is it?', opts: ['das Rathaus', 'der Bahnhof', 'das Konzerthaus'], a: 1 },
        { ref: 'KB 1a', t: 'audio', src: 'kb/1-24.mp3', track: 'KB 1.24', q: 'Station 4: which place is it?', opts: ['die Kirche', 'der Hafen', 'das Rathaus'], a: 0 },
        { ref: 'KB 1a', t: 'audio', src: 'kb/1-25.mp3', track: 'KB 1.25', q: 'Station 5: which place is it?', opts: ['der Bahnhof', 'die Kirche', 'das Konzerthaus'], a: 2 },
        { ref: 'KB 1a', t: 'audio', src: 'kb/1-22.mp3', track: 'KB 1.22', type: 'type', q: 'How many trains leave the station per day? (digits)', a: ['720'], ph: 'Zahl …' },
        { ref: 'KB 1b', t: 'mc', q: 'Read. What is it?', prompt: 'Hier fahren jeden Tag 500 Züge. In 4 Stunden ist man in Berlin.', opts: ['der Bahnhof', 'die Kirche', 'das Rathaus'], a: 0 },
        { ref: 'KB 1b', t: 'mc', q: 'Read. What is it?', prompt: 'Hier spielen Orchester aus der ganzen Welt. Es gibt Platz für 2.000 Gäste.', opts: ['der Hafen', 'das Konzerthaus', 'der Bahnhof'], a: 1 },
        { ref: 'KB 1b', t: 'mc', q: 'Read. What is it?', prompt: 'Hier arbeitet die Bürgermeisterin. Das Haus ist über 300 Jahre alt.', opts: ['das Rathaus', 'das Konzerthaus', 'die Kirche'], a: 0 },
        { ref: 'KB 1b', t: 'mc', q: 'Read. What is it?', prompt: 'Hier kommen Schiffe aus 80 Ländern an.', opts: ['die Kirche', 'der Hafen', 'das Rathaus'], a: 1 },
        { ref: 'KB 1c', t: 'cloze', q: 'Read and complete the number', prompt: 'Der Dom in Köln ist 157 Meter hoch. Jeden Tag kommen circa 20.000 Besucher.\n\nDom: Turm ___ Meter hoch', a: ['157'], ph: 'Zahl …' },
        { ref: 'KB 1c', t: 'cloze', q: 'Read and complete the number', prompt: 'Der Dom in Köln ist 157 Meter hoch. Jeden Tag kommen circa 20.000 Besucher.\n\nDom: ___ Besucher pro Tag', a: ['20.000', '20000', '20 000'], ph: 'Zahl …' },
        { ref: 'KB 1c', t: 'cloze', q: 'Read and complete the number', prompt: 'Die Brücke ist 400 Meter lang. Hier fahren jeden Tag über 1.000 Züge.\n\nBrücke: ___ Meter lang', a: ['400'], ph: 'Zahl …' },
        { ref: 'KB 1d', t: 'type', q: 'Write about a city (example)', prompt: 'Write: My city is Frankfurt. The river is called Main.', a: ['Meine Stadt [ist|heißt] Frankfurt[. Der| und der] Fluss heißt [Main|der Main].'] },
        { ref: 'ÜB 1a', t: 'cloze', q: 'Complete the text', prompt: 'In Leipzig ist ein großer ___. Hier fahren jeden Tag viele Züge. (Bahnhof · Fluss · Menschen)', a: ['Bahnhof'] },
        { ref: 'ÜB 1a', t: 'cloze', q: 'Complete the text', prompt: 'In Leipzig wohnen circa 600.000 ___. (Bahnhof · Städte · Menschen)', a: ['Menschen'] },
        { ref: 'ÜB 1a', t: 'cloze', q: 'Complete the text', prompt: 'Der Rhein ist ein ___. Hier fahren Schiffe bis nach Basel. (Fluss · Zug · Bahnhof)', a: ['Fluss'] },
        { ref: 'ÜB 1b', t: 'type', q: 'Find the word in the word snake', prompt: 'QETURMWALO', a: ['Turm'], ph: 'Wort …' },
        { ref: 'ÜB 1b', t: 'type', q: 'Find the word in the word snake', prompt: 'ZEPBREITUM', a: ['breit'], ph: 'Wort …' },
        { ref: 'ÜB 1b', t: 'cloze', q: 'Complete the text', prompt: 'Der Turm ist 60 Meter ___. (hoch · lang · alt)', a: ['hoch'] },
        { ref: 'ÜB 1b', t: 'cloze', q: 'Complete the text', prompt: 'Die Brücke ist 2 Kilometer ___. (hoch · lang · alt)', a: ['lang'] },
        { ref: 'ÜB 1c', t: 'type', q: 'Write the noun with article and plural', prompt: 'T*RM', a: ['der Turm, die Türme', 'der Turm die Türme'], ph: 'der …, die …' },
        { ref: 'ÜB 1c', t: 'type', q: 'Write the noun with article and plural', prompt: 'H*F*N', a: ['der Hafen, die Häfen', 'der Hafen die Häfen'], ph: 'der …, die …' },
        { ref: 'ÜB 1c', t: 'type', q: 'Write the noun with article and plural', prompt: 'K*RCH*', a: ['die Kirche, die Kirchen', 'die Kirche die Kirchen'], ph: 'die …, die …' },
        { ref: 'ÜB 1d', t: 'mc', q: 'Your notes say "Fluss: Rhein · See: –". Which sentence fits?', opts: ['Der Fluss heißt Rhein.', 'Der See heißt Rhein.', 'Der Fluss ist ein See.'], a: 0 },
        { t: 'speak', q: 'Say it out loud', a: 'Der Turm ist hundert Meter hoch.' },
      ],
    },
    // ------------------------------------------------------------ L2 Taxifahrt (KB 2–3, ÜB 2–3)
    {
      id: 'c3-l2', title: 'Die Taxifahrt', sub: 'Asking about places · der, das, die', book: 'KB S. 30 · ÜB S. 31–32',
      words: ['c3w08', 'c3w10', 'c3w11', 'c3w14', 'c3w18', 'c3w19'],
      items: [
        T('Was ist das?', `<b>Was ist das?</b> – Das ist das Rathaus.<br>
          <b>Ist das eine Kirche?</b> – Ja, das ist die Marienkirche. / Nein, das ist das Museum.<br><br>
          Saying hello in D-A-CH: <b>Moin!</b> (north Germany) · <b>Grüß Gott!</b> (south Germany, Austria) · <b>Grüezi!</b> (Switzerland)`),
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-26.mp3', track: 'KB 1.26', q: 'The taxi ride: which place does the driver NOT mention?', opts: ['der Hafen', 'der Bahnhof', 'das Rathaus'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-26.mp3', track: 'KB 1.26', q: 'The passenger asks about a lake. What is it really?', opts: ['a river', 'a lake', 'the sea'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-26.mp3', track: 'KB 1.26', q: 'How much is the taxi ride?', opts: ['13,70 €', '30,70 €', '13,17 €'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-27.mp3', track: 'KB 1.27', q: 'Which greeting is NOT in the recording?', opts: ['Servus!', 'Moin!', 'Grüezi!'], a: 0 },
        { ref: 'KB 2a', t: 'mc', q: 'You are in Munich. How do people often say hello?', opts: ['Grüß Gott!', 'Moin!', 'Grüezi!'], a: 0 },
        { ref: 'KB 2a', t: 'mc', q: 'You are in Zurich. How do people often say hello?', opts: ['Moin!', 'Grüezi!', 'Grüß Gott!'], a: 1 },
        { ref: 'KB 2b', t: 'mc', q: 'Read the dialogue and answer', prompt: '○ Guten Tag. Zum Bahnhof, bitte.\n● Moin. Gern. Sie sind neu hier?\n○ Ja. Ist das ein Museum?\n● Nein, das ist das Theater. Und da rechts ist der Park.\n○ Und wie heißt der Fluss?\n● Das ist die Weser.\n\nWhat is the river called?', opts: ['die Weser', 'der Park', 'das Theater'], a: 0 },
        { ref: 'KB 2b', t: 'mc', q: 'Same dialogue: is the building a museum?', prompt: '○ Ist das ein Museum?\n● Nein, das ist das Theater.', opts: ['No, it\'s the theatre.', 'Yes, it\'s a museum.', 'No, it\'s the park.'], a: 0 },
        { ref: 'KB 2c', t: 'mc', q: 'der, das or die?', prompt: '___ Theater', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'KB 2c', t: 'mc', q: 'der, das or die?', prompt: '___ Park', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'KB 2c', t: 'mc', q: 'der, das or die?', prompt: '___ Brücke', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'KB 2c', t: 'mc', q: 'der, das or die?', prompt: '___ See', opts: ['der', 'das', 'die'], a: 0, tip: 'der See = the lake · die See = the sea (the usual word for sea is das Meer).' },
        { ref: 'KB 3', t: 'match', q: 'Article groups: nouns from chapters 1–3', pairs: [['der', 'Turm'], ['das', 'Handy'], ['die', 'Adresse']] },
        { ref: 'KB 3', t: 'match', q: 'Article groups: nouns from chapters 1–3', pairs: [['der', 'Beruf'], ['das', 'Rathaus'], ['die', 'Stadt']] },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-28.mp3', track: 'ÜB 1.28', q: 'Taxi ride in Bremen: which place does the driver show first?', opts: ['das Rathaus', 'der Bahnhof', 'das Museum'], a: 0 },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-28.mp3', track: 'ÜB 1.28', q: 'Which place comes just before the hotel?', opts: ['der Bahnhof', 'der Dom', 'das Theater'], a: 0 },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-28.mp3', track: 'ÜB 1.28', q: 'The passenger asks "Is that a museum?" What is it?', opts: ['a theatre for musicals', 'a church', 'a cinema'], a: 0 },
        { ref: 'ÜB 2b', t: 'audio', src: 'ub/1-29.mp3', track: 'ÜB 1.29', type: 'type', q: 'How old is the theatre? (digits)', a: ['110'], ph: 'Zahl …' },
        { ref: 'ÜB 2b', t: 'audio', src: 'ub/1-29.mp3', track: 'ÜB 1.29', q: 'Where does the passenger want to go, and what does it cost?', opts: ['to the station, 11 €', 'to the hotel, 10 €', 'to the station, 10 €'], a: 0 },
        { ref: 'ÜB 2b', t: 'order', q: 'Put the taxi dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Zum Hotel Krone, bitte. Gern. Kennen Sie Kiel? Nein. Ist das eine Kirche? Ja, das ist die Nikolaikirche.', words: ['Zum Hotel Krone, bitte.', 'Gern. Kennen Sie Kiel?', 'Nein. Ist das eine Kirche?', 'Ja, das ist die Nikolaikirche.'] },
        { ref: 'ÜB 2c', t: 'type', q: 'Write the noun with article and plural', prompt: 'Hotel', a: ['das Hotel, die Hotels', 'das Hotel die Hotels'], ph: '…, die …' },
        { ref: 'ÜB 2c', t: 'type', q: 'Write the noun with article and plural', prompt: 'Fluss', a: ['der Fluss, die Flüsse', 'der Fluss die Flüsse'], ph: '…, die …' },
        { ref: 'ÜB 2c', t: 'type', q: 'Write the noun with article and plural', prompt: 'Museum', a: ['das Museum, die Museen', 'das Museum die Museen'], ph: '…, die …' },
        { ref: 'ÜB 3', t: 'mc', q: 'Which article?', prompt: '___ Stadt', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'ÜB 3', t: 'mc', q: 'Which article?', prompt: '___ Schiff', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'ÜB 3', t: 'mc', q: 'Which article?', prompt: '___ Zug', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'ÜB 3', t: 'mc', q: 'Which article?', prompt: '___ Taxi', opts: ['der', 'das', 'die'], a: 1 },
        { t: 'speak', q: 'Say it out loud', a: 'Ist das eine Kirche? Nein, das ist das Rathaus.' },
      ],
    },
    // ------------------------------------------------------------ L3 Artikel & Vokale (KB 4–5, ÜB 4–5)
    {
      id: 'c3-l3', title: 'ein oder der?', sub: 'Indefinite and definite article · long and short vowels', book: 'KB S. 31 · ÜB S. 32–33',
      words: [],
      items: [
        T('ein or der?', `<table><tr><th></th><th>new</th><th>known</th></tr>
          <tr><td>m</td><td>Das ist <b>ein</b> Hafen.</td><td><b>Der</b> Hafen ist groß.</td></tr>
          <tr><td>n</td><td>Das ist <b>ein</b> Kino.</td><td><b>Das</b> Kino heißt „Astra".</td></tr>
          <tr><td>f</td><td>Das ist <b>eine</b> Straße.</td><td><b>Die</b> Straße heißt Lindenweg.</td></tr>
          <tr><td>pl</td><td>Das sind – Schiffe.</td><td><b>Die</b> Schiffe sind im Hafen.</td></tr></table>`),
        { ref: 'KB 4a', t: 'cloze', q: 'Indefinite → definite', prompt: 'Das ist ein Hotel. ___ Hotel heißt „Seeblick".', a: ['Das'] },
        { ref: 'KB 4a', t: 'cloze', q: 'Indefinite → definite', prompt: 'Das ist eine Straße. ___ Straße heißt Gartenstraße.', a: ['Die'] },
        { ref: 'KB 4a', t: 'cloze', q: 'Indefinite → definite', prompt: 'Das sind Schiffe. ___ Schiffe kommen aus Norwegen.', a: ['Die'] },
        { ref: 'KB 4b', t: 'cloze', q: 'Indefinite and definite article', prompt: 'Das ist ___ Kino. ___ Kino heißt „Capitol".', a: ['ein, Das', 'ein Das'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 4b', t: 'cloze', q: 'Indefinite and definite article', prompt: 'Das ist ___ Turm. ___ Turm ist 80 Meter hoch.', a: ['ein, Der', 'ein Der'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 4b', t: 'cloze', q: 'Indefinite and definite article', prompt: 'Das ist ___ Kirche. ___ Kirche ist sehr alt.', a: ['eine, Die', 'eine Die'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 4c', t: 'type', q: 'What is it? Write the sentence', prompt: '🏰 Museum', a: ['Das ist ein Museum.'] },
        { ref: 'KB 4c', t: 'type', q: 'What is it? Write the sentence', prompt: '🌉 Brücke', a: ['Das ist eine Brücke.'] },
        { ref: 'KB 4c', t: 'type', q: 'What is it? Write the sentence', prompt: '🌳 Park', a: ['Das ist ein Park.'] },
        { ref: 'ÜB 4a', t: 'mc', q: 'Definite article + ein or eine?', prompt: 'Brücke', opts: ['die Brücke – eine', 'der Brücke – ein', 'das Brücke – ein'], a: 0 },
        { ref: 'ÜB 4a', t: 'mc', q: 'Definite article + ein or eine?', prompt: 'Turm', opts: ['die Turm – eine', 'der Turm – ein', 'das Turm – ein'], a: 1 },
        { ref: 'ÜB 4a', t: 'mc', q: 'Definite article + ein or eine?', prompt: 'Hotel', opts: ['der Hotel – ein', 'die Hotel – eine', 'das Hotel – ein'], a: 2 },
        { ref: 'ÜB 4b', t: 'cloze', q: 'ein, eine or – ?', prompt: 'Basel ist ___ Stadt.', a: ['eine'] },
        { ref: 'ÜB 4b', t: 'cloze', q: 'ein, eine or – ?', prompt: 'Lehrer ist ___ Beruf.', a: ['ein'] },
        { ref: 'ÜB 4b', t: 'cloze', q: 'ein, eine or – ? (Type - for no article)', prompt: 'In der Altstadt sind ___ Häuser.', a: ['-', '–'], ph: '- = kein Artikel', tip: 'Plural: no indefinite article.' },
        { ref: 'ÜB 4c', t: 'cloze', q: 'ein/eine/– and der/das/die', prompt: 'Das ist ___ Zug. ___ Zug fährt nach Wien.', a: ['ein, Der', 'ein Der'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 4c', t: 'cloze', q: 'ein/eine/– and der/das/die', prompt: 'Das sind ___ Brücken. ___ Brücken sind sehr lang.', a: ['-, Die', '–, Die', '- Die', '– Die'], ph: '- = kein Artikel', tip: 'Plural: no ein, but die.' },
        { ref: 'ÜB 4c', t: 'cloze', q: 'ein/eine/– and der/das/die', prompt: 'Linz ist ___ Stadt in Österreich. ___ Stadt liegt an der Donau.', a: ['eine, Die', 'eine Die'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-28.mp3', track: 'KB 1.28', q: 'Listen to the a-words. Is the a in "Hafen" long or short?', opts: ['long', 'short'], a: 0 },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-28.mp3', track: 'KB 1.28', q: 'Listen to the i-words. Is the i in "Mitte" long or short?', opts: ['long', 'short'], a: 1 },
        { ref: 'KB 5a', t: 'mc', q: 'Listen. Is the vowel long or short?', say: 'Meer', opts: ['long', 'short'], a: 0, tip: 'Double vowel (ee) = long.' },
        { ref: 'KB 5a', t: 'mc', q: 'Listen. Is the vowel long or short?', say: 'Schiff', opts: ['long', 'short'], a: 1, tip: 'Double consonant (ff) = short.' },
        { ref: 'KB 5a', t: 'mc', q: 'Listen. Is the vowel long or short?', say: 'Zug', opts: ['long', 'short'], a: 0 },
        { ref: 'KB 5b', t: 'speak', q: 'Say it: long, then short', a: 'Meer, Mitte' },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-30.mp3', track: 'ÜB 1.30', q: 'Word 3: "Land". Long or short vowel?', opts: ['long', 'short'], a: 1 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-30.mp3', track: 'ÜB 1.30', q: 'Word 7: "gut". Long or short vowel?', opts: ['long', 'short'], a: 0 },
        { ref: 'ÜB 5a', t: 'mc', q: 'Is the vowel long or short?', say: 'Stadt', opts: ['long', 'short'], a: 1 },
        { ref: 'ÜB 5a', t: 'mc', q: 'Is the vowel long or short?', say: 'Weg', opts: ['long', 'short'], a: 0 },
        { ref: 'ÜB 5b', t: 'speak', q: 'Listen and repeat', a: 'Der Fluss ist lang.' },
        { ref: 'ÜB 5c', t: 'audio', src: 'ub/1-31.mp3', track: 'ÜB 1.31', q: 'Listen to the o-words. Is the o in "Foto" long or short?', opts: ['long', 'short'], a: 0 },
        { ref: 'ÜB 5c', t: 'audio', src: 'ub/1-31.mp3', track: 'ÜB 1.31', q: 'Listen to the i-words. Is the i in "Film" long or short?', opts: ['long', 'short'], a: 1 },
        { ref: 'ÜB 5c', t: 'mc', q: 'Which word has a SHORT vowel?', opts: ['Kirche', 'hier', 'sehen'], a: 0 },
        { ref: 'ÜB 5c', t: 'mc', q: 'Which word has a LONG vowel?', opts: ['Bus', 'Fluss', 'Uhr'], a: 2 },
      ],
    },
    // ------------------------------------------------------------ L4 Kein Glück?! (KB 6, ÜB 6)
    {
      id: 'c3-l4', title: 'Kein Glück?!', sub: 'Transport · kein / keine', book: 'KB S. 32 · ÜB S. 33–34',
      words: ['c3w27', 'c3w28', 'c3w29', 'c3w30', 'c3w31', 'c3w32', 'c3w33', 'c3w34', 'c3w35', 'c3w36', 'c3w37', 'c3w62', 'c3w63', 'c3w64'],
      items: [
        T('Transport and kein', `der Bus · der Zug · das Fahrrad · das Auto · das Schiff · das Flugzeug · die U-Bahn · die S-Bahn · die Straßenbahn · zu Fuß gehen<br><br>
          <b>kein</b> (m, n) · <b>keine</b> (f, plural):<br>
          <i>Ist das ein Bus? – Nein, das ist <b>kein</b> Bus. Das ist <b>eine</b> Straßenbahn.</i><br>
          <i>Sind das Autos? – Nein, das sind <b>keine</b> Autos. Das sind Busse.</i>`),
        { ref: 'KB 6a', t: 'mc', q: 'Which word fits?', prompt: 'Tim is pedalling to work.', opts: ['das Fahrrad', 'der Bus', 'die U-Bahn'], a: 0 },
        { ref: 'KB 6a', t: 'mc', q: 'Which word fits?', prompt: 'Lea goes down the stairs to the underground train.', opts: ['zu Fuß gehen', 'die U-Bahn', 'das Fahrrad'], a: 1 },
        { ref: 'KB 6a', t: 'mc', q: 'Which word fits?', prompt: 'No train, no bus – Ali walks.', opts: ['zu Fuß gehen', 'der Bus', 'die U-Bahn'], a: 0 },
        { ref: 'KB 6b', t: 'mc', q: 'Which situation fits?', prompt: '„Oh nein, mein Fahrrad ist kaputt! Da kommt ein Bus – schnell!"', opts: ['She takes the bus.', 'She cycles.', 'She takes the U-Bahn.'], a: 0 },
        { ref: 'KB 6b', t: 'mc', q: 'Which situation fits?', prompt: '„Heute kein Kurs! So ein Glück!"', opts: ['She is happy: the class is cancelled.', 'She has no ticket.', 'The bus doesn\'t come.'], a: 0 },
        { ref: 'KB 6c', t: 'type', q: 'Answer with kein/keine', prompt: 'Ist das ein Zug? (It\'s a tram.)', a: ['Nein, das ist kein Zug, das ist eine Straßenbahn.', 'Nein, das ist kein Zug. Das ist eine Straßenbahn.'] },
        { ref: 'KB 6c', t: 'type', q: 'Answer with kein/keine', prompt: 'Ist das eine S-Bahn? (It\'s a bus.)', a: ['Nein, das ist keine S-Bahn, das ist ein Bus.', 'Nein, das ist keine S-Bahn. Das ist ein Bus.'] },
        { ref: 'KB 6c', t: 'type', q: 'Answer with kein/keine', prompt: 'Sind das Fahrräder? (They are cars.)', a: ['Nein, das sind keine Fahrräder, das sind Autos.', 'Nein, das sind keine Fahrräder. Das sind Autos.'] },
        { ref: 'ÜB 6a', t: 'match', q: 'Match the transport', pairs: [['das Flugzeug', 'plane'], ['die Straßenbahn', 'tram'], ['die S-Bahn', 'suburban train'], ['das Fahrrad', 'bicycle'], ['der Zug', 'train']] },
        { ref: 'ÜB 6b', t: 'mc', q: 'Word snake: which transport is NOT in it?', prompt: 'SCHIFFTAXIZUGBUS', opts: ['Fahrrad', 'Taxi', 'Zug', 'Schiff'], a: 0 },
        { ref: 'ÜB 6c', t: 'type', q: 'Article and plural', prompt: 'Zug', a: ['der Zug, die Züge', 'der Zug die Züge'], ph: '…, die …' },
        { ref: 'ÜB 6c', t: 'type', q: 'Article and plural', prompt: 'Fahrrad', a: ['das Fahrrad, die Fahrräder', 'das Fahrrad die Fahrräder'], ph: '…, die …' },
        { ref: 'ÜB 6c', t: 'type', q: 'Article and plural', prompt: 'U-Bahn', a: ['die U-Bahn, die U-Bahnen', 'die U-Bahn die U-Bahnen'], ph: '…, die …' },
        { ref: 'ÜB 6d', t: 'cloze', q: 'Add e or nothing (type - for nothing)', prompt: 'Das ist kein___ Zug.', a: ['-', 'kein', 'nichts'], ph: 'e oder - …' },
        { ref: 'ÜB 6d', t: 'cloze', q: 'Add e or nothing (type - for nothing)', prompt: 'Das ist kein___ Fahrkarte.', a: ['e', 'keine'], ph: 'e oder - …' },
        { ref: 'ÜB 6d', t: 'cloze', q: 'Add e or nothing (type - for nothing)', prompt: 'Das sind kein___ Schiffe.', a: ['e', 'keine'], ph: 'e oder - …' },
        { ref: 'ÜB 6e', t: 'mc', q: 'A photo of a bridge. Which is right?', prompt: 'Das ist ___ Turm, das ist eine Brücke.', opts: ['kein', 'keine'], a: 0 },
        { ref: 'ÜB 6e', t: 'mc', q: 'A photo of buses. Which is right?', prompt: 'Das sind ___ Züge, das sind Busse.', opts: ['kein', 'keine'], a: 1 },
        { ref: 'ÜB 6f', t: 'cloze', q: 'In the picture: a car and a woman – no bike.', prompt: 'Auf dem Bild sind ___ Auto und eine Frau, aber ___ Fahrrad.', a: ['ein, kein', 'ein kein'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 6g', t: 'cloze', q: 'ein/eine/–, kein/keine or der/das/die?', prompt: 'Wien ist ___ Land, Wien ist eine Stadt.', a: ['kein'] },
        { ref: 'ÜB 6g', t: 'cloze', q: 'ein/eine/–, kein/keine or der/das/die?', prompt: '○ Ist das ein Café? ● Nein, das ist leider ___ Café.', a: ['kein'] },
        { ref: 'ÜB 6g', t: 'cloze', q: 'ein/eine/–, kein/keine or der/das/die?', prompt: 'In Kiel ist ein Hafen. ___ Hafen ist sehr groß.', a: ['Der'] },
        { ref: 'ÜB 6h', t: 'type', q: 'Write about a city (example)', prompt: 'Write: In Graz there are trams, but no U-Bahn.', a: ['In Graz [gibt es|sind] Straßenbahnen, aber keine [U-Bahn|U-Bahnen].', 'Es gibt in Graz Straßenbahnen, aber keine U-Bahn.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Das ist kein Bus, das ist eine Straßenbahn.' },
      ],
    },
    // ------------------------------------------------------------ L5 Links, rechts, geradeaus (KB 7–8, ÜB 7–8)
    {
      id: 'c3-l5', title: 'Links, rechts, geradeaus', sub: 'Asking the way · imperative with Sie', book: 'KB S. 33 · ÜB S. 35–36',
      words: ['c3w38', 'c3w39', 'c3w40', 'c3w41', 'c3w42', 'c3w43', 'c3w44', 'c3w45'],
      items: [
        T('Asking the way', `<b>Entschuldigung, wo ist bitte der Bahnhof?</b><br>
          – Das ist ganz einfach. <b>Gehen Sie</b> rechts und dann geradeaus. Da ist der Bahnhof.<br>
          – Also hier rechts und dann geradeaus? – Ja, genau. – Vielen Dank! – Bitte, gern.<br><br>
          links ← · geradeaus ↑ · rechts →<br>
          Imperative with Sie: <b>Gehen Sie</b> links! <b>Fahren Sie</b> geradeaus! (verb first)`),
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-30.mp3', track: 'KB 1.30', q: 'Dialogue 1: what is the person looking for?', opts: ['das Theater', 'die Kirche', 'das Rathaus'], a: 0 },
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-31.mp3', track: 'KB 1.31', q: 'Dialogue 2: what is the person looking for?', opts: ['das Hotel', 'die U-Bahn', 'das Theater'], a: 1 },
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-32.mp3', track: 'KB 1.32', q: 'Dialogue 3: what is the person looking for?', opts: ['das Rathaus', 'die U-Bahn', 'das Hotel'], a: 2 },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-30.mp3', track: 'KB 1.30', q: 'Dialogue 1: which way?', opts: ['left, left again, then straight on', 'right, right, then left', 'straight on, then right'], a: 0 },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-31.mp3', track: 'KB 1.31', q: 'Dialogue 2: which way?', opts: ['left, then straight on', 'right, right again, then left', 'straight on, then left'], a: 1 },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-32.mp3', track: 'KB 1.32', q: 'Dialogue 3: which way?', opts: ['left, then right', 'straight on, then right', 'right, then straight on'], a: 1 },
        { ref: 'KB 7c', t: 'order', q: 'Put the dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Entschuldigung, wo ist bitte der Markt? Das ist ganz einfach. Gehen Sie links und dann geradeaus. Also hier links und dann geradeaus? Ja, genau. Vielen Dank.', words: ['Entschuldigung, wo ist bitte der Markt?', 'Das ist ganz einfach. Gehen Sie links und dann geradeaus.', 'Also hier links und dann geradeaus?', 'Ja, genau.', 'Vielen Dank.'] },
        { ref: 'KB 8', t: 'type', q: 'Describe the way', prompt: 'Start: Hotel. The park: go right, then straight on.\n○ Entschuldigung, wo ist der Park?\n● ___', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]rechts[ und dann|, dann|, und dann|, dann gehen Sie| und] geradeaus[.|. Da ist der Park.]'] },
        { ref: 'KB 8', t: 'type', q: 'Describe the way', prompt: 'Start: Bahnhof. The port: go straight on, then left.\n○ Entschuldigung, wo ist der Hafen?\n● ___', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]geradeaus[ und dann|, dann|, und dann|, dann gehen Sie| und] links[.|. Da ist der Hafen.]'] },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/1-32.mp3', track: 'ÜB 1.32', q: 'Dialogue A: which way to the hotel?', opts: ['left, then right, then straight on', 'right, then straight on, then left', 'straight on, then right'], a: 0 },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/1-33.mp3', track: 'ÜB 1.33', q: 'Dialogue B: which way to the café?', opts: ['left, then straight on, then right', 'right, then straight on, then left', 'right, then right again'], a: 1 },
        { ref: 'ÜB 7a', t: 'audio', src: 'ub/1-34.mp3', track: 'ÜB 1.34', q: 'Dialogue C: which way to the town hall?', opts: ['left, straight on, then right', 'right, straight on, then left', 'straight on only'], a: 0 },
        { ref: 'ÜB 7b', t: 'audio', src: 'ub/1-32.mp3', track: 'ÜB 1.32', q: 'Dialogue A: which building is it?', opts: ['Hotel Europa', 'Café Delfino', 'das Rathaus'], a: 0 },
        { ref: 'ÜB 7b', t: 'audio', src: 'ub/1-33.mp3', track: 'ÜB 1.33', q: 'Dialogue B: which building is it?', opts: ['Hotel Europa', 'Café Delfino', 'das Rathaus'], a: 1 },
        { ref: 'ÜB 8a', t: 'cloze', q: 'links, rechts or geradeaus?', prompt: '(→) Gehen Sie hier ___ und dann geradeaus.', a: ['rechts'] },
        { ref: 'ÜB 8a', t: 'cloze', q: 'links, rechts or geradeaus?', prompt: '(↑) Gehen Sie immer ___.', a: ['geradeaus'] },
        { ref: 'ÜB 8a', t: 'cloze', q: 'links, rechts or geradeaus?', prompt: '(←) Dann gehen Sie ___. Da ist das Hotel.', a: ['links'] },
        { ref: 'ÜB 8b', t: 'order', q: 'Write the request', prompt: 'zum Bahnhof / gehen / Sie', a: 'Gehen Sie zum Bahnhof.', words: ['Gehen', 'Sie', 'zum', 'Bahnhof.'] },
        { ref: 'ÜB 8b', t: 'order', q: 'Write the request', prompt: 'mit dem Bus / Sie / fahren', a: 'Fahren Sie mit dem Bus.', words: ['Fahren', 'Sie', 'mit', 'dem', 'Bus.'] },
        { ref: 'ÜB 8c', t: 'type', q: 'Imperative with Sie', prompt: '(rechts gehen)', a: ['Gehen Sie rechts.', 'Gehen Sie rechts!'] },
        { ref: 'ÜB 8c', t: 'type', q: 'Imperative with Sie', prompt: '(zum Hafen fahren)', a: ['Fahren Sie zum Hafen.', 'Fahren Sie zum Hafen!'] },
        { ref: 'ÜB 8c', t: 'type', q: 'Imperative with Sie', prompt: '(200 m geradeaus gehen)', a: ['Gehen Sie 200 m geradeaus.', 'Gehen Sie 200 Meter geradeaus.', 'Gehen Sie 200 m geradeaus!', 'Gehen Sie 200 Meter geradeaus!'] },
        { ref: 'ÜB 8d', t: 'type', q: 'Answer with the arrows', prompt: '○ Wo ist die Kirche, bitte? (→, dann ↑)', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]rechts[ und dann|, dann|, und dann|, dann gehen Sie| und] geradeaus.'] },
        { ref: 'ÜB 8d', t: 'type', q: 'Answer with the arrows', prompt: '○ Ich suche das Museum. (↑, dann ←)', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]geradeaus[ und dann|, dann|, und dann|, dann gehen Sie| und] links.'] },
        { ref: 'ÜB 8e', t: 'speak', q: 'Ask the way', a: 'Entschuldigung, wo ist bitte die U-Bahn?' },
        { ref: 'ÜB 8e', t: 'speak', q: 'Give directions', a: 'Gehen Sie links und dann geradeaus.' },
      ],
    },
    // ------------------------------------------------------------ L6 Events (KB 9, ÜB 9)
    {
      id: 'c3-l6', title: 'Events', sub: 'Texts with international words', book: 'KB S. 34 · ÜB S. 37',
      words: ['c3w46', 'c3w47', 'c3w48', 'c3w49', 'c3w50', 'c3w51', 'c3w52', 'c3w53'],
      items: [
        T('International words', `Many German words look like English: <i>das Theater, das Festival, das Orchester, das Konzert, der Film, das Ticket, der Star, die Musik</i>.<br>
          Tip: read a text first for the words you <b>already know</b> – you'll understand a lot more than you think.`),
        { ref: 'KB 9a', t: 'mc', q: 'Read the event tip. What is it?', prompt: 'Sommerkino im Park, 3.–28. Juli\nJeden Abend um 21:30 Uhr zeigen wir internationale Filme. Tickets: 8 Euro.', opts: ['film', 'music', 'theatre'], a: 0 },
        { ref: 'KB 9a', t: 'mc', q: 'Read the event tip. What is it?', prompt: 'Jazz am Hafen, 14. Mai\nDas Orchester aus New Orleans spielt im Konzerthaus. 20 Uhr, ab 25 Euro.', opts: ['film', 'music', 'theatre'], a: 1 },
        { ref: 'KB 9a', t: 'mc', q: 'Read the event tip. What is it?', prompt: 'Romeo und Julia, 2.–9. März\nSchauspieler aus Wien und Berlin spielen das Stück im Stadttheater.', opts: ['film', 'music', 'theatre'], a: 2 },
        { ref: 'KB 9b', t: 'mc', q: 'Which word is international (similar in English)?', prompt: 'Jeden Abend um 21:30 Uhr zeigen wir internationale Filme.', opts: ['international', 'jeden', 'zeigen'], a: 0 },
        { ref: 'KB 9c', t: 'mc', q: 'Article?', prompt: '___ Orchester', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'KB 9c', t: 'mc', q: 'Article?', prompt: '___ Film', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'KB 9c', t: 'mc', q: 'Article?', prompt: '___ Festival', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'KB 9c', t: 'audio', src: 'kb/1-33.mp3', track: 'KB 1.33', q: 'Listen. Which word has the article der?', opts: ['Chor', 'Orchester', 'Publikum'], a: 0 },
        { ref: 'KB 9d', t: 'type', q: 'Which event do you find interesting? (example)', prompt: 'Write: I find the concert interesting.', a: ['Ich finde das Konzert [interessant|sehr interessant].'] },
        { ref: 'ÜB 9a', t: 'audio', src: 'ub/1-35.mp3', track: 'ÜB 1.35', q: 'Number 4: which option is German – a, b or c?', opts: ['a', 'b', 'c'], a: 1 },
        { ref: 'ÜB 9a', t: 'audio', src: 'ub/1-35.mp3', track: 'ÜB 1.35', type: 'type', q: 'Number 2: write the German word with its article', a: ['die Musik'], ph: 'Artikel + Wort …' },
        { ref: 'ÜB 9b', t: 'mc', q: 'Ad: "Rock im Stadion – Bands aus fünf Ländern. Tickets online." Which word is NOT international?', opts: ['Rock', 'Tickets', 'online', 'Ländern'], a: 3 },
        { ref: 'ÜB 9c', t: 'match', q: 'Which ad fits the person?', pairs: [['Maja liebt Jazz.', 'Jazz am Hafen'], ['Kai geht gern ins Kino.', 'Sommerkino im Park'], ['Frau Roth mag Shakespeare.', 'Romeo und Julia']], speakLeft: false },
        { t: 'speak', q: 'Say it out loud', a: 'Das Konzert ist am Samstag um acht Uhr.' },
      ],
    },
    // ------------------------------------------------------------ L7 Jahreszeiten (KB 10, ÜB 10)
    {
      id: 'c3-l7', title: 'Jahreszeiten', sub: 'Months and seasons · im Juli', book: 'KB S. 35 · ÜB S. 38',
      words: ['c3w54', 'c3w55', 'c3w56', 'c3w57', 'c3w58', 'c3w59', 'c3w60', 'c3w61'],
      items: [
        T('Months and seasons', `Januar · Februar · März · April · Mai · Juni · Juli · August · September · Oktober · November · Dezember<br>
          der Frühling · der Sommer · der Herbst · der Winter<br><br>
          <b>im</b> Juli · <b>im</b> Winter — but <b>am</b> Montag.<br>
          In Austria, January is often <i>Jänner</i>.`),
        { ref: 'KB 10a', t: 'type', q: 'Which month is it?', prompt: 'Month 3', a: ['März'] },
        { ref: 'KB 10a', t: 'type', q: 'Which month is it?', prompt: 'Month 7', a: ['Juli'] },
        { ref: 'KB 10a', t: 'type', q: 'Which month is it?', prompt: 'Month 12', a: ['Dezember'] },
        { ref: 'KB 10a', t: 'order', q: 'Put the months in order', prompt: 'From spring to summer', a: 'April Mai Juni Juli', words: ['Juni', 'April', 'Juli', 'Mai'] },
        { ref: 'KB 10b', t: 'mc', q: 'Which season?', prompt: 'Snow, skiing, sledging', opts: ['der Winter', 'der Sommer', 'der Herbst'], a: 0 },
        { ref: 'KB 10b', t: 'mc', q: 'Which season?', prompt: 'Colourful leaves, mushrooms, rain', opts: ['der Frühling', 'der Herbst', 'der Sommer'], a: 1 },
        { ref: 'KB 10b', t: 'mc', q: 'Which season?', prompt: 'Flowers, warm days in April', opts: ['der Frühling', 'der Winter', 'der Herbst'], a: 0 },
        { ref: 'KB 10c', t: 'audio', src: 'kb/1-34.mp3', track: 'KB 1.34', q: 'Caller 1: what and when?', opts: ['swimming, in summer', 'cycling, in spring', 'museum, in winter'], a: 0 },
        { ref: 'KB 10c', t: 'audio', src: 'kb/1-35.mp3', track: 'KB 1.35', q: 'Caller 2 (Frau Wagner): what and when?', opts: ['travelling, in autumn', 'cycling, in April or May', 'swimming, in summer'], a: 1 },
        { ref: 'KB 10c', t: 'audio', src: 'kb/1-36.mp3', track: 'KB 1.36', q: 'Caller 3: what and when?', opts: ['travelling, in autumn', 'museum, in winter', 'cycling, in spring'], a: 0 },
        { ref: 'KB 10c', t: 'audio', src: 'kb/1-37.mp3', track: 'KB 1.37', q: 'Caller 4: what and when?', opts: ['swimming, in summer', 'travelling, in autumn', 'museum, in winter'], a: 2 },
        { ref: 'KB 10c', t: 'cloze', q: 'Complete', prompt: 'Ich fahre ___ Sommer gern Fahrrad.', a: ['im'] },
        { ref: 'KB 10d', t: 'type', q: 'What do you do when? (example)', prompt: 'Write: In winter I like going to the museum.', a: ['Im Winter gehe ich gern ins Museum.', 'Ich gehe im Winter gern ins Museum.'] },
        { ref: 'ÜB 10a', t: 'type', q: 'Find the month in the letter grid row', prompt: 'XQOKTOBERMZ', a: ['Oktober'], ph: 'Monat …' },
        { ref: 'ÜB 10a', t: 'type', q: 'Find the season in the letter grid row', prompt: 'BHERBSTNLKA', a: ['Herbst'], ph: 'Jahreszeit …' },
        { ref: 'ÜB 10b', t: 'cloze', q: 'Complete the forum post', prompt: 'Meine Jahreszeit ist der Herbst! Ich ___ gern im Wald. (wandere · Hobby · Oktober)', a: ['wandere'] },
        { ref: 'ÜB 10b', t: 'cloze', q: 'Complete the forum post', prompt: 'Besonders im ___ ist es schön. (wandere · Hobby · Oktober)', a: ['Oktober'] },
        { ref: 'ÜB 10b', t: 'cloze', q: 'Complete the forum post', prompt: 'Fotografieren ist auch mein ___. (wandere · Hobby · Oktober)', a: ['Hobby'] },
        { ref: 'ÜB 10c', t: 'type', q: 'Write a forum post (example)', prompt: 'Write: In summer I like swimming.', a: ['Im Sommer [schwimme ich|gehe ich] gern[| schwimmen].', 'Ich schwimme [im Sommer gern|gern im Sommer].'] },
        { t: 'speak', q: 'Say it out loud', a: 'Im Frühling fahre ich gern Fahrrad.' },
      ],
    },
    // ------------------------------------------------------------ L8 Das kann ich (ÜB R1–R3)
    {
      id: 'c3-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 39)', book: 'ÜB S. 39',
      items: [
        { ref: 'ÜB R1', t: 'type', q: 'Write the word with its article', prompt: 'A building where trains arrive', a: ['der Bahnhof'] },
        { ref: 'ÜB R1', t: 'type', q: 'Write the word with its article', prompt: 'A place where ships arrive', a: ['der Hafen'] },
        { ref: 'ÜB R1', t: 'type', q: 'Write the word with its article', prompt: 'The building of the city government', a: ['das Rathaus'] },
        { ref: 'ÜB R2', t: 'type', q: 'Question and answer: Café? → no, a restaurant', prompt: 'Write the answer:\n○ Ist das ein Café?\n● ___', a: ['Nein, das ist kein Café. Das ist ein Restaurant.', 'Nein, das ist kein Café, das ist ein Restaurant.'] },
        { ref: 'ÜB R2', t: 'type', q: 'Question and answer: Brücke? → no, a tower', prompt: 'Write the answer:\n○ Ist das eine Brücke?\n● ___', a: ['Nein, das ist keine Brücke. Das ist ein Turm.', 'Nein, das ist keine Brücke, das ist ein Turm.'] },
        { ref: 'ÜB R2', t: 'type', q: 'Write the question', prompt: '(Kino?)', a: ['Ist das ein Kino?'] },
        { ref: 'ÜB R3', t: 'type', q: 'Describe the way to the market', prompt: '(↑, dann →)', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]geradeaus[ und dann|, dann|, und dann|, dann gehen Sie| und] rechts[.|. Da ist der Markt.]'] },
        { ref: 'ÜB R3', t: 'speak', q: 'Ask the way', a: 'Entschuldigung, wo ist bitte der Bahnhof?' },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c3-test', kind: 'test', title: 'Kapiteltest 3', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Which article?', prompt: '___ Bahnhof', opts: ['der', 'das', 'die'], a: 0 },
        { t: 'mc', q: 'Which article?', prompt: '___ Rathaus', opts: ['der', 'das', 'die'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Kirche', opts: ['der', 'das', 'die'], a: 2 },
        { t: 'mc', q: 'Which article?', prompt: '___ Flugzeug', opts: ['der', 'das', 'die'], a: 1 },
        { t: 'mc', q: 'Plural?', prompt: 'der Turm', opts: ['die Turme', 'die Türme', 'die Türmen'], a: 1 },
        { t: 'mc', q: 'Plural?', prompt: 'der Bus', opts: ['die Buse', 'die Busse', 'die Busen'], a: 1 },
        { t: 'mc', q: 'Plural?', prompt: 'das Fahrrad', opts: ['die Fahrräder', 'die Fahrrads', 'die Fahrrade'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Das ist ___ Brücke.', opts: ['ein', 'eine', 'der'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Das ist ein Hotel. ___ Hotel heißt „Alpenblick".', opts: ['Der', 'Das', 'Die'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Das ist ___ Bus, das ist ein Zug.', opts: ['kein', 'keine', 'nicht'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Das sind ___ Autos.', opts: ['kein', 'keine', 'keinen'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Ich fahre ___ August nach Italien.', opts: ['am', 'im', 'um'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Wir gehen ___ Samstag ins Konzert.', opts: ['am', 'im', 'um'], a: 0 },
        { t: 'mc', q: 'Which month comes after Juni?', opts: ['Mai', 'Juli', 'August'], a: 1 },
        { t: 'mc', q: 'Which season is Oktober?', opts: ['der Frühling', 'der Herbst', 'der Winter'], a: 1 },
        { t: 'mc', q: 'Long or short vowel?', say: 'Fluss', opts: ['long', 'short'], a: 1 },
        { t: 'mc', q: '"→" means …', opts: ['links', 'rechts', 'geradeaus'], a: 1 },
        { t: 'type', q: 'Imperative with Sie', prompt: '(links gehen)', a: ['Gehen Sie links.', 'Gehen Sie links!'] },
        { t: 'type', q: 'Write the month', prompt: 'Month 2', a: ['Februar'] },
        { t: 'type', q: 'Answer with kein', prompt: 'Ist das ein Park? (No.)', a: ['Nein, das ist kein Park.'] },
        { t: 'cloze', q: 'Complete', prompt: 'Der Turm ist 50 Meter ___. (high)', a: ['hoch'] },
        { t: 'cloze', q: 'Complete', prompt: 'Entschuldigung, wo ___ bitte der Hafen?', a: ['ist'] },
        { t: 'order', q: 'Build the sentence', prompt: 'Go straight on, then right.', a: 'Gehen Sie geradeaus und dann rechts.', words: ['Gehen', 'Sie', 'geradeaus', 'und', 'dann', 'rechts.'] },
        { t: 'order', q: 'Build the question', prompt: 'Is that a church?', a: 'Ist das eine Kirche?', words: ['Ist', 'das', 'eine', 'Kirche?'] },
        { t: 'dictation', q: 'Listen and write', say: 'Die Brücke ist sehr lang.', a: ['Die Brücke ist sehr lang.'] },
        { t: 'mc', q: 'Read and answer', prompt: 'In Konstanz ist ein großer See, aber kein Meer. Im Sommer fahren hier viele Schiffe.\n\nWas gibt es in Konstanz NICHT?', opts: ['ein Meer', 'einen See', 'Schiffe'], a: 0 },
      ],
    },
  ],
};
