// Kapitel 6 — Zeit mit Freunden
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const ch06 = {
  n: 6,
  title: 'Zeit mit Freunden',
  goals: 'free time · dates and ordinal numbers · birthdays and invitations · separable verbs · ordering and paying in a restaurant · für + accusative pronouns · war and hatte · events',
  tracks: [...Array.from({ length: 13 }, (_, i) => `kb/1-${i + 86}.mp3`),
           ...Array.from({ length: 10 }, (_, i) => `ub/1-${i + 54}.mp3`)],

  words: [
    { id: 'c6w01', de: 'ins Fitness-Studio gehen', en: 'to go to the gym' },
    { id: 'c6w02', de: 'klettern', en: 'to climb' },
    { id: 'c6w03', de: 'Ski fahren', en: 'to ski' },
    { id: 'c6w04', de: 'wandern', en: 'to hike' },
    { id: 'c6w05', de: 'grillen', en: 'to barbecue' },
    { id: 'c6w06', de: 'der Ausflug', pl: 'die Ausflüge', en: 'trip, outing' },
    { id: 'c6w07', de: 'die Fahrradtour', pl: 'die Fahrradtouren', en: 'bike tour' },
    { id: 'c6w08', de: 'das Picknick', pl: 'die Picknicks', en: 'picnic' },
    { id: 'c6w09', de: 'drinnen / draußen', en: 'inside / outside' },
    { id: 'c6w10', de: 'das Fest', pl: 'die Feste', en: 'party, celebration' },
    { id: 'c6w11', de: 'feiern', en: 'to celebrate' },
    { id: 'c6w12', de: 'der Geburtstag', pl: 'die Geburtstage', en: 'birthday' },
    { id: 'c6w13', de: 'schenken', en: 'to give (as a present)' },
    { id: 'c6w14', de: 'das Geschenk', pl: 'die Geschenke', en: 'present' },
    { id: 'c6w15', de: 'das Datum', en: 'date' },
    { id: 'c6w16', de: 'die Überraschung', pl: 'die Überraschungen', en: 'surprise' },
    { id: 'c6w17', de: 'ein·laden (er lädt ein)', en: 'to invite' },
    { id: 'c6w18', de: 'an·fangen (er fängt an)', en: 'to begin' },
    { id: 'c6w19', de: 'ab·holen', en: 'to pick up (someone)' },
    { id: 'c6w20', de: 'mit·bringen', en: 'to bring along' },
    { id: 'c6w21', de: 'ein·sammeln', en: 'to collect (money)' },
    { id: 'c6w22', de: 'an·rufen', en: 'to phone' },
    { id: 'c6w23', de: 'mit·kommen / mit·machen', en: 'to come along / to join in' },
    { id: 'c6w24', de: 'auf·stehen', en: 'to get up' },
    { id: 'c6w25', de: 'Spaß haben', en: 'to have fun' },
    { id: 'c6w26', de: 'hoffentlich', en: 'hopefully' },
    { id: 'c6w27', de: 'die Speisekarte', pl: 'die Speisekarten', en: 'menu' },
    { id: 'c6w28', de: 'bestellen', en: 'to order' },
    { id: 'c6w29', de: 'bringen', en: 'to bring' },
    { id: 'c6w30', de: 'bezahlen / zahlen', en: 'to pay' },
    { id: 'c6w31', de: 'die Rechnung', pl: 'die Rechnungen', en: 'bill' },
    { id: 'c6w32', de: 'Zusammen oder getrennt?', en: 'Together or separately?' },
    { id: 'c6w33', de: 'Stimmt so.', en: 'Keep the change.' },
    { id: 'c6w34', de: 'das Trinkgeld', en: 'tip' },
    { id: 'c6w35', de: 'der Hunger / der Durst', en: 'hunger / thirst' },
    { id: 'c6w36', de: 'die Schorle', pl: 'die Schorlen', en: 'juice or wine with sparkling water' },
    { id: 'c6w37', de: 'die Tomatensuppe', pl: 'die Tomatensuppen', en: 'tomato soup' },
    { id: 'c6w38', de: 'das Schnitzel', pl: 'die Schnitzel', en: 'schnitzel' },
    { id: 'c6w39', de: 'die Pommes (frites)', en: 'fries' },
    { id: 'c6w40', de: 'die Gabel / das Messer / der Löffel', en: 'fork / knife / spoon' },
    { id: 'c6w41', de: 'das Glas / die Tasse / der Teller', en: 'glass / cup / plate' },
    { id: 'c6w42', de: 'die Serviette', pl: 'die Servietten', en: 'napkin' },
    { id: 'c6w43', de: 'die Kneipe', pl: 'die Kneipen', en: 'pub' },
    { id: 'c6w44', de: 'das Kaffeehaus', pl: 'die Kaffeehäuser', en: 'coffee house' },
    { id: 'c6w45', de: 'der Biergarten', pl: 'die Biergärten', en: 'beer garden' },
    { id: 'c6w46', de: 'geöffnet', en: 'open' },
    { id: 'c6w47', de: 'die Selbstbedienung', en: 'self-service' },
    { id: 'c6w48', de: 'das Ticket / die Karte', en: 'ticket' },
  ],

  grammar: [
    { title: 'Dates: ordinal numbers', html: `
      <b>Wann? Am …</b><br>
      1–19: number + <b>-ten</b> · 20+: number + <b>-sten</b><br>
      <table><tr><td>1. <b>ersten</b></td><td>3. <b>dritten</b></td><td>7. <b>siebten</b></td><td>8. <b>achten</b></td></tr>
      <tr><td>2. zweiten</td><td>5. fünften</td><td>16. sechzehnten</td><td>20. zwanzigsten</td></tr></table>
      <i>Ich habe am dritten Mai Geburtstag.</i> = am 3.5.<br>Today's date: <i>Heute ist der dritte Mai.</i>` },
    { title: 'Separable verbs (trennbare Verben)', html: `
      The prefix goes to the <b>end</b>: <i>Sie <b>lädt</b> alle Freunde <b>ein</b>.</i> · <i>Er <b>holt</b> Sofia um 10 Uhr <b>ab</b>.</i><br>
      With a modal verb the verb stays together: <i>Sie will alle Freunde <b>einladen</b>.</i><br>
      The stress is on the prefix: <b>ab</b>holen, <b>an</b>rufen, <b>ein</b>laden, <b>mit</b>bringen.` },
    { title: 'Accusative pronouns and für', html: `
      <table><tr><th>ich</th><th>du</th><th>er</th><th>es</th><th>sie</th></tr><tr><td>mich</td><td>dich</td><td>ihn</td><td>es</td><td>sie</td></tr>
      <tr><th>wir</th><th>ihr</th><th>sie</th><th>Sie</th><th></th></tr><tr><td>uns</td><td>euch</td><td>sie</td><td>Sie</td><td></td></tr></table>
      <b>für + accusative</b>: <i>für mich, für ihn, für den Hund</i> · <i>Für wen ist der Kaffee?</i>` },
    { title: 'möchten', html: `
      ich möchte · du möchtest · er möchte · wir möchten · ihr möchtet · sie/Sie möchten<br>
      <i>Ich möchte eine Cola.</i> · <i>Ich möchte nichts essen.</i> (infinitive at the end)` },
    { title: 'Past: war and hatte', html: `
      <table><tr><th></th><th>sein</th><th>haben</th></tr>
      <tr><td>ich</td><td>war</td><td>hatte</td></tr><tr><td>du</td><td>warst</td><td>hattest</td></tr><tr><td>er/es/sie</td><td>war</td><td>hatte</td></tr>
      <tr><td>wir</td><td>waren</td><td>hatten</td></tr><tr><td>ihr</td><td>wart</td><td>hattet</td></tr><tr><td>sie/Sie</td><td>waren</td><td>hatten</td></tr></table>
      <i>Wie war das Fest? – Es war super. Wir hatten viel Spaß.</i>` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 Freizeit (KB 1–2, ÜB 1–2)
    {
      id: 'c6-l1', title: 'Freizeit', sub: 'Free-time activities', book: 'KB S. 64–65 · ÜB S. 70–71',
      words: ['c6w01', 'c6w02', 'c6w03', 'c6w04', 'c6w05', 'c6w06', 'c6w09'],
      items: [
        T('Was machst du gern?', `Ski fahren · klettern · wandern · Fahrrad fahren · grillen · feiern · Spiele spielen · Computer spielen · ins Fitness-Studio gehen · einen Film sehen · ins Café gehen<br><br>
          <b>gern / nicht gern:</b> <i>Ich wandere gern. Ich klettere nicht gern.</i> · <b>drinnen</b> (inside) / <b>draußen</b> (outside)`),
        { ref: 'KB 1a', t: 'match', q: 'Which activity fits the photo?', pairs: [['a ball in a net', 'Fußball spielen'], ['headphones and a screen', 'Computer spielen'], ['a hot grill', 'grillen'], ['hiking boots', 'wandern'], ['a bicycle wheel', 'Fahrrad fahren']], speakLeft: false },
        { ref: 'KB 1b', t: 'mc', q: 'Which German word looks like the English one?', opts: ['das Café', 'wandern', 'die Überraschung'], a: 0 },
        { ref: 'KB 1c', t: 'mc', q: '"einen Film sehen": which words fit?', opts: ['das Kino, zu Hause, Freunde', 'die Berge, die Ski, der Schnee', 'die Pizza, der Löffel, die Gabel'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-86.mp3', track: 'KB 1.86', q: 'Conversation 1: which free-time activity?', opts: ['skiing', 'swimming', 'hiking'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-87.mp3', track: 'KB 1.87', q: 'Conversation 2: which free-time activity?', opts: ['playing a board game', 'playing football', 'playing computer games'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-88.mp3', track: 'KB 1.88', q: 'Conversation 3: which free-time activity?', opts: ['going to a café', 'having a barbecue', 'dancing'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-89.mp3', track: 'KB 1.89', q: 'Conversation 4: which free-time activity?', opts: ['watching a film', 'going jogging', 'climbing'], a: 0 },
        { ref: 'KB 2b', t: 'mc', q: 'Guess: "Du bist im Kino und isst Popcorn. Was machst du?"', opts: ['einen Film sehen', 'klettern', 'grillen'], a: 0 },
        { ref: 'ÜB 1a', t: 'cloze', q: 'Complete the text', prompt: 'Im Sommer ist es zu warm, aber im ___ ist es schön. (autumn)', a: ['Herbst'] },
        { ref: 'ÜB 1a', t: 'cloze', q: 'Complete the text', prompt: 'Die Berge sind toll. Im Winter ___ ich Ski. (fahren)', a: ['fahre'] },
        { ref: 'ÜB 1a', t: 'match', q: 'Season ↔ activity', pairs: [['im Winter', 'Ski fahren'], ['im Sommer', 'schwimmen'], ['im Herbst', 'wandern'], ['im Frühling', 'im Park lesen']] },
        { ref: 'ÜB 1b', t: 'mc', q: 'drinnen or draußen?', prompt: 'wandern', opts: ['draußen', 'drinnen'], a: 0 },
        { ref: 'ÜB 1b', t: 'mc', q: 'drinnen or draußen?', prompt: 'Computer spielen', opts: ['draußen', 'drinnen'], a: 1 },
        { ref: 'ÜB 1c', t: 'type', q: 'Write what you like (example)', prompt: 'Write: I like to hike. I do not like to ski.', a: ['Ich wandere gern[. Ich|, aber ich|. Aber ich|, ich] fahre nicht [so |]gern Ski.'] },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-54.mp3', track: 'ÜB 1.54', q: 'Anna wants to … (which is NOT mentioned?)', opts: ['dance', 'do nothing', 'go to the cinema'], a: 0 },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-55.mp3', track: 'ÜB 1.55', q: 'Philipp wants to … (which is NOT mentioned?)', opts: ['go climbing', 'take photos', 'sleep'], a: 0 },
        { ref: 'ÜB 2a', t: 'audio', src: 'ub/1-56.mp3', track: 'ÜB 1.56', q: 'Kathi wants to … (which is NOT mentioned?)', opts: ['watch a film', 'ride her bike', 'have a barbecue'], a: 0 },
        { ref: 'ÜB 2b', t: 'mc', q: 'Riddle: Nina likes her skis. What does she do?', opts: ['Ski fahren', 'Fußball spielen', 'fotografieren'], a: 0 },
        { ref: 'ÜB 2b', t: 'mc', q: 'Riddle: Ben has a camera and loves the water. Which hobby and which thing?', prompt: 'Der Schwimmer mag seine Kamera.', opts: ['schwimmen + Kamera', 'lesen + Ski', 'klettern + Computer'], a: 0 },
        { ref: 'ÜB 2c', t: 'cloze', q: 'Where are you?', prompt: 'Ich sehe gern Filme. Das ___ heißt „Astoria“.', a: ['Kino'] },
        { ref: 'ÜB 2c', t: 'cloze', q: 'Where are you?', prompt: 'Ich mag Fußball. Mein Team spielt im ___.', a: ['Stadion'] },
        { ref: 'ÜB 2c', t: 'cloze', q: 'Where are you?', prompt: 'Ich schwimme gern. Ich gehe oft ins ___.', a: ['Schwimmbad'] },
        { t: 'speak', q: 'Say it out loud', a: 'Am Wochenende möchte ich wandern und grillen.' },
      ],
    },
    // ------------------------------------------------------------ L2 Datum (KB 3–5, ÜB 3–5)
    {
      id: 'c6-l2', title: 'Eine Überraschung', sub: 'Dates and ordinal numbers', book: 'KB S. 66 · ÜB S. 72–73',
      words: ['c6w10', 'c6w11', 'c6w12', 'c6w13', 'c6w14', 'c6w15', 'c6w16'],
      items: [
        T('Das Datum', `<b>Wann?</b> Am …<br>
          1. <b>ersten</b> · 2. zweiten · 3. <b>dritten</b> · 4. vierten · 7. <b>siebten</b> · 8. <b>achten</b> · 16. sechzehnten · 20. zwanzig<b>sten</b> · 30. dreißig<b>sten</b><br><br>
          <i>Wann hast du Geburtstag? – Am fünften Mai.</i> · <i>Am 15.11.</i> = am fünfzehnten November (= am fünfzehnten Elften).<br>
          <b>ei</b> = "eye" · <b>eu/äu</b> = "oy" · <b>au</b> = "ow"`),
        { ref: 'KB 3a', t: 'mc', q: 'Read the chat', prompt: 'Lina: Mein Bruder wird am 9.6. achtzehn!\nJo: Super. Was machen wir?\nLina: Wir feiern am Samstag im Park.\n\nWhat are they planning?', opts: ['a birthday party in the park', 'a trip to the cinema', 'a football match'], a: 0 },
        { ref: 'KB 3b', t: 'cloze', q: 'What happens on these days?', prompt: 'Am 9.6. ___ Linas Bruder Geburtstag. (haben)', a: ['hat'] },
        { ref: 'KB 3b', t: 'cloze', q: 'What happens on these days?', prompt: 'Am Samstag ___ die Freunde im Park. (feiern)', a: ['feiern'] },
        { ref: 'KB 3', t: 'mc', q: 'Ordinal: am 7.', opts: ['am siebten', 'am siebsten', 'am sieben'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-90.mp3', track: 'KB 1.90', q: "When is Marc's birthday?", opts: ['22.9.', '24.9.', '31.12.'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-90.mp3', track: 'KB 1.90', q: "When is Susanne's and Laura's birthday?", opts: ['24.9.', '22.9.', '29.2.'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-90.mp3', track: 'KB 1.90', q: "When is Sven's birthday?", opts: ['31.12.', '29.2.', '3.12.'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-90.mp3', track: 'KB 1.90', q: "What is special about Lena's birthday?", opts: ['It is on 29 February.', "It is on New Year's Eve.", 'She is a twin.'], a: 0 },
        { ref: 'KB 4b', t: 'type', q: 'Say the date (words)', prompt: 'Wann hast du Geburtstag? 3.3. (month as a name)', a: ['Am dritten März.', 'Am dritten Dritten.', 'Ich habe am dritten März Geburtstag.'] },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-91.mp3', track: 'KB 1.91', q: "In which month is Herr Rauter's birthday?", opts: ['April', 'Juni', 'März'], a: 0 },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-91.mp3', track: 'KB 1.91', q: "In which month is Herr Reuter's birthday?", opts: ['Juni', 'April', 'Mai'], a: 0 },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-91.mp3', track: 'KB 1.91', q: "In which month is Herr Reiter's birthday?", opts: ['März', 'Juni', 'April'], a: 0 },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-91.mp3', track: 'KB 1.91', q: "In which month is Frau Beimer's birthday?", opts: ['Mai', 'August', 'Juni'], a: 0 },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-92.mp3', track: 'KB 1.92', q: 'On which day do Klaus and Leila celebrate together?', opts: ['9 May', '19 May', '9 June'], a: 0 },
        { ref: 'KB 5b', t: 'mc', q: 'Which pair sounds the same?', opts: ['Meier / Maier', 'Meier / Mauer', 'Meier / Meuer'], a: 0 },
        { ref: 'ÜB 3a', t: 'cloze', q: 'Complete the message (letters missing)', prompt: 'Hallo Sofia, alles k___? (ok)', a: ['klar', 'lar'], tip: 'alles klar = everything ok?' },
        { ref: 'ÜB 3a', t: 'cloze', q: 'Complete the message', prompt: 'Gehen wir am Vorm___ ins Schwimmbad?', a: ['ittag', 'Vormittag'] },
        { ref: 'ÜB 3b', t: 'order', q: 'Put the chat in order', prompt: 'Carina\'s birthday.', a: 'Was machst du am Geburtstag? Ich möchte feiern. Toll! Kann ich helfen? Ja, gern. Kaufen wir zusammen Essen.', words: ['Was machst du am Geburtstag?', 'Ich möchte feiern.', 'Toll! Kann ich helfen?', 'Ja, gern. Kaufen wir zusammen Essen.'] },
        { ref: 'ÜB 4a', t: 'type', q: 'Birthday calendar: write the date in words', prompt: 'Jana – 05. 02.', a: ['Am fünften Zweiten.', 'Am fünften Februar.'] },
        { ref: 'ÜB 4a', t: 'type', q: 'Birthday calendar: write the date in words', prompt: 'Omar – 21. 08.', a: ['Am einundzwanzigsten Achten.', 'Am einundzwanzigsten August.'] },
        { ref: 'ÜB 4b', t: 'audio', src: 'ub/1-57.mp3', track: 'ÜB 1.57', q: 'On which day in September is the Ed Sheeran concert?', opts: ['the 3rd', 'the 13th', 'the 30th'], a: 0 },
        { ref: 'ÜB 4b', t: 'audio', src: 'ub/1-57.mp3', track: 'ÜB 1.57', q: 'From which date is the film "Moonlight" in the Forum cinema?', opts: ['12.9.', '2.9.', '20.9.'], a: 0 },
        { ref: 'ÜB 4b', t: 'audio', src: 'ub/1-57.mp3', track: 'ÜB 1.57', q: 'From which date is the Nuremberg city festival?', opts: ['16.9.', '6.9.', '17.9.'], a: 0 },
        { ref: 'ÜB 4b', t: 'audio', src: 'ub/1-57.mp3', track: 'ÜB 1.57', q: 'When is the bike tour along the Isar?', opts: ['20.9.', '12.9.', '2.9.'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-58.mp3', track: 'ÜB 1.58', q: 'Call 1: who does the person want to speak to?', opts: ['Frau Deutz', 'Frau Dautz', 'Frau Deitz'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-58.mp3', track: 'ÜB 1.58', q: 'Call 4: who does the person want to speak to?', opts: ['Frau Grauber', 'Frau Greiber', 'Frau Greuber'], a: 0 },
        { ref: 'ÜB 5b', t: 'audio', src: 'ub/1-59.mp3', track: 'ÜB 1.59', q: 'When is Laura\'s birthday?', opts: ['on 9 May', 'on 9 March', 'on 2 August'], a: 0 },
        { t: 'speak', q: 'Say it out loud', a: 'Ich habe am zweiten August Geburtstag.' },
      ],
    },
    // ------------------------------------------------------------ L3 Einladung (KB 6–8, ÜB 6–8)
    {
      id: 'c6-l3', title: 'Die Einladung', sub: 'Separable verbs, invitations', book: 'KB S. 67 · ÜB S. 73–74',
      words: ['c6w17', 'c6w18', 'c6w19', 'c6w20', 'c6w21', 'c6w22', 'c6w23', 'c6w24', 'c6w25', 'c6w26', 'c6w07', 'c6w08'],
      items: [
        T('Trennbare Verben', `<b>ein</b>laden → Sie <b>lädt</b> die Freunde <b>ein</b>.<br><b>ab</b>holen → Er <b>holt</b> Sofia <b>ab</b>.<br>
          with a modal: Er <b>will</b> Sofia <b>abholen</b>.<br><br>
          abholen · anfangen · anrufen · aufstehen · einladen · einsammeln · mitbringen · mitkommen · mitmachen`),
        { ref: 'KB 6a', t: 'mc', q: 'Read the invitation', prompt: 'Hallo alle,\nMira wird 25! Wir laden euch zum Überraschungstag ein. Er fängt am 6.9. um 11 Uhr an. Wir holen Mira zu Hause ab und machen ein Picknick am See. Bringt bitte Getränke mit. Sagt Mira nichts!\nLiebe Grüße, Tom und Ida\n\nWhat will the friends do?', opts: ['pick Mira up and have a picnic', 'eat in a restaurant', 'go hiking at night'], a: 0 },
        { ref: 'KB 6b', t: 'mc', q: 'Which part of "einladen" goes to the end?', opts: ['ein', 'laden', 'the whole verb'], a: 0 },
        { ref: 'KB 6c', t: 'order', q: 'Make a sentence', prompt: 'Tom und Ida / alle Freunde / einladen', a: 'Tom und Ida laden alle Freunde ein.', words: ['Tom und Ida', 'laden', 'alle Freunde', 'ein.'] },
        { ref: 'KB 6c', t: 'order', q: 'Make a sentence', prompt: 'das Fest / um 11 Uhr / anfangen', a: 'Das Fest fängt um 11 Uhr an.', alt: ['um 11 Uhr fängt Das Fest an.'], words: ['Das Fest', 'fängt', 'um 11 Uhr', 'an.'] },
        { ref: 'KB 6c', t: 'order', q: 'Make a sentence', prompt: 'viele Freunde / am Samstag / können / mitkommen', a: 'Am Samstag können viele Freunde mitkommen.', alt: ['viele Freunde können Am Samstag mitkommen.'], words: ['Am Samstag', 'können', 'viele Freunde', 'mitkommen.'] },
        { ref: 'KB 7a', t: 'cloze', q: 'Ask your partner', prompt: 'Wen ___ du zum Geburtstag ein? (laden)', a: ['lädst'] },
        { ref: 'KB 7a', t: 'cloze', q: 'Ask your partner', prompt: 'Wann ___ das Fest an?', a: ['fängt'] },
        { ref: 'KB 7b', t: 'type', q: 'Report: Elias invites his family.', prompt: 'Write in German.', a: ['[Elias|Er] lädt seine Familie ein.'] },
        { ref: 'KB 8', t: 'type', q: 'Invitation: write the first sentence', prompt: 'Dear friends, on Saturday I am celebrating my birthday.', a: ['Liebe Freunde, am Samstag feiere ich [meinen |]Geburtstag.', 'Liebe Freunde, ich feiere am Samstag [meinen |]Geburtstag.'] },
        { ref: 'ÜB 6a', t: 'cloze', q: 'Separable verbs', prompt: 'Mia ___ ihre Freunde zur Party ___. (einladen)', a: ['lädt, ein', 'lädt ein'], ph: 'zwei Teile, mit Komma …' },
        { ref: 'ÜB 6a', t: 'cloze', q: 'Separable verbs', prompt: 'Die Party ___ um 20 Uhr ___. (anfangen)', a: ['fängt, an', 'fängt an'], ph: 'zwei Teile, mit Komma …' },
        { ref: 'ÜB 6b', t: 'audio', src: 'ub/1-60.mp3', track: 'ÜB 1.60', q: 'Listen. Where is the stress in separable verbs like "anrufen"?', opts: ['on the prefix (AN-rufen)', 'on the verb stem (an-RU-fen)', 'on the ending'], a: 0 },
        { ref: 'ÜB 6c', t: 'order', q: 'Sentence: start with the marked word', prompt: 'ICH / meine Freundin / anrufen', a: 'Ich rufe meine Freundin an.', words: ['Ich', 'rufe', 'meine Freundin', 'an.'] },
        { ref: 'ÜB 6c', t: 'order', q: 'Sentence: start with the marked word', prompt: 'WAS / wir / zur Party / mitbringen', a: 'Was bringen wir zur Party mit?', words: ['Was', 'bringen', 'wir', 'zur Party', 'mit?'] },
        { ref: 'ÜB 6d', t: 'cloze', q: 'With and without a modal verb', prompt: 'Ich habe ein Auto und kann Igor ___. (abholen)', a: ['abholen'] },
        { ref: 'ÜB 6d', t: 'cloze', q: 'With and without a modal verb', prompt: 'Lisa ___ das Geld ___ und kauft das Geschenk. (einsammeln)', a: ['sammelt, ein', 'sammelt ein'], ph: 'zwei Teile, mit Komma …' },
        { ref: 'ÜB 7', t: 'type', q: 'Picnic checklist: write the question', prompt: 'Who brings food?', a: ['Wer bringt das Essen mit?', 'Wer bringt Essen mit?'] },
        { ref: 'ÜB 7', t: 'type', q: 'Picnic checklist: write the question', prompt: 'Who picks Mona up?', a: ['Wer holt Mona ab?'] },
        { ref: 'ÜB 8', t: 'order', q: 'Put the invitation in order', prompt: 'Tap the lines.', a: 'Hallo Max, ich mache eine Party. Am Freitag um 20 Uhr bei mir. Hoffentlich hast du Zeit. Viele Grüße, Nina', words: ['Hallo Max,', 'ich mache eine Party.', 'Am Freitag um 20 Uhr bei mir.', 'Hoffentlich hast du Zeit.', 'Viele Grüße, Nina'] },
      ],
    },
    // ------------------------------------------------------------ L4 Restaurant (KB 9–10, ÜB 9–10)
    {
      id: 'c6-l4', title: 'Im Restaurant', sub: 'Ordering, accusative pronouns', book: 'KB S. 68 · ÜB S. 74–75',
      words: ['c6w27', 'c6w28', 'c6w29', 'c6w35', 'c6w36', 'c6w37'],
      items: [
        T('für + Akkusativ', `ich → <b>mich</b> · du → <b>dich</b> · er → <b>ihn</b> · es → es · sie → sie · wir → <b>uns</b> · ihr → <b>euch</b> · Sie → Sie<br><br>
          <i>Für mich bitte eine Cola.</i> · <i>Das Wasser ist für den Hund.</i> · <i>Ich lade dich ein.</i>`),
        { ref: 'KB 9', t: 'mc', q: 'Read the story', prompt: 'Ben möchte mit Ana essen gehen. Er bringt seinen Hund mit. Im Restaurant sind Hunde verboten, also gehen sie in ein Café.\n\nWhy do they go to a café?', opts: ['Dogs are not allowed in the restaurant.', 'The restaurant is closed.', 'Ana is not hungry.'], a: 0 },
        { ref: 'KB 10a', t: 'audio', src: 'kb/1-93.mp3', track: 'KB 1.93', q: 'What does Jan order?', opts: ['apple spritzer and vegetable pizza', 'cola and cheese salad', 'water and cheese salad'], a: 0 },
        { ref: 'KB 10a', t: 'audio', src: 'kb/1-93.mp3', track: 'KB 1.93', q: 'What does Leela order?', opts: ['cola and cheese salad', 'apple spritzer and pizza', 'water and tomato soup'], a: 0 },
        { ref: 'KB 10a', t: 'audio', src: 'kb/1-93.mp3', track: 'KB 1.93', q: 'Who is the water for?', opts: ['for the dog', 'for Jan', 'for Leela'], a: 0 },
        { ref: 'KB 10b', t: 'audio', src: 'kb/1-94.mp3', track: 'KB 1.94', q: 'Listen: "Ich lade ___ ein." Which pronoun?', opts: ['dich', 'mich', 'euch'], a: 0 },
        { ref: 'KB 10c', t: 'type', q: 'Card game: who is it for?', prompt: 'Kaffee + ihr', a: ['Der Kaffee ist für euch.'] },
        { ref: 'KB 10c', t: 'type', q: 'Card game: who is it for?', prompt: 'Suppe + er', a: ['Die Suppe ist für ihn.'] },
        { ref: 'ÜB 9', t: 'order', q: 'Order the story', prompt: 'Tap the lines.', a: 'Wir möchten essen gehen. Wir suchen ein Restaurant. Hunde sind dort verboten. Wir sehen ein Café. Endlich essen!', words: ['Wir möchten essen gehen.', 'Wir suchen ein Restaurant.', 'Hunde sind dort verboten.', 'Wir sehen ein Café.', 'Endlich essen!'] },
        { ref: 'ÜB 10a', t: 'audio', src: 'ub/1-61.mp3', track: 'ÜB 1.61', q: 'Restaurant 1: what is on offer today?', opts: ['potato soup and noodles with ham', 'tomato soup and cake', 'fish and vegetables'], a: 0 },
        { ref: 'ÜB 10a', t: 'audio', src: 'ub/1-61.mp3', track: 'ÜB 1.61', q: 'Restaurant 2: what is on offer today?', opts: ['fish with vegetables and cucumber salad', 'pizza and schnitzel', 'noodles and cake'], a: 0 },
        { ref: 'ÜB 10a', t: 'audio', src: 'ub/1-61.mp3', track: 'ÜB 1.61', q: 'Restaurant 3: what is on offer today?', opts: ['tomato soup, pizza or salad', 'potato soup and schnitzel', 'fish and rice'], a: 0 },
        { ref: 'ÜB 10b', t: 'type', q: 'Find the drinks: write with article', prompt: 'wine', a: ['der Wein'] },
        { ref: 'ÜB 10b', t: 'type', q: 'Find the drinks: write with article', prompt: 'apple juice', a: ['der Apfelsaft'] },
        { ref: 'ÜB 10b', t: 'type', q: 'Find the drinks: write with article', prompt: 'milk', a: ['die Milch'] },
        { ref: 'ÜB 10c', t: 'cloze', q: 'Who gets what?', prompt: '○ Für wen ist der Salat? ● Er ist für ___. (me)', a: ['mich'] },
        { ref: 'ÜB 10c', t: 'cloze', q: 'Who gets what?', prompt: '○ Die Pommes sind für Tina und Chris. ● Ja, sie sind für ___. (them)', a: ['sie'] },
        { ref: 'ÜB 10d', t: 'mc', q: 'Right pronoun', prompt: 'Der Kellner ist weg. Ich sehe ___ nicht.', opts: ['mich', 'ihn', 'uns'], a: 1 },
        { ref: 'ÜB 10d', t: 'mc', q: 'Right pronoun', prompt: 'Wir sind zu Hause. Besuchst du ___ am Abend?', opts: ['sie', 'uns', 'euch'], a: 1 },
        { ref: 'ÜB 10e', t: 'order', q: 'Write the sentence', prompt: 'Peter / wir / einladen / zum Essen', a: 'Peter lädt uns zum Essen ein.', words: ['Peter', 'lädt', 'uns', 'zum Essen', 'ein.'] },
        { ref: 'ÜB 10e', t: 'order', q: 'Write the sentence', prompt: 'mein Bruder / ich / besuchen / heute', a: 'Mein Bruder besucht mich heute.', alt: ['heute besucht mich Mein Bruder'], words: ['Mein Bruder', 'besucht', 'mich', 'heute.'] },
        { ref: 'ÜB 10f', t: 'cloze', q: 'Chat: fill the pronoun', prompt: 'Ich lade ___ ein. (you, du)', a: ['dich'] },
        { ref: 'ÜB 10f', t: 'cloze', q: 'Chat: fill the pronoun', prompt: 'Julia ist krank. Ich will ___ besuchen. (her)', a: ['sie'] },
      ],
    },
    // ------------------------------------------------------------ L5 Bestellen und bezahlen (KB 11–13, ÜB 11–13)
    {
      id: 'c6-l5', title: 'Die Rechnung, bitte!', sub: 'möchten, paying, war / hatte', book: 'KB S. 69 · ÜB S. 76–77',
      words: ['c6w30', 'c6w31', 'c6w32', 'c6w33', 'c6w34', 'c6w38', 'c6w39', 'c6w40', 'c6w41', 'c6w42'],
      items: [
        T('Bestellen und bezahlen', `○ Was möchten Sie trinken? ● Für mich bitte ein Wasser. / Ich hätte gern einen Saft.<br>
          ● Entschuldigung, wir möchten zahlen. ○ Zusammen oder getrennt? ● Zusammen.<br>
          ○ Das macht 18,90 Euro. ● Machen Sie 20, bitte. / Stimmt so.<br><br>
          <b>war / hatte:</b> Das Essen war lecker. Wir hatten viel Spaß.`),
        { ref: 'KB 11', t: 'mc', q: 'Menu', prompt: 'Tomatensuppe 3,90 · Salat 8,50 · Schnitzel mit Pommes 14,80 · Wasser 1,80\n\nHow much is soup + water?', opts: ['5,70 €', '6,70 €', '5,90 €'], a: 0 },
        { ref: 'KB 11', t: 'type', q: 'Order (example)', prompt: 'Say: For me a tomato soup, please.', a: ['Für mich [bitte |]eine Tomatensuppe[|, bitte].', '[Ich möchte |Ich hätte gern |Ich nehme |][bitte |]eine Tomatensuppe[ für mich|][|, bitte].'] },
        { ref: 'KB 12a', t: 'audio', src: 'kb/1-95.mp3', track: 'KB 1.95', q: 'Do they pay together or separately?', opts: ['together', 'separately'], a: 0 },
        { ref: 'KB 12a', t: 'audio', src: 'kb/1-95.mp3', track: 'KB 1.95', q: 'How much is the bill?', opts: ['25,30 €', '23,50 €', '35,20 €'], a: 0 },
        { ref: 'KB 12b', t: 'order', q: 'Paying dialogue', prompt: 'Tap the lines.', a: 'Wir möchten bitte zahlen. Zusammen oder getrennt? Zusammen. Das macht 16,60 Euro. Machen Sie 18, bitte.', words: ['Wir möchten bitte zahlen.', 'Zusammen oder getrennt?', 'Zusammen.', 'Das macht 16,60 Euro.', 'Machen Sie 18, bitte.'] },
        { ref: 'KB 12', t: 'audio', src: 'kb/1-96.mp3', track: 'KB 1.96', q: 'Gut gesagt: the bill is 17,90 €. The guest says "Machen Sie 19 Euro, bitte". What does that mean?', opts: ['I pay 19 €, keep the rest as a tip.', 'Give me 19 € back.', 'The bill is wrong.'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-97.mp3', track: 'KB 1.97', q: 'Right or wrong?', prompt: 'Jan und Leela waren im Restaurant Figaro.', opts: ['wrong', 'right'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-97.mp3', track: 'KB 1.97', q: 'Right or wrong?', prompt: 'Die Pizza war kalt.', opts: ['right', 'wrong'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-97.mp3', track: 'KB 1.97', q: 'Right or wrong?', prompt: 'Der Hund hatte Durst.', opts: ['right', 'wrong'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-97.mp3', track: 'KB 1.97', q: 'Right or wrong?', prompt: 'Sie hatten viel Spaß.', opts: ['right', 'wrong'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-97.mp3', track: 'KB 1.97', q: 'Right or wrong?', prompt: 'Leela trifft Jan heute wieder.', opts: ['wrong', 'right'], a: 0 },
        { ref: 'KB 13b', t: 'cloze', q: 'Tell about a restaurant visit', prompt: 'Das Essen ___ sehr gut, aber der Kellner ___ nicht nett. (sein)', a: ['war, war', 'war war'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 11a', t: 'order', q: 'Order dialogue', prompt: 'Tap the lines.', a: 'Was möchten Sie trinken? Ich nehme einen Apfelsaft. Möchten Sie etwas essen? Ich hätte gern eine Suppe. Gern, kommt sofort.', words: ['Was möchten Sie trinken?', 'Ich nehme einen Apfelsaft.', 'Möchten Sie etwas essen?', 'Ich hätte gern eine Suppe.', 'Gern, kommt sofort.'] },
        { ref: 'ÜB 11b', t: 'audio', src: 'ub/1-62.mp3', track: 'ÜB 1.62', q: 'The waiter asks two questions. What is the first one about?', opts: ['drinks', 'food', 'the bill'], a: 0 },
        { ref: 'ÜB 11c', t: 'type', q: 'Ask the waiter', prompt: 'Ask for a spoon politely.', a: ['[Entschuldigung, |][kann ich|könnte ich|können wir] [bitte |]einen Löffel haben?', '[Entschuldigung, |]ich hätte gern einen Löffel.', '[Entschuldigung, |][können|könnten] Sie mir [bitte |]einen Löffel bringen?', '[Entschuldigung, |]ich brauche [bitte |]einen Löffel.'] },
        { ref: 'ÜB 11c', t: 'match', q: 'On the table', pairs: [['die Gabel', 'fork'], ['der Löffel', 'spoon'], ['das Messer', 'knife'], ['die Serviette', 'napkin'], ['die Tasse', 'cup']] },
        { ref: 'ÜB 12a', t: 'cloze', q: 'Paying: what do you say?', prompt: '○ Zusammen oder ___? ● Getrennt.', a: ['getrennt'] },
        { ref: 'ÜB 12a', t: 'cloze', q: 'Paying: round up', prompt: 'Das macht 10,70 €. – ___ Sie 12, bitte.', a: ['Machen'] },
        { ref: 'ÜB 12b', t: 'match', q: 'Another way to say it', pairs: [['Zahlen, bitte!', 'Die Rechnung, bitte.'], ['Zusammen oder getrennt?', 'Geht das zusammen?'], ['Machen Sie zwölf Euro, bitte.', 'Zwölf, bitte.'], ['Vielen Dank.', 'Danke schön.']] },
        { ref: 'ÜB 13a', t: 'cloze', q: 'war / waren / hatte', prompt: 'Wie ___ das Essen? – Super!', a: ['war'] },
        { ref: 'ÜB 13a', t: 'cloze', q: 'war / waren / hatte', prompt: 'Wir ___ im Park und ___ viel Spaß. (sein, haben)', a: ['waren, hatten', 'waren hatten'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 13b', t: 'match', q: 'Präteritum', pairs: [['ich (haben)', 'hatte'], ['du (sein)', 'warst'], ['wir (haben)', 'hatten'], ['ihr (sein)', 'wart'], ['sie (sein, Pl.)', 'waren']] },
        { ref: 'ÜB 13b', t: 'cloze', q: 'Präteritum', prompt: 'Ich ___ gestern keine Zeit. (haben)', a: ['hatte'] },
        { ref: 'ÜB 13c', t: 'order', q: 'Make a sentence', prompt: 'Past tense', a: 'Die Kinder hatten Hunger und Durst.', words: ['Die Kinder', 'hatten', 'Hunger und Durst.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Zusammen oder getrennt? Getrennt, bitte.' },
      ],
    },
    // ------------------------------------------------------------ L6 Lokale und Events (KB 14–15, ÜB 14–15)
    {
      id: 'c6-l6', title: 'Kneipen & Events', sub: 'Finding information in texts and on the radio', book: 'KB S. 70–71 · ÜB S. 78',
      words: ['c6w43', 'c6w44', 'c6w45', 'c6w46', 'c6w47', 'c6w48'],
      items: [
        T('Wichtige Informationen finden', `Don\'t try to understand everything. Look for the answers: <b>Wo?</b> · <b>Wann geöffnet?</b> · <b>Was kostet es?</b><br>
          On the radio listen for: Preis, Ticket, Karte, kosten, Euro, Franken, and the numbers.`),
        { ref: 'KB 14a', t: 'mc', q: 'Where and when?', prompt: 'Ein Beisl ist eine Kneipe in Wien. Es hat meistens ab Nachmittag geöffnet.\n\nWhen is it open?', opts: ['from the afternoon', 'only in summer', 'only in the morning'], a: 0 },
        { ref: 'KB 14a', t: 'mc', q: 'Read about the beer garden', prompt: 'Im Biergarten gibt es keine Kellner. Essen kann man selbst mitbringen.\n\nRight or wrong: you can bring your own food.', opts: ['right', 'wrong'], a: 0 },
        { ref: 'KB 14b', t: 'type', q: 'Say what you want to visit', prompt: 'Say: I would like to visit a beach bar.', a: ['Ich möchte eine Strandbar besuchen.', 'Ich möchte gern eine Strandbar besuchen.'] },
        { ref: 'KB 14c', t: 'cloze', q: 'Talk about your city', prompt: 'Bei uns ___ es viele Cafés.', a: ['gibt'] },
        { ref: 'KB 15a', t: 'mc', q: 'Which information is missing?', prompt: 'Konzert: Band Sonne, in der Halle Nord, Beginn 20 Uhr, Tickets 25 €.', opts: ['the date', 'the price', 'the place'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: 'When is the Erfurt marathon?', opts: ['18.8.', '28.8.', '19.9.'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: 'What does the full marathon cost?', opts: ['39 €', '33 €', '49 €'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: 'What do tickets for the football match cost?', opts: ['80 €', '18 €', '45 €'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: 'What time do the films in Zurich start?', opts: ['21:00', '20:00', '19:00'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: 'Where is the long museum night?', opts: ['Berlin', 'Vienna', 'Zurich'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-98.mp3', track: 'KB 1.98', q: "When is Mark Forster's concert?", opts: ['16.9.', '6.9.', '19.8.'], a: 0 },
        { ref: 'KB 15c', t: 'type', q: 'Invite a friend', prompt: 'Say: I would like to go to a concert. Are you coming?', a: ['Ich möchte [gern |][ins Konzert|in ein Konzert|zu einem Konzert|auf ein Konzert] gehen. [Kommst|Willst|Möchtest] du [mit|mitkommen]?'] },
        { ref: 'KB 15d', t: 'mc', q: 'What can you do in a museum night?', opts: ['visit museums in the evening', 'run a marathon', 'watch films outdoors'], a: 0 },
        { ref: 'ÜB 14a', t: 'mc', q: 'Read the e-mail', prompt: 'Lieber Tim,\nhast du am Freitag Zeit? Wir treffen uns in der neuen Bar am Fluss. Bei Regen gehen wir ins Café.\nViele Grüße, Lea\n\nWhere do they meet on a sunny day?', opts: ['at the bar by the river', 'at the café', 'at home'], a: 0 },
        { ref: 'ÜB 14b', t: 'cloze', q: 'Write a reply', prompt: 'Liebe Lea, ___ für deine Mail.', a: ['danke', 'Danke'] },
        { ref: 'ÜB 14b', t: 'type', q: 'Suggest another day', prompt: 'Say: On Friday I have no time. Can we meet on Saturday?', a: ['[Am Freitag habe ich|Ich habe am Freitag] [leider |]keine Zeit. Können wir uns am Samstag treffen?'] },
        { ref: 'ÜB 15', t: 'mc', q: 'You want to see a rock concert', prompt: 'A: CD-Laden – Alle CDs ab 2 €\nB: Konzertsommer – Bands, Termine, Ticketpreise im Internet', opts: ['B', 'A'], a: 0 },
      ],
    },
    // ------------------------------------------------------------ L7 Das kann ich (ÜB R1–R3)
    {
      id: 'c6-l7', title: 'Das kann ich', sub: 'Self-check (ÜB p. 79)', book: 'ÜB S. 79',
      items: [
        { ref: 'ÜB R1', t: 'type', q: 'You are the guest: order', prompt: '○ Was möchten Sie? ● …', a: ['[Ich möchte|Ich hätte gern|Ich nehme|Für mich] [bitte |]eine Cola[, bitte|].'], re: '^(ich möchte|ich hätte gerne?|ich nehme|für mich)( bitte)? (eine|einen|ein) [a-zäöüß]+' },
        { ref: 'ÜB R1', t: 'type', q: 'You are the guest: pay', prompt: 'Call the waiter and ask to pay.', a: ['[Entschuldigung, |][wir möchten|ich möchte|wir würden gern|kann ich|können wir] [bitte |][zahlen|bezahlen].', '[Entschuldigung, |][die Rechnung|zahlen|bezahlen], bitte!'] },
        { ref: 'ÜB R2', t: 'cloze', q: 'How was it?', prompt: 'Das Fest ___ toll. Die Leute ___ nett. (sein)', a: ['war, waren', 'war waren'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB R3', t: 'audio', src: 'ub/1-63.mp3', track: 'ÜB 1.63', q: 'When is the Clueso concert?', opts: ['24.3. at 8 pm', '4.3. at 8 pm', '24.3. at 9 pm'], a: 0 },
        { ref: 'ÜB R3', t: 'audio', src: 'ub/1-63.mp3', track: 'ÜB 1.63', q: 'How much is a ticket?', opts: ['35 €', '25 €', '53 €'], a: 0 },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c6-test', kind: 'test', title: 'Kapiteltest 6', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Choose', prompt: 'am 3.', opts: ['am dritten', 'am dreiten', 'am drei'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'am 20.', opts: ['am zwanzigsten', 'am zwanzigten', 'am zweizigsten'], a: 0 },
        { t: 'mc', q: 'Listen. Which date?', say: 'am siebten März', opts: ['7.3.', '3.7.', '17.3.'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Er ___ seine Freunde ein.', opts: ['lädt', 'laden', 'ladet'], a: 0 },
        { t: 'order', q: 'Build the sentence', prompt: 'I will pick you up.', a: 'Ich hole dich ab.', words: ['Ich', 'hole', 'dich', 'ab.'] },
        { t: 'order', q: 'Build the sentence', prompt: 'When does the party start?', a: 'Wann fängt die Party an?', words: ['Wann', 'fängt', 'die Party', 'an?'] },
        { t: 'order', q: 'Build the sentence', prompt: 'I would like to invite you.', a: 'Ich möchte dich einladen.', words: ['Ich', 'möchte', 'dich', 'einladen.'] },
        { t: 'mc', q: 'Choose', prompt: 'Das Geschenk ist für ___. (er)', opts: ['ihn', 'er', 'ihm'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Die Pizza ist für ___. (wir)', opts: ['uns', 'euch', 'unser'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Sie ___ ein Wasser. (möchten)', opts: ['möchte', 'möchtest', 'möchtet'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Gestern ___ ich im Kino.', opts: ['war', 'hatte', 'bin'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Wir ___ keinen Hunger. (Präteritum)', opts: ['hatten', 'waren', 'hattet'], a: 0 },
        { t: 'cloze', q: 'Complete', prompt: '___ du gestern Zeit? (haben, Präteritum)', a: ['Hattest'] },
        { t: 'cloze', q: 'Complete', prompt: 'Wie ___ das Wochenende? (sein, Präteritum)', a: ['war'] },
        { t: 'type', q: 'Plural', prompt: 'das Geschenk', a: ['die Geschenke'] },
        { t: 'mc', q: 'Waiter asks "Zusammen oder getrennt?"', opts: ['Getrennt, bitte.', 'Stimmt so.', 'Macht nichts.'], a: 0 },
        { t: 'mc', q: 'You give a tip by saying …', opts: ['Stimmt so.', 'Zahlen, bitte.', 'Ich nehme es.'], a: 0 },
        { t: 'dictation', q: 'Listen and write', say: 'Wir hatten viel Spaß.', a: ['Wir hatten viel Spaß.'] },
        { t: 'type', q: 'Order politely', prompt: 'For me a coffee, please.', a: ['Für mich [bitte |]einen Kaffee[|, bitte].', '[Ich möchte |Ich hätte gern |Ich nehme |][bitte |]einen Kaffee[ für mich|][|, bitte].'] },
        { t: 'cloze', q: 'Complete', prompt: 'Ich mache am Samstag eine Party. ___ du mit? (kommen)', a: ['Kommst'] },
        { t: 'mc', q: 'Read and answer', prompt: 'Am fünften Juni hat Kai Geburtstag. Er lädt zehn Freunde ein und grillt im Garten.\n\nWhat happens on 5 June?', opts: ['a barbecue in the garden', 'a trip to the mountains', 'a concert'], a: 0 },
      ],
    },
  ],
};
