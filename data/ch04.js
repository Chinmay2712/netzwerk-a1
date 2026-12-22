// Kapitel 4 — Guten Appetit!
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const ch04 = {
  n: 4,
  title: 'Guten Appetit!',
  goals: 'food and shops · plan a shopping trip · accusative · shopping conversations and prices · at the table · möchten, mögen, essen · talk about eating habits',
  tracks: [...Array.from({ length: 19 }, (_, i) => `kb/1-${i + 41}.mp3`),
           ...Array.from({ length: 4 }, (_, i) => `ub/1-${i + 44}.mp3`)],

  words: [
    { id: 'c4w01', de: 'das Obst (Sg.)', en: 'fruit' },
    { id: 'c4w02', de: 'der Apfel', pl: 'die Äpfel', en: 'apple' },
    { id: 'c4w03', de: 'die Banane', pl: 'die Bananen', en: 'banana' },
    { id: 'c4w04', de: 'die Birne', pl: 'die Birnen', en: 'pear' },
    { id: 'c4w05', de: 'das Gemüse (Sg.)', en: 'vegetables' },
    { id: 'c4w06', de: 'die Gurke', pl: 'die Gurken', en: 'cucumber' },
    { id: 'c4w07', de: 'die Kartoffel', pl: 'die Kartoffeln', en: 'potato' },
    { id: 'c4w08', de: 'der Salat', pl: 'die Salate', en: 'salad, lettuce' },
    { id: 'c4w09', de: 'die Tomate', pl: 'die Tomaten', en: 'tomato' },
    { id: 'c4w10', de: 'die Zwiebel', pl: 'die Zwiebeln', en: 'onion' },
    { id: 'c4w11', de: 'das Brot', pl: 'die Brote', en: 'bread' },
    { id: 'c4w12', de: 'das Brötchen', pl: 'die Brötchen', en: 'bread roll' },
    { id: 'c4w13', de: 'der Kuchen', pl: 'die Kuchen', en: 'cake' },
    { id: 'c4w14', de: 'der Keks', pl: 'die Kekse', en: 'biscuit, cookie' },
    { id: 'c4w15', de: 'das Fleisch (Sg.)', en: 'meat' },
    { id: 'c4w16', de: 'das Hähnchen', pl: 'die Hähnchen', en: 'chicken' },
    { id: 'c4w17', de: 'der Schinken', pl: 'die Schinken', en: 'ham' },
    { id: 'c4w18', de: 'die Wurst', pl: 'die Würste', en: 'sausage, cold cuts' },
    { id: 'c4w19', de: 'das Würstchen', pl: 'die Würstchen', en: 'small sausage' },
    { id: 'c4w20', de: 'der Fisch', pl: 'die Fische', en: 'fish' },
    { id: 'c4w21', de: 'die Butter (Sg.)', en: 'butter' },
    { id: 'c4w22', de: 'der Käse (Sg.)', en: 'cheese' },
    { id: 'c4w23', de: 'die Milch (Sg.)', en: 'milk' },
    { id: 'c4w24', de: 'der Joghurt', pl: 'die Joghurts', en: 'yoghurt' },
    { id: 'c4w25', de: 'die Sahne (Sg.)', en: 'cream' },
    { id: 'c4w26', de: 'das Ei', pl: 'die Eier', en: 'egg' },
    { id: 'c4w27', de: 'der Reis (Sg.)', en: 'rice' },
    { id: 'c4w28', de: 'die Nudel', pl: 'die Nudeln', en: 'noodle, pasta' },
    { id: 'c4w29', de: 'das Müsli', pl: 'die Müslis', en: 'muesli' },
    { id: 'c4w30', de: 'die Marmelade', pl: 'die Marmeladen', en: 'jam' },
    { id: 'c4w31', de: 'die Schokolade', pl: 'die Schokoladen', en: 'chocolate' },
    { id: 'c4w32', de: 'der Zucker (Sg.)', en: 'sugar' },
    { id: 'c4w33', de: 'das Salz / der Pfeffer', en: 'salt / pepper' },
    { id: 'c4w34', de: 'das Öl / der Essig', en: 'oil / vinegar' },
    { id: 'c4w35', de: 'die Suppe', pl: 'die Suppen', en: 'soup' },
    { id: 'c4w36', de: 'das Getränk', pl: 'die Getränke', en: 'drink' },
    { id: 'c4w37', de: 'das Wasser', en: 'water' },
    { id: 'c4w38', de: 'der Saft', pl: 'die Säfte', en: 'juice' },
    { id: 'c4w39', de: 'der Kaffee / der Tee', en: 'coffee / tea' },
    { id: 'c4w40', de: 'die Bäckerei', pl: 'die Bäckereien', en: 'bakery' },
    { id: 'c4w41', de: 'die Metzgerei', pl: 'die Metzgereien', en: 'butcher\'s' },
    { id: 'c4w42', de: 'der Supermarkt', pl: 'die Supermärkte', en: 'supermarket' },
    { id: 'c4w43', de: 'die Packung / die Dose / die Flasche', en: 'packet / tin / bottle' },
    { id: 'c4w44', de: 'der Becher / das Glas / die Tüte', en: 'pot (yoghurt) / jar / bag' },
    { id: 'c4w45', de: 'das Gramm / das Kilo / der Liter', en: 'gram / kilo / litre' },
    { id: 'c4w46', de: 'das Stück', pl: 'die Stücke', en: 'piece' },
    { id: 'c4w47', de: 'kaufen / einkaufen', en: 'to buy / to go shopping' },
    { id: 'c4w48', de: 'brauchen', en: 'to need' },
    { id: 'c4w49', de: 'möchten (ich möchte)', en: 'would like' },
    { id: 'c4w50', de: 'mögen (ich mag)', en: 'to like' },
    { id: 'c4w51', de: 'essen (du isst, er isst)', en: 'to eat' },
    { id: 'c4w52', de: 'trinken', en: 'to drink' },
    { id: 'c4w53', de: 'nehmen (du nimmst, er nimmt)', en: 'to take' },
    { id: 'c4w54', de: 'Was kostet …? / Wie viel kostet …?', en: 'How much is …?' },
    { id: 'c4w55', de: 'Sonst noch etwas?', en: 'Anything else?' },
    { id: 'c4w56', de: 'Ist das alles?', en: 'Is that everything?' },
    { id: 'c4w57', de: 'der Kassenzettel', pl: 'die Kassenzettel', en: 'receipt' },
    { id: 'c4w58', de: 'teuer / billig', en: 'expensive / cheap' },
    { id: 'c4w59', de: 'Guten Appetit! – Danke, gleichfalls!', en: 'Enjoy your meal! – You too!' },
    { id: 'c4w60', de: 'Schmeckt\'s?', en: 'Do you like it? (taste)' },
    { id: 'c4w61', de: 'lecker', en: 'tasty, delicious' },
    { id: 'c4w62', de: 'Ich bin satt.', en: 'I\'m full.' },
    { id: 'c4w63', de: 'das Frühstück / das Mittagessen / das Abendessen', en: 'breakfast / lunch / dinner' },
    { id: 'c4w64', de: 'morgens, vormittags, mittags, nachmittags, abends', en: 'in the morning … in the evening' },
    { id: 'c4w65', de: 'die Einladung', pl: 'die Einladungen', en: 'invitation' },
    { id: 'c4w66', de: 'süß', en: 'sweet' },
  ],

  grammar: [
    { title: 'Accusative: den, einen, keinen', html: `
      <table><tr><th></th><th>Nominativ</th><th>Akkusativ</th></tr>
      <tr><td>masculine</td><td>der / ein / kein Käse</td><td><b>den / einen / keinen</b> Käse</td></tr>
      <tr><td>neuter</td><td>das / ein / kein Brot</td><td>das / ein / kein Brot</td></tr>
      <tr><td>feminine</td><td>die / eine / keine Gurke</td><td>die / eine / keine Gurke</td></tr>
      <tr><td>plural</td><td>die / – / keine Tomaten</td><td>die / – / keine Tomaten</td></tr></table>
      Only <b>masculine</b> changes: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>.<br>
      <i>Der Apfel ist rot. → Ich kaufe <b>einen</b> Apfel.</i>` },
    { title: 'Verbs with the accusative', html: `
      brauchen · haben · kaufen · essen · trinken · nehmen · kochen · machen · mögen · möchten + <b>Akkusativ</b><br>
      <i>Wir brauchen <b>einen</b> Salat. Ich habe <b>keinen</b> Käse. Er nimmt <b>den</b> Schinken.</i>` },
    { title: 'möchten, mögen, essen, nehmen', html: `
      <table><tr><th></th><th>möchten</th><th>mögen</th><th>essen</th><th>nehmen</th></tr>
      <tr><td>ich</td><td>möchte</td><td>mag</td><td>esse</td><td>nehme</td></tr>
      <tr><td>du</td><td>möchtest</td><td>magst</td><td><b>isst</b></td><td><b>nimmst</b></td></tr>
      <tr><td>er/es/sie</td><td>möchte</td><td>mag</td><td><b>isst</b></td><td><b>nimmt</b></td></tr>
      <tr><td>wir</td><td>möchten</td><td>mögen</td><td>essen</td><td>nehmen</td></tr>
      <tr><td>ihr</td><td>möchtet</td><td>mögt</td><td>esst</td><td>nehmt</td></tr>
      <tr><td>sie/Sie</td><td>möchten</td><td>mögen</td><td>essen</td><td>nehmen</td></tr></table>
      <i>Ich esse gern Schokolade.</i> = <i>Ich mag Schokolade.</i> · <i>Ich möchte ein Wasser.</i> = I would like a water.` },
    { title: 'Word order: verb in position 2', html: `
      <table><tr><th>1</th><th>2</th><th></th></tr>
      <tr><td>Lina</td><td><b>isst</b></td><td>morgens Müsli.</td></tr>
      <tr><td>Morgens</td><td><b>isst</b></td><td>Lina Müsli.</td></tr></table>
      In a statement the verb is always <b>position 2</b>. The subject comes before or right after the verb.` },
    { title: 'Prices, packaging, quantities', html: `
      0,99 € = neunundneunzig Cent · 1,09 € = ein Euro neun · 2,20 € = zwei Euro zwanzig<br>
      eine Flasche Milch · eine Packung Zucker · ein Glas Marmelade · ein Becher Joghurt · eine Dose Tomaten · eine Tüte<br>
      g = Gramm · kg = Kilo · l = Liter – <b>no plural</b>: <i>200 Gramm Schinken, zwei Kilo Tomaten</i>.` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 Lebensmittel (KB 1–2, ÜB 1–2)
    {
      id: 'c4-l1', title: 'Lebensmittel', sub: 'Food and shops', book: 'KB S. 44–45 · ÜB S. 46',
      words: ['c4w01', 'c4w02', 'c4w03', 'c4w05', 'c4w06', 'c4w07', 'c4w09', 'c4w11', 'c4w12', 'c4w13', 'c4w15', 'c4w17', 'c4w18', 'c4w20', 'c4w21', 'c4w22', 'c4w23', 'c4w24', 'c4w25', 'c4w26', 'c4w30', 'c4w38', 'c4w39', 'c4w40', 'c4w41', 'c4w42', 'c4w63'],
      items: [
        T('Essen und Trinken', `<b>Frühstück:</b> das Brötchen · die Butter · die Marmelade · der Käse · das Ei · das Müsli · der Joghurt · der Tee · der Kaffee<br>
          <b>Mittagessen:</b> das Fleisch · die Kartoffeln · das Gemüse · der Salat · das Wasser · der Apfelsaft<br>
          <b>Kaffee und Kuchen:</b> der Kuchen · die Sahne · der Keks · der Zucker<br>
          <b>Abendessen:</b> das Brot · die Wurst · der Schinken · die Tomate · die Gurke · die Suppe<br><br>
          Shops: <b>die Bäckerei</b> (bread) · <b>die Metzgerei</b> (meat) · <b>der Markt</b> · <b>der Supermarkt</b>`),
        { ref: 'KB 1a', t: 'match', q: 'Match the food', pairs: [['die Gurke', 'cucumber'], ['das Brötchen', 'bread roll'], ['der Käse', 'cheese'], ['die Sahne', 'cream'], ['das Ei', 'egg']] },
        { ref: 'KB 1a', t: 'match', q: 'Match the food', pairs: [['die Wurst', 'sausage'], ['das Gemüse', 'vegetables'], ['der Schinken', 'ham'], ['die Birne', 'pear'], ['der Saft', 'juice']] },
        { ref: 'KB 1b', t: 'mc', q: 'Which German word is (almost) the same in English?', opts: ['die Banane', 'die Gurke', 'das Brötchen'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-41.mp3', track: 'KB 1.41', q: 'Conversation 1: where are they?', opts: ['in der Metzgerei', 'in der Bäckerei', 'auf dem Markt', 'im Supermarkt'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-42.mp3', track: 'KB 1.42', q: 'Recording 2: where are you?', opts: ['in der Metzgerei', 'in der Bäckerei', 'auf dem Markt', 'im Supermarkt'], a: 3 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-43.mp3', track: 'KB 1.43', q: 'Conversation 3: where are they?', opts: ['in der Metzgerei', 'in der Bäckerei', 'auf dem Markt', 'im Supermarkt'], a: 1 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-44.mp3', track: 'KB 1.44', q: 'Conversation 4: where are they?', opts: ['in der Metzgerei', 'in der Bäckerei', 'auf dem Markt', 'im Supermarkt'], a: 2 },
        { ref: 'KB 2b', t: 'audio', src: 'kb/1-41.mp3', track: 'KB 1.41', q: 'Which word do you hear?', opts: ['der Schinken', 'der Fisch', 'die Butter'], a: 0 },
        { ref: 'KB 2b', t: 'audio', src: 'kb/1-44.mp3', track: 'KB 1.44', q: 'What does the customer buy?', opts: ['potatoes, bananas, apples', 'tomatoes, cucumbers, bread', 'milk, cheese, eggs'], a: 0 },
        { ref: 'KB 2b', t: 'audio', src: 'kb/1-44.mp3', track: 'KB 1.44', type: 'type', q: 'How much is it altogether? (e.g. 3,20)', a: ['7,40', '7,40 €', '7,40 Euro', '7.40'], ph: 'Preis …' },
        { ref: 'KB 2c', t: 'mc', q: 'Where do you buy bread rolls?', opts: ['in der Bäckerei', 'in der Metzgerei', 'auf dem Markt'], a: 0 },
        { ref: 'KB 2c', t: 'mc', q: 'Where do you buy sausages and meat?', opts: ['in der Bäckerei', 'in der Metzgerei', 'im Café'], a: 1 },
        { ref: 'KB 2c', t: 'type', q: 'Write the sentence', prompt: 'I buy vegetables at the market.', a: ['Ich kaufe [Gemüse|das Gemüse] auf dem Markt.', 'Ich kaufe auf dem Markt Gemüse.', 'Auf dem Markt kaufe ich Gemüse.', 'Gemüse kaufe ich auf dem Markt.'] },
        { ref: 'ÜB 1a', t: 'mc', q: 'Does it go in the fridge?', prompt: 'die Butter', opts: ['yes – in den Kühlschrank', 'no'], a: 0 },
        { ref: 'ÜB 1a', t: 'mc', q: 'Does it go in the fridge?', prompt: 'der Zucker', opts: ['yes – in den Kühlschrank', 'no'], a: 1 },
        { ref: 'ÜB 1b', t: 'type', q: 'Find the word in the letter row. Write it with article and plural', prompt: 'XBANANEQL', a: ['die Banane, die Bananen', 'die Banane die Bananen'], ph: 'die …, die …' },
        { ref: 'ÜB 1b', t: 'type', q: 'Find the word in the letter row. Write it with article and plural', prompt: 'TKEKSWAR', a: ['der Keks, die Kekse', 'der Keks die Kekse'], ph: 'der …, die …' },
        { ref: 'ÜB 1b', t: 'type', q: 'Find the word in the letter row. Write it with article and plural', prompt: 'MAPFELUZ', a: ['der Apfel, die Äpfel', 'der Apfel die Äpfel'], ph: 'der …, die …' },
        { ref: 'ÜB 2', t: 'type', q: 'Unscramble the shop. Write it with article', prompt: 'REICKÄBE (hint: bread)', a: ['die Bäckerei'] },
        { ref: 'ÜB 2', t: 'type', q: 'Unscramble the shop. Write it with article', prompt: 'KAMRT', a: ['der Markt'] },
        { ref: 'ÜB 2', t: 'type', q: 'Unscramble the shop. Write it with article', prompt: 'GEMZETREI (hint: meat)', a: ['die Metzgerei'] },
        { t: 'speak', q: 'Say it out loud', a: 'Ich kaufe Brot in der Bäckerei.' },
      ],
    },
    // ------------------------------------------------------------ L2 Kommt ihr? (KB 3–5, ÜB 3–5)
    {
      id: 'c4-l2', title: 'Kommt ihr?', sub: 'Invitations, shopping lists, accusative, umlauts', book: 'KB S. 46 · ÜB S. 46–49',
      words: ['c4w08', 'c4w10', 'c4w19', 'c4w36', 'c4w47', 'c4w48', 'c4w65'],
      items: [
        T('Akkusativ', `<table><tr><th></th><th>Nominativ</th><th>Akkusativ</th></tr>
          <tr><td>m</td><td><b>Der</b> Käse ist gut.</td><td>Ich kaufe <b>den / einen / keinen</b> Käse.</td></tr>
          <tr><td>n</td><td>Das Brot ist gut.</td><td>Ich kaufe das / ein / kein Brot.</td></tr>
          <tr><td>f</td><td>Die Gurke ist gut.</td><td>Ich kaufe die / eine / keine Gurke.</td></tr>
          <tr><td>pl</td><td>Die Tomaten sind gut.</td><td>Ich kaufe die / – / keine Tomaten.</td></tr></table>
          Only masculine changes! Verbs: brauchen, haben, kaufen, kochen, machen, essen + Akkusativ.`),
        { ref: 'KB 3a', t: 'mc', q: 'Message: "Wir kochen heute Abend Pasta. Kommt ihr?" Which answer fits?', opts: ['Gern! Wir bringen einen Salat mit. Bis später!', 'Wo seid ihr? Wir warten schon.', 'Danke, das ist alles.'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/1-45.mp3', track: 'KB 1.45', q: 'The man goes to the market. What does he buy there?', opts: ['eggs, tomatoes, a cucumber and bread', 'cheese, oil and drinks', 'meat and sausages'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/1-45.mp3', track: 'KB 1.45', q: 'The woman goes to the supermarket. What does she buy?', opts: ['cheese, oil and drinks', 'eggs and tomatoes', 'meat and sausages'], a: 0 },
        { ref: 'KB 3b', t: 'audio', src: 'kb/1-45.mp3', track: 'KB 1.45', q: "Why doesn't he buy the cheese at the market?", opts: ['It is too expensive there.', "They don't sell cheese.", "He doesn't like cheese."], a: 0 },
        { ref: 'KB 3c', t: 'audio', src: 'kb/1-45.mp3', track: 'KB 1.45', q: 'What do they do after shopping?', opts: ['drink a coffee in a café', 'go to the cinema', 'cook at home'], a: 0 },
        { ref: 'KB 3d', t: 'cloze', q: 'Akkusativ', prompt: 'Der Salat ist frisch. → Ich kaufe ___ Salat.', a: ['den'] },
        { ref: 'KB 3d', t: 'cloze', q: 'Akkusativ', prompt: 'Ein Apfel kostet 50 Cent. → Ich nehme ___ Apfel.', a: ['einen'] },
        { ref: 'KB 3d', t: 'cloze', q: 'Akkusativ', prompt: 'Wir haben ___ Zucker mehr. (kein)', a: ['keinen'] },
        { ref: 'KB 3d', t: 'cloze', q: 'Akkusativ', prompt: 'Ich kaufe ___ Milch. (die)', a: ['die'], tip: 'Feminine: no change in the accusative.' },
        { ref: 'KB 4', t: 'type', q: 'Plan the meal (example)', prompt: 'Write: We are cooking a soup. We need tomatoes and an onion.', a: ['Wir kochen eine Suppe[. Wir| und wir| und] brauchen Tomaten und eine Zwiebel.'] },
        { ref: 'KB 5a', t: 'audio', src: 'kb/1-46.mp3', track: 'KB 1.46', q: 'Listen: which pair do you hear first?', opts: ['Apfel – Äpfel', 'Saft – Säfte', 'Brot – Brötchen'], a: 0 },
        { ref: 'KB 5a', t: 'speak', q: 'Listen and repeat (umlauts)', a: 'Äpfel, Säfte, Brötchen, Märkte' },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-47.mp3', track: 'KB 1.47', q: 'Which of these words from the recording has an umlaut?', opts: ['Gäste', 'Markt', 'Hobby'], a: 0 },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-47.mp3', track: 'KB 1.47', q: 'Which of these words from the recording has NO umlaut?', opts: ['Kartoffel', 'Glück', 'Wörterbuch'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/1-44.mp3', track: 'ÜB 1.44', q: 'Message 1 (Sunday, 4 o\'clock, cake): which invitation?', opts: ['Kaffee und Kuchen', 'Frühstück', 'Abendessen'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/1-44.mp3', track: 'ÜB 1.44', q: 'Message 2 (Lukas): which invitation?', opts: ['Mittagessen', 'Abendessen', 'Frühstück'], a: 1 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/1-44.mp3', track: 'ÜB 1.44', q: 'Message 3 (Svenja, half past nine): which invitation?', opts: ['Frühstück', 'Kaffee und Kuchen', 'Mittagessen'], a: 0 },
        { ref: 'ÜB 3a', t: 'audio', src: 'ub/1-44.mp3', track: 'ÜB 1.44', q: 'Message 4 (12 o\'clock): which invitation?', opts: ['Abendessen', 'Mittagessen', 'Frühstück'], a: 1 },
        { ref: 'ÜB 3b', t: 'order', q: 'Put the dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Wir machen am Sonntag ein Picknick. Kommen Sie auch? Ja, gern. Was brauchen Sie noch? Vielleicht einen Salat? Klar, ich mache einen Kartoffelsalat.', words: ['Wir machen am Sonntag ein Picknick. Kommen Sie auch?', 'Ja, gern. Was brauchen Sie noch?', 'Vielleicht einen Salat?', 'Klar, ich mache einen Kartoffelsalat.'] },
        { ref: 'ÜB 3c', t: 'mc', q: 'Sweet or not sweet?', prompt: 'die Schokolade', opts: ['süß', 'nicht süß'], a: 0 },
        { ref: 'ÜB 3c', t: 'mc', q: 'Sweet or not sweet?', prompt: 'der Schinken', opts: ['süß', 'nicht süß'], a: 1 },
        { ref: 'ÜB 3d', t: 'cloze', q: 'Shopping list – definite article in the accusative', prompt: 'Jana: Kuchen → Jana backt ___ Kuchen.', a: ['den'] },
        { ref: 'ÜB 3d', t: 'cloze', q: 'Shopping list – definite article in the accusative', prompt: 'Ali: Getränke → Ali kauft ___ Getränke.', a: ['die'] },
        { ref: 'ÜB 3e', t: 'mc', q: 'Which is right?', prompt: 'Ich mache ___ Salat.', opts: ['einen', 'ein', 'eine'], a: 0 },
        { ref: 'ÜB 3e', t: 'mc', q: 'Which is right?', prompt: 'Haben wir noch ___ Eier?', opts: ['einen', 'eine', '– (no article)'], a: 2 },
        { ref: 'ÜB 4a', t: 'cloze', q: 'Nominativ or Akkusativ? Use ein', prompt: 'Ist das ___ Apfel? – Nein, das ist ___ Birne.', a: ['ein, eine', 'ein eine'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 4a', t: 'cloze', q: 'Nominativ or Akkusativ? Use ein', prompt: 'Ich brauche noch ___ Kuchen.', a: ['einen'] },
        { ref: 'ÜB 4b', t: 'cloze', q: 'der/das/die, ein/eine or kein/keine?', prompt: 'Ich habe ___ Fisch im Kühlschrank, aber ___ Kartoffeln.', a: ['einen, keine', 'einen keine', 'den, keine'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 4c', t: 'type', q: 'What do you like cooking? (example)', prompt: 'Write: I like eating pasta with salad. I need tomatoes.', a: ['Ich esse gern [Nudeln|Pasta] mit Salat. [Ich brauche|Dafür brauche ich] Tomaten.'] },
        { ref: 'ÜB 4d', t: 'type', q: 'Answer the game question', prompt: '„Hast du einen Kuchen?" – No.', a: ['Nein, ich habe keinen Kuchen.', 'Nein, keinen Kuchen.', 'Ich habe keinen Kuchen.'] },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-45.mp3', track: 'ÜB 1.45', q: 'Singular ↔ plural: the plural of "Wort" is …', opts: ['Wörter', 'Worten', 'Wörte'], a: 0 },
        { ref: 'ÜB 5a', t: 'match', q: 'Connect the words (umlaut)', pairs: [['Saft', 'Säfte'], ['Wurst', 'Würste'], ['Koch', 'Köchin'], ['Mann', 'männlich']] },
        { ref: 'ÜB 5b', t: 'audio', src: 'ub/1-46.mp3', track: 'ÜB 1.46', q: 'Which of these words from the recording is written with ü?', opts: ['Würstchen', 'Köchin', 'Getränk'], a: 0 },
        { ref: 'ÜB 5b', t: 'speak', q: 'Listen and repeat', a: 'Brötchen, Getränk, Würstchen, Köchin' },
        { t: 'speak', q: 'Say it out loud', a: 'Wir brauchen noch einen Salat und keinen Käse.' },
      ],
    },
    // ------------------------------------------------------------ L3 Supermarkt (KB 6, ÜB 6)
    {
      id: 'c4-l3', title: 'Einkaufen im Supermarkt', sub: 'Shopping conversations and prices', book: 'KB S. 47 · ÜB S. 49–50',
      words: ['c4w27', 'c4w43', 'c4w44', 'c4w45', 'c4w46', 'c4w54', 'c4w55', 'c4w56', 'c4w57', 'c4w58'],
      items: [
        T('Beim Einkaufen', `<b>Wo finde ich …?</b> – Dort rechts. · <b>Was kostet …?</b> – 1,09 Euro.<br>
          <b>Wer kommt dran?</b> – Ich, bitte. · <b>Was möchten Sie?</b> – Ich möchte 200 Gramm Käse. · <b>Sonst noch etwas?</b> · <b>Ist das alles?</b> – Ja, danke.<br>
          Prices: 0,99 € = neunundneunzig Cent · 1,09 € = ein Euro neun · 2,20 € = zwei Euro zwanzig`),
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-48.mp3', track: 'KB 1.48', q: 'Dialogue 1: what does the man need?', opts: ['a euro for the shopping trolley', 'a bag', 'the receipt'], a: 0 },
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-49.mp3', track: 'KB 1.49', q: 'Dialogue 2: how much is the orange juice?', opts: ['1,09 €', '0,99 €', '1,90 €'], a: 0 },
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-50.mp3', track: 'KB 1.50', q: 'Dialogue 3: what does the customer buy?', opts: ['cheese and 150 g ham', 'sausages and bread', '100 g cheese only'], a: 0 },
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-51.mp3', track: 'KB 1.51', q: 'Dialogue 4: what is she looking for, and where is it?', opts: ['rice – on the right', 'rice – on the left', 'pasta – straight ahead'], a: 0 },
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-52.mp3', track: 'KB 1.52', type: 'type', q: 'Dialogue 5: how much is the bag? (cents, digits)', a: ['35', '35 Cent', '0,35', '0,35 €'], ph: 'Cent …' },
        { ref: 'KB 6a', t: 'audio', src: 'kb/1-52.mp3', track: 'KB 1.52', q: 'Dialogue 5: how much is it altogether?', opts: ['18,65 €', '18,35 €', '16,85 €'], a: 0 },
        { ref: 'KB 6a', t: 'mc', q: 'At the cheese counter. What does the shop assistant ask?', opts: ['Sonst noch etwas?', 'Wo finde ich Reis?', 'Können Sie wechseln?'], a: 0 },
        { ref: 'KB 6b', t: 'order', q: 'Put the dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Wer kommt dran? Ich, bitte. Ich möchte 200 Gramm Schinken. Sonst noch etwas? Nein, danke. Das ist alles.', words: ['Wer kommt dran?', 'Ich, bitte. Ich möchte 200 Gramm Schinken.', 'Sonst noch etwas?', 'Nein, danke. Das ist alles.'] },
        { ref: 'KB 6c', t: 'type', q: 'Say the price in words', prompt: '1,49 €', a: ['ein Euro neunundvierzig', 'einen Euro neunundvierzig'] },
        { ref: 'KB 6c', t: 'type', q: 'Say the price in words', prompt: '0,85 €', a: ['fünfundachtzig Cent'] },
        { ref: 'ÜB 6a', t: 'cloze', q: 'Kilian has bread and salad in his trolley – no cheese.', prompt: 'Kilian kauft ein Brot, ___ Salat, aber ___ Käse.', a: ['einen, keinen', 'einen keinen'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 6b', t: 'audio', src: 'ub/1-47.mp3', track: 'ÜB 1.47', type: 'type', q: 'Ad 1: price of 100 g cheese? (cents)', a: ['99', '99 Cent', '0,99', '0,99 €'], ph: 'Preis …' },
        { ref: 'ÜB 6b', t: 'audio', src: 'ub/1-47.mp3', track: 'ÜB 1.47', q: 'Ad 1: price of 100 g ham?', opts: ['1,09 €', '1,90 €', '0,99 €'], a: 0 },
        { ref: 'ÜB 6b', t: 'audio', src: 'ub/1-47.mp3', track: 'ÜB 1.47', q: 'Ad 2: 1 kg bananas and 5 apples cost …', opts: ['1,70 € and 1,30 €', '1,30 € and 1,70 €', '1,17 € and 1,03 €'], a: 0 },
        { ref: 'ÜB 6b', t: 'audio', src: 'ub/1-47.mp3', track: 'ÜB 1.47', q: 'Ad 3: coffee and a piece of cake cost …', opts: ['1,50 € and 1,80 €', '1,80 € and 1,50 €', '1,15 € and 1,08 €'], a: 0 },
        { ref: 'ÜB 6c', t: 'mc', q: 'Ask the price', prompt: '___ die Milch?', opts: ['Was kostet', 'Was kosten', 'Wie viel kosten'], a: 0 },
        { ref: 'ÜB 6c', t: 'mc', q: 'Ask the price', prompt: 'Was ___ die Tomaten?', opts: ['kostet', 'kosten'], a: 1, tip: 'Plural → kosten.' },
        { ref: 'ÜB 6d', t: 'mc', q: 'Packaging: what comes in a "Becher"?', opts: ['Joghurt', 'Zucker', 'Tomaten'], a: 0 },
        { ref: 'ÜB 6d', t: 'mc', q: 'Packaging: Marmelade comes in …', opts: ['ein Glas', 'eine Dose', 'eine Tüte'], a: 0 },
        { ref: 'ÜB 6d', t: 'mc', q: 'Which is right?', opts: ['zwei Kilo Tomaten', 'zwei Kilos Tomaten', 'zwei Kilogramme Tomaten'], a: 0, tip: 'Gramm, Kilo, Liter have no plural after a number.' },
        { ref: 'ÜB 6e', t: 'cloze', q: 'What does the customer say?', prompt: '○ Entschuldigung, wo ___ ich Reis? ● Dort links.', a: ['finde'] },
        { ref: 'ÜB 6e', t: 'cloze', q: 'What does the customer say?', prompt: '○ Was möchten Sie? ● Ich ___ 150 Gramm Käse, bitte.', a: ['möchte'] },
        { ref: 'ÜB 6e', t: 'cloze', q: 'What does the customer say?', prompt: '○ Brauchen Sie den Kassenzettel? ● ___, danke.', a: ['Ja', 'Nein'] },
        { t: 'speak', q: 'Say it out loud', a: 'Was kostet ein Kilo Äpfel?' },
      ],
    },
    // ------------------------------------------------------------ L4 Grillparty (KB 7–8, ÜB 7–8)
    {
      id: 'c4-l4', title: 'Die Grillparty', sub: 'At the table · möchten', book: 'KB S. 48 · ÜB S. 51',
      words: ['c4w16', 'c4w49', 'c4w52', 'c4w59', 'c4w60', 'c4w61', 'c4w62'],
      items: [
        T('Beim Essen', `<b>Guten Appetit!</b> – Danke, gleichfalls! · <b>Schmeckt's?</b> – Ja, das schmeckt sehr gut.<br>
          <b>Möchtest du noch …?</b> – Ja, gerne. … ist sehr lecker. / Nein, danke. Ich bin satt. / Nein, danke. Ich esse keinen Fisch.<br>
          Toasts: <b>Prost!</b> · <b>Zum Wohl!</b> · Lunchtime greeting at work: <b>Mahlzeit!</b><br><br>
          möchten: ich möchte · du möchtest · er/sie möchte · wir möchten · ihr möchtet · sie/Sie möchten`),
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-53.mp3', track: 'KB 1.53', q: 'Dialogue 1: what tastes very good?', opts: ['the meat', 'the salad', 'the sausages'], a: 0 },
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-54.mp3', track: 'KB 1.54', q: 'Dialogue 2: why does Lukas say no to another sausage?', opts: ['He is full.', 'He doesn\'t eat meat.', 'He doesn\'t like sausages.'], a: 0 },
        { ref: 'KB 7a', t: 'audio', src: 'kb/1-55.mp3', track: 'KB 1.55', q: 'Dialogue 3: why doesn\'t she want salad?', opts: ['She doesn\'t eat cucumbers.', 'She is full.', 'She doesn\'t eat tomatoes.'], a: 0 },
        { ref: 'KB 7b', t: 'mc', q: 'Someone says "Guten Appetit!" You answer:', opts: ['Danke, gleichfalls!', 'Prost!', 'Ich bin satt.'], a: 0 },
        { ref: 'KB 7b', t: 'type', q: 'Say no politely: you don\'t eat fish', prompt: '○ Möchtest du noch Fisch?\n● …', a: ['[Nein, danke. |Nein. |Danke, aber |]Ich [esse|mag] keinen Fisch.'] },
        { ref: 'KB 7', t: 'audio', src: 'kb/1-56.mp3', track: 'KB 1.56', q: 'Gut gesagt: which expression is NOT in the recording?', opts: ['Tschüss!', 'Prost!', 'Mahlzeit!'], a: 0 },
        { ref: 'KB 8a', t: 'audio', src: 'kb/1-57.mp3', track: 'KB 1.57', q: 'Conversation 1: what does the man order?', opts: ['steak and a cola', 'fish and water', 'steak and a beer'], a: 0 },
        { ref: 'KB 8a', t: 'audio', src: 'kb/1-58.mp3', track: 'KB 1.58', q: 'Conversation 2: what does the woman like to drink?', opts: ['orange juice', 'water', 'coffee'], a: 0 },
        { ref: 'KB 8a', t: 'audio', src: 'kb/1-59.mp3', track: 'KB 1.59', q: 'Conversation 3: why doesn\'t the man want chocolate?', opts: ['He is on a diet.', 'He doesn\'t like chocolate.', 'He is full.'], a: 0 },
        { ref: 'KB 8b', t: 'type', q: 'Interview question (du)', prompt: 'Ask: What do you like drinking?', a: ['Was trinkst du gern?'] },
        { ref: 'ÜB 7', t: 'match', q: 'What goes together?', pairs: [['Guten', 'Appetit!'], ['Danke, das schmeckt', 'sehr gut.'], ['Möchtest du', 'noch etwas?'], ['Nein, danke, ich', 'bin satt.']], speakLeft: false },
        { ref: 'ÜB 8a', t: 'cloze', q: 'Form of möchten', prompt: '○ Was ___ Sie trinken? ● Ich ___ einen Tee.', a: ['möchten, möchte', 'möchten möchte'], ph: 'zwei Formen, mit Komma …' },
        { ref: 'ÜB 8a', t: 'cloze', q: 'Form of möchten', prompt: '___ du noch Brot?', a: ['Möchtest'] },
        { ref: 'ÜB 8a', t: 'cloze', q: 'Form of möchten', prompt: 'Wir ___ bitte bezahlen.', a: ['möchten'] },
        { ref: 'ÜB 8a', t: 'cloze', q: 'Form of möchten', prompt: 'Und was ___ ihr?', a: ['möchtet'] },
        { ref: 'ÜB 8b', t: 'speak', q: 'Order at a restaurant', a: 'Ich möchte bitte ein Hähnchen und ein Wasser.' },
      ],
    },
    // ------------------------------------------------------------ L5 Mahlzeiten (KB 9, ÜB 9)
    {
      id: 'c4-l5', title: 'Frühstück, Mittagessen, Abendessen', sub: 'mögen, essen · verb in position 2', book: 'KB S. 49 · ÜB S. 51–52',
      words: ['c4w04', 'c4w14', 'c4w28', 'c4w29', 'c4w31', 'c4w35', 'c4w50', 'c4w51', 'c4w53', 'c4w64'],
      items: [
        T('mögen and word order', `mögen: ich <b>mag</b> · du <b>magst</b> · er/sie <b>mag</b> · wir mögen · ihr mögt · sie/Sie mögen<br>
          essen: du <b>isst</b> · er/sie <b>isst</b><br>
          <i>Ich esse gern Schokolade.</i> = <i>Ich mag Schokolade.</i><br><br>
          Verb in <b>position 2</b>: <i>Lina isst morgens Müsli.</i> → <i>Morgens isst Lina Müsli.</i>`),
        { ref: 'KB 9a', t: 'mc', q: 'Read and answer', prompt: 'Familie Okafor frühstückt am Wochenende zusammen: Brötchen, Eier und Obst. Von Montag bis Freitag trinkt Herr Okafor nur schnell einen Kaffee. Mittags isst er in der Kantine, oft Reis mit Gemüse. Abends kochen alle zusammen.\n\nWas isst Herr Okafor mittags?', opts: ['Reis mit Gemüse', 'Brötchen und Eier', 'nichts'], a: 0 },
        { ref: 'KB 9a', t: 'mc', q: 'Same text: what does he have on weekdays in the morning?', prompt: 'Von Montag bis Freitag trinkt Herr Okafor nur schnell einen Kaffee.', opts: ['only a coffee', 'muesli', 'bread rolls and eggs'], a: 0 },
        { ref: 'KB 9a', t: 'mc', q: 'Read and answer', prompt: 'Ich bin Studentin und schlafe gern lang. Ich frühstücke nicht. Mittags esse ich eine Pizza oder einen Salat. Abends koche ich oft Nudeln. Ich mag italienisches Essen!\n\nWas mag sie?', opts: ['italienisches Essen', 'Frühstück', 'Fisch'], a: 0 },
        { ref: 'KB 9b', t: 'order', q: 'Start with the time', prompt: 'Abends / kochen / sie / oft Nudeln', a: 'Abends kocht sie oft Nudeln.', words: ['Abends', 'kocht', 'sie', 'oft', 'Nudeln.'], extra: ['kochen'] },
        { ref: 'KB 9c', t: 'type', q: 'Write about yourself (example)', prompt: 'Write: For breakfast I eat muesli. In the evening I like eating soup.', a: ['Zum Frühstück esse ich Müsli. [Abends|Am Abend] esse ich gern Suppe.', 'Ich esse zum Frühstück Müsli. [Abends|Am Abend] esse ich gern Suppe.', 'Ich esse Müsli zum Frühstück. [Abends|Am Abend] esse ich gern Suppe.'] },
        { ref: 'ÜB 9a', t: 'cloze', q: 'Form of mögen', prompt: 'Lukas ___ Eis, aber keine Schokolade.', a: ['mag'] },
        { ref: 'ÜB 9a', t: 'cloze', q: 'Form of mögen', prompt: 'Welchen Saft ___ ihr?', a: ['mögt'] },
        { ref: 'ÜB 9a', t: 'cloze', q: 'Form of mögen', prompt: '___ du Käse?', a: ['Magst'] },
        { ref: 'ÜB 9a', t: 'cloze', q: 'Form of mögen', prompt: 'Meine Kinder ___ Pizza.', a: ['mögen'] },
        { ref: 'ÜB 9b', t: 'order', q: 'Start with the underlined words', prompt: 'zum Frühstück / ich / trinken / einen Tee', a: 'Zum Frühstück trinke ich einen Tee.', words: ['Zum', 'Frühstück', 'trinke', 'ich', 'einen', 'Tee.'] },
        { ref: 'ÜB 9b', t: 'order', q: 'Start with the underlined words', prompt: 'mittags / ich / essen / einen Salat', a: 'Mittags esse ich einen Salat.', words: ['Mittags', 'esse', 'ich', 'einen', 'Salat.'], extra: ['isst'] },
        { ref: 'ÜB 9c', t: 'cloze', q: 'Dice: er + 🍌 (essen)', prompt: 'Er ___ eine Banane.', a: ['isst'] },
        { ref: 'ÜB 9c', t: 'cloze', q: 'Dice: du + 🧀 (nehmen)', prompt: 'Du ___ den Käse.', a: ['nimmst'] },
        { ref: 'ÜB 9c', t: 'cloze', q: 'Dice: ihr + 🍰 (möchten)', prompt: 'Ihr ___ einen Kuchen.', a: ['möchtet'] },
        { ref: 'ÜB 9d', t: 'type', q: 'What do you (not) like? (example)', prompt: 'Write: I don\'t like fish.', a: ['Ich mag keinen Fisch.', 'Ich mag Fisch nicht.', 'Ich esse nicht gern Fisch.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Morgens esse ich Müsli und abends esse ich gern Suppe.' },
      ],
    },
    // ------------------------------------------------------------ L6 Wörter lernen (KB 10, ÜB 10)
    {
      id: 'c4-l6', title: 'Wörter lernen', sub: 'Mind maps, pairs, word groups', book: 'KB S. 50 · ÜB S. 53',
      words: ['c4w32', 'c4w33', 'c4w34', 'c4w37', 'c4w66'],
      items: [
        T('Learning words', `Learn words in <b>topics</b> (a mind map: Lebensmittel, Getränke, Geschäfte, Mahlzeiten), in <b>pairs</b> (Salz und Pfeffer) and by <b>association</b> (Kaffee → Kuchen → Sahne).`),
        { ref: 'KB 10a', t: 'mc', q: 'Mind map: which group does "die Metzgerei" belong to?', opts: ['Geschäfte', 'Getränke', 'Mahlzeiten'], a: 0 },
        { ref: 'KB 10a', t: 'mc', q: 'Mind map: which group does "das Abendessen" belong to?', opts: ['Lebensmittel', 'Mahlzeiten', 'Geschäfte'], a: 1 },
        { ref: 'KB 10b', t: 'cloze', q: 'Word pairs', prompt: 'das Salz und der ___', a: ['Pfeffer'] },
        { ref: 'KB 10b', t: 'cloze', q: 'Word pairs', prompt: 'das Öl und der ___', a: ['Essig'] },
        { ref: 'KB 10b', t: 'cloze', q: 'Word pairs', prompt: 'Brot und ___ (for breakfast, spread on it)', a: ['Butter', 'die Butter', 'Marmelade', 'die Marmelade'] },
        { ref: 'KB 10c', t: 'mc', q: 'Which word fits the group "der Morgen – das Frühstück – …"?', opts: ['der Kaffee', 'der Abend', 'rechts'], a: 0 },
        { ref: 'ÜB 10b', t: 'match', q: 'Which group?', pairs: [['Obst', 'die Birne'], ['Gemüse', 'die Gurke'], ['Milchprodukte', 'der Joghurt'], ['Backwaren', 'das Brötchen']] },
        { ref: 'ÜB 10c', t: 'mc', q: 'Which word does not fit?', prompt: 'Apfel – Banane – Kartoffel – Birne', opts: ['Kartoffel', 'Apfel', 'Birne'], a: 0 },
        { ref: 'ÜB 10c', t: 'mc', q: 'Which word does not fit?', prompt: 'Tee – Saft – Wasser – Käse', opts: ['Käse', 'Tee', 'Saft'], a: 0 },
        { ref: 'ÜB 10c', t: 'mc', q: 'Which word does not fit?', prompt: 'Schinken – Wurst – Fleisch – Kuchen', opts: ['Kuchen', 'Wurst', 'Fleisch'], a: 0 },
        { ref: 'ÜB 10d', t: 'type', q: 'Singular ↔ plural card', prompt: 'die Kartoffel', a: ['die Kartoffeln'] },
        { ref: 'ÜB 10d', t: 'type', q: 'Singular ↔ plural card', prompt: 'das Ei', a: ['die Eier'] },
      ],
    },
    // ------------------------------------------------------------ L7 Berufe rund ums Essen (KB 11, ÜB 11)
    {
      id: 'c4-l7', title: 'Berufe rund ums Essen', sub: 'Reading with W-questions', book: 'KB S. 51 · ÜB S. 54',
      words: [],
      items: [
        T('W-questions help', `Before you read, look at the questions: <b>Wer? Was? Wann? Wo? Wie?</b> Then look for just those pieces of information – you don't need every word.`),
        { ref: 'KB 11', t: 'mc', q: 'Read: Wo arbeitet Lea Hoffmann?', prompt: 'Lea Hoffmann ist Bäckerin. Sie arbeitet seit fünf Jahren in einer Bäckerei in Freiburg. Sie beginnt um drei Uhr morgens und backt Brot, Brötchen und Kuchen. Um zwölf Uhr hat sie frei. „Das ist toll – ich habe viel Zeit am Nachmittag", sagt sie. „Aber am Abend bin ich immer früh müde."', opts: ['in einer Bäckerei in Freiburg', 'in einem Restaurant', 'auf dem Markt'], a: 0 },
        { ref: 'KB 11', t: 'mc', q: 'Same text: Wann beginnt sie?', prompt: 'Sie beginnt um drei Uhr morgens und backt Brot, Brötchen und Kuchen.', opts: ['um 3 Uhr morgens', 'um 12 Uhr', 'am Abend'], a: 0 },
        { ref: 'KB 11', t: 'mc', q: 'Same text: Wie findet sie ihre Arbeitszeit?', prompt: '„Das ist toll – ich habe viel Zeit am Nachmittag. Aber am Abend bin ich immer früh müde."', opts: ['good, but she is tired early in the evening', 'bad – she has no free time', 'she doesn\'t say'], a: 0 },
        { ref: 'ÜB 11a', t: 'match', q: 'Which question fits which answer?', pairs: [['Was macht Herr Brandl beruflich?', 'Er ist Metzger.'], ['Wann arbeitet er?', 'Von Dienstag bis Samstag.'], ['Was mag er?', 'Den Kontakt mit den Kunden.'], ['Welches Problem gibt es?', 'Viele Leute kaufen im Supermarkt.']], speakLeft: false },
        { ref: 'ÜB 11b', t: 'type', q: 'Answer in short notes', prompt: 'Herr Brandl arbeitet in einer Metzgerei in Linz. Er verkauft Wurst und Fleisch.\n\nWas verkauft er?', a: ['Wurst und Fleisch', 'Fleisch und Wurst'] },
      ],
    },
    // ------------------------------------------------------------ L8 Das kann ich (ÜB R1–R3)
    {
      id: 'c4-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 55)', book: 'ÜB S. 55',
      items: [
        { ref: 'ÜB R1', t: 'type', q: 'At the bakery: you need 6 rolls', prompt: '○ Bitte? Was möchten Sie?\n● …', a: ['[Ich möchte |Ich hätte gern |Ich nehme |Ich brauche |][bitte |][sechs|6] Brötchen[, bitte|].', 'Guten Tag, [ich möchte |ich hätte gern |][sechs|6] Brötchen[, bitte|].'] },
        { ref: 'ÜB R1', t: 'type', q: 'At the bakery: ask the price of the apple cake', prompt: '● …', a: ['[Und was|Was|Wie viel] kostet der Apfelkuchen?', 'Wie teuer ist der Apfelkuchen?'] },
        { ref: 'ÜB R1', t: 'mc', q: '"Sonst noch etwas?" – you have everything. You say:', opts: ['Nein, danke. Das ist alles.', 'Ja, gern.', 'Danke, gleichfalls.'], a: 0 },
        { ref: 'ÜB R2', t: 'match', q: 'At the table: match', pairs: [['Guten Appetit!', 'Danke, gleichfalls!'], ['Schmeckt\'s?', 'Ja, sehr lecker!'], ['Möchtest du noch Suppe?', 'Nein, danke, ich bin satt.']], speakLeft: false },
        { ref: 'ÜB R3', t: 'type', q: 'Describe your eating habits (example)', prompt: 'Write: In the evening I eat bread with cheese.', a: ['[Abends|Am Abend] esse ich Brot mit Käse.', 'Ich esse [abends|am Abend] Brot mit Käse.'] },
        { ref: 'ÜB R3', t: 'speak', q: 'Say it', a: 'Zum Frühstück trinke ich Kaffee und esse ein Brötchen.' },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c4-test', kind: 'test', title: 'Kapiteltest 4', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Akkusativ', prompt: 'Ich kaufe ___ Apfel.', opts: ['ein', 'einen', 'eine'], a: 1 },
        { t: 'mc', q: 'Akkusativ', prompt: 'Wir brauchen ___ Butter.', opts: ['den', 'die', 'das'], a: 1 },
        { t: 'mc', q: 'Akkusativ', prompt: 'Ich habe ___ Käse.', opts: ['kein', 'keinen', 'keine'], a: 1 },
        { t: 'mc', q: 'Akkusativ', prompt: 'Er nimmt ___ Brot.', opts: ['das', 'den', 'die'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Du ___ gern Fisch.', opts: ['esst', 'isst', 'essen'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Was ___ du trinken?', opts: ['möchtest', 'möchte', 'möchtet'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Sie ___ keine Tomaten. (she)', opts: ['mag', 'magst', 'mögen'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: '___ ihr Kaffee oder Tee?', opts: ['Mögt', 'Mögen', 'Mag'], a: 0 },
        { t: 'mc', q: 'Plural?', prompt: 'das Ei', opts: ['die Eis', 'die Eier', 'die Eien'], a: 1 },
        { t: 'mc', q: 'Plural?', prompt: 'der Apfel', opts: ['die Apfel', 'die Äpfel', 'die Äpfeln'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Käse', opts: ['der', 'das', 'die'], a: 0 },
        { t: 'mc', q: 'Which article?', prompt: '___ Gemüse', opts: ['der', 'das', 'die'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Wurst', opts: ['der', 'das', 'die'], a: 2 },
        { t: 'mc', q: 'Where do you buy meat?', opts: ['in der Metzgerei', 'in der Bäckerei'], a: 0 },
        { t: 'mc', q: '"Guten Appetit!" – the answer is …', opts: ['Danke, gleichfalls!', 'Bitte schön!', 'Prost!'], a: 0 },
        { t: 'mc', q: 'Listen. Which price?', say: 'zwei Euro neunzehn', opts: ['2,19 €', '2,90 €', '9,12 €'], a: 0 },
        { t: 'mc', q: 'Which is right?', opts: ['500 Gramm Käse', '500 Gramms Käse'], a: 0 },
        { t: 'type', q: 'Say the price in words', prompt: '3,50 €', a: ['drei Euro fünfzig'] },
        { t: 'type', q: 'Answer with kein', prompt: 'Möchtest du Fisch? (No, I don\'t eat fish.)', a: ['[Nein, danke. |Nein. |]Ich esse keinen Fisch.'] },
        { t: 'cloze', q: 'Complete', prompt: 'Möchtest du noch Kuchen? – Nein, danke. Ich bin ___.', a: ['satt'] },
        { t: 'cloze', q: 'Complete', prompt: 'Was ___ die Äpfel? (cost)', a: ['kosten'] },
        { t: 'order', q: 'Start with the time', prompt: 'In the morning Lina eats muesli.', a: 'Morgens isst Lina Müsli.', words: ['Morgens', 'isst', 'Lina', 'Müsli.'] },
        { t: 'order', q: 'Build the sentence', prompt: 'We need a cucumber.', a: 'Wir brauchen eine Gurke.', words: ['Wir', 'brauchen', 'eine', 'Gurke.'], extra: ['einen'] },
        { t: 'dictation', q: 'Listen and write', say: 'Ich möchte ein Stück Kuchen.', a: ['Ich möchte ein Stück Kuchen.'] },
        { t: 'mc', q: 'Read and answer', prompt: 'Zum Frühstück esse ich ein Brötchen mit Marmelade. Mittags esse ich in der Kantine. Abends esse ich gern Salat.\n\nWas isst die Person abends?', opts: ['Salat', 'ein Brötchen', 'Marmelade'], a: 0 },
      ],
    },
  ],
};
