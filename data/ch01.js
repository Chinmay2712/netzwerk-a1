// Kapitel 1 — Guten Tag!
// All exercises are original practice material that follows the chapter's syllabus;
// page references point to the matching sections of the printed books.

const T = (title, html) => ({ t: 'info', title, html });

export const ch01 = {
  n: 1,
  title: 'Guten Tag!',
  goals: 'greet and say goodbye · introduce yourself and others · ask how someone is · numbers 0–20 · phone numbers and email addresses · spelling · countries and languages',
  // every Chapter 1 recording, for the "download for offline" button
  tracks: [...Array.from({ length: 13 }, (_, i) => `kb/1-${String(i + 1).padStart(2, '0')}.mp3`),
           ...Array.from({ length: 14 }, (_, i) => `ub/1-${String(i + 1).padStart(2, '0')}.mp3`)],

  words: [
    { id: 'c1w01', de: 'Hallo!', en: 'Hello! / Hi!' },
    { id: 'c1w02', de: 'Guten Morgen!', en: 'Good morning!' },
    { id: 'c1w03', de: 'Guten Tag!', en: 'Good day! / Hello! (formal)' },
    { id: 'c1w04', de: 'Guten Abend!', en: 'Good evening!' },
    { id: 'c1w05', de: 'Gute Nacht!', en: 'Good night!' },
    { id: 'c1w06', de: 'Tschüs!', en: 'Bye!' },
    { id: 'c1w07', de: 'Auf Wiedersehen!', en: 'Goodbye! (formal)' },
    { id: 'c1w08', de: 'Bis bald!', en: 'See you soon!' },
    { id: 'c1w09', de: 'Wie geht\'s?', en: 'How are you? (informal)' },
    { id: 'c1w10', de: 'Wie geht es Ihnen?', en: 'How are you? (formal)' },
    { id: 'c1w11', de: 'Danke, sehr gut.', en: 'Thanks, very good.' },
    { id: 'c1w12', de: 'Ganz gut.', en: 'Quite good. / Okay.' },
    { id: 'c1w13', de: 'Und dir? / Und Ihnen?', en: 'And you? (informal / formal)' },
    { id: 'c1w14', de: 'Entschuldigung!', en: 'Excuse me! / Sorry!' },
    { id: 'c1w15', de: 'der Name', pl: 'die Namen', en: 'name' },
    { id: 'c1w16', de: 'der Vorname', pl: 'die Vornamen', en: 'first name' },
    { id: 'c1w17', de: 'der Nachname', pl: 'die Nachnamen', en: 'surname' },
    { id: 'c1w18', de: 'heißen', en: 'to be called' },
    { id: 'c1w19', de: 'sein (er ist)', en: 'to be' },
    { id: 'c1w20', de: 'kommen', en: 'to come' },
    { id: 'c1w21', de: 'wohnen', en: 'to live (somewhere)' },
    { id: 'c1w22', de: 'sprechen (er spricht)', en: 'to speak' },
    { id: 'c1w23', de: 'lernen', en: 'to learn' },
    { id: 'c1w24', de: 'buchstabieren', en: 'to spell' },
    { id: 'c1w25', de: 'wer?', en: 'who?' },
    { id: 'c1w26', de: 'wie?', en: 'how? / what (name)?' },
    { id: 'c1w27', de: 'wo?', en: 'where?' },
    { id: 'c1w28', de: 'woher?', en: 'where from?' },
    { id: 'c1w29', de: 'die Stadt', pl: 'die Städte', en: 'city, town' },
    { id: 'c1w30', de: 'das Land', pl: 'die Länder', en: 'country' },
    { id: 'c1w31', de: 'die Sprache', pl: 'die Sprachen', en: 'language' },
    { id: 'c1w32', de: 'die Zahl', pl: 'die Zahlen', en: 'number' },
    { id: 'c1w33', de: 'die Telefonnummer', pl: 'die Telefonnummern', en: 'phone number' },
    { id: 'c1w34', de: 'die Handynummer', pl: 'die Handynummern', en: 'mobile number' },
    { id: 'c1w35', de: 'die E-Mail-Adresse', pl: 'die E-Mail-Adressen', en: 'email address' },
    { id: 'c1w36', de: 'Wie bitte?', en: 'Pardon? / Sorry, what?' },
    { id: 'c1w37', de: 'Noch einmal, bitte.', en: 'Once more, please.' },
    { id: 'c1w38', de: 'Bitte langsamer.', en: 'Slower, please.' },
    { id: 'c1w39', de: 'Das verstehe ich nicht.', en: 'I don\'t understand that.' },
    { id: 'c1w40', de: 'Deutschland', en: 'Germany' },
    { id: 'c1w41', de: 'Österreich', en: 'Austria' },
    { id: 'c1w42', de: 'die Schweiz', en: 'Switzerland' },
    { id: 'c1w43', de: 'die Türkei', en: 'Turkey' },
    { id: 'c1w44', de: 'die USA (Pl.)', en: 'the USA' },
    { id: 'c1w45', de: 'Indien', en: 'India' },
    { id: 'c1w46', de: 'Deutsch', en: 'German (language)' },
    { id: 'c1w47', de: 'Englisch', en: 'English' },
    { id: 'c1w48', de: 'Französisch', en: 'French' },
    { id: 'c1w49', de: 'Spanisch', en: 'Spanish' },
    { id: 'c1w50', de: 'Hindi', en: 'Hindi' },
    { id: 'c1w51', de: 'das Handtuch', pl: 'die Handtücher', en: 'towel' },
    { id: 'c1w52', de: 'die Flasche', pl: 'die Flaschen', en: 'bottle' },
    { id: 'c1w53', de: 'der Koffer', pl: 'die Koffer', en: 'suitcase' },
    { id: 'c1w54', de: 'die Nudeln (Pl.)', en: 'pasta, noodles' },
    { id: 'c1w55', de: 'die Autobahn', pl: 'die Autobahnen', en: 'motorway' },
    { id: 'c1w56', de: 'der Kindergarten', pl: 'die Kindergärten', en: 'nursery school' },
    { id: 'c1w57', de: 'das Butterbrot', pl: 'die Butterbrote', en: 'slice of bread and butter' },
    { id: 'c1w58', de: 'das Würstchen', pl: 'die Würstchen', en: 'small sausage' },
  ],

  grammar: [
    { title: 'Verbs and personal pronouns: sein, heißen, kommen, wohnen', html: `
      <table><tr><th></th><th>sein</th><th>heißen</th><th>kommen</th><th>wohnen</th></tr>
      <tr><td>ich</td><td><span class="hl">bin</span></td><td>heiß<span class="hl">e</span></td><td>komm<span class="hl">e</span></td><td>wohn<span class="hl">e</span></td></tr>
      <tr><td>du</td><td><span class="hl">bist</span></td><td>heiß<span class="hl">t</span></td><td>komm<span class="hl">st</span></td><td>wohn<span class="hl">st</span></td></tr>
      <tr><td>er / sie</td><td><span class="hl">ist</span></td><td>heiß<span class="hl">t</span></td><td>komm<span class="hl">t</span></td><td>wohn<span class="hl">t</span></td></tr>
      <tr><td>Sie (formal)</td><td><span class="hl">sind</span></td><td>heiß<span class="hl">en</span></td><td>komm<span class="hl">en</span></td><td>wohn<span class="hl">en</span></td></tr></table>
      Regular verbs: take the stem (wohn-) and add <b>-e, -st, -t, -en</b>. <b>sein</b> is irregular, so learn it by heart.<br>
      heißen: the stem already ends in ß, so <i>du heißt</i> (not "heißst").<br>
      sprechen changes its vowel: ich spreche, du spr<b>i</b>chst, er spr<b>i</b>cht, Sie sprechen.` },
    { title: 'Word order: the verb is always in position 2', html: `
      <b>W-question</b>: W-word + verb + subject<br>
      <i><span class="hl">Wie</span> heißt du? · <span class="hl">Woher</span> kommen Sie? · <span class="hl">Wo</span> wohnst du?</i><br><br>
      <b>Statement</b>: subject + verb + rest<br>
      <i>Ich <span class="hl">heiße</span> Ravi. · Ich <span class="hl">komme</span> aus Indien.</i><br><br>
      W-words: wer (who), wie (how / what), wo (where), woher (where from), welche (which).` },
    { title: 'du or Sie?', html: `
      <b>du</b> (informal): friends, family, children, classmates. Use the first name: <i>Wie heißt du? – Ich bin Lena.</i><br>
      <b>Sie</b> (formal, always capital S): strangers, officials, colleagues in formal settings. Use Herr/Frau + surname: <i>Wie heißen Sie? – Mein Name ist Becker.</i><br>
      Formal "and you?" = <i>Und Ihnen?</i> Informal = <i>Und dir?</i>` },
    { title: 'Countries: aus + country (sometimes with an article)', html: `
      Most countries have no article: <i>Ich komme aus Deutschland / aus Indien / aus Spanien.</i><br>
      Some use one, which changes after <b>aus</b>:<br>
      <i>die Schweiz → aus <b>der</b> Schweiz · die Türkei → aus <b>der</b> Türkei</i><br>
      <i>der Irak → aus <b>dem</b> Irak · der Iran → aus <b>dem</b> Iran</i><br>
      <i>die USA (plural) → aus <b>den</b> USA</i><br>
      For a city: <i>Ich wohne <b>in</b> Pune.</i>` },
    { title: 'Personal pronouns in texts: er / sie', html: `
      Don't repeat the name, use a pronoun:<br>
      <i>Das ist <b>Frau Roth</b>. <b>Sie</b> kommt aus Österreich. <b>Sie</b> wohnt in Graz.</i><br>
      <i>Das ist <b>Tarek</b>. <b>Er</b> kommt aus Ägypten. <b>Er</b> wohnt in Bonn.</i>` },
  ],

  lessons: [
    // ---------------------------------------------------------------- L1
    {
      id: 'c1-l1', title: 'Deutsch international', sub: 'German words you may already know', book: 'KB S. 8–9 · ÜB S. 6',
      words: ['c1w51', 'c1w52', 'c1w53', 'c1w54', 'c1w55', 'c1w56', 'c1w57', 'c1w58'],
      items: [
        T('German words travel', `Many languages have borrowed German words: <i>Kindergarten</i> in English, <i>handuk</i> (towel) in Indonesian, <i>otoban</i> (motorway) in Turkish.<br><br>
          Every German noun has an article: <b>der</b> (masculine), <b>die</b> (feminine), <b>das</b> (neuter). Nouns are always written with a <b>capital letter</b>.<br>
          Learn every noun together with its article: <i>der Koffer, die Flasche, das Handtuch</i>.`),
        { t: 'match', q: 'Match the German words', pairs: [['der Koffer', 'suitcase'], ['die Flasche', 'bottle'], ['das Handtuch', 'towel'], ['die Nudeln', 'pasta'], ['die Autobahn', 'motorway']] },
        { t: 'mc', q: 'Which article?', prompt: '___ Koffer', opts: ['der', 'die', 'das'], a: 0 },
        { t: 'mc', q: 'Which article?', prompt: '___ Flasche', opts: ['der', 'die', 'das'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Handtuch', opts: ['der', 'die', 'das'], a: 2 },
        { t: 'mc', q: 'What is "der Kindergarten"?', opts: ['a nursery school', 'a children\'s garden centre', 'a playground'], a: 0, say: 'der Kindergarten' },
        { t: 'type', q: 'Write it in German (with article)', prompt: 'the bread and butter', a: ['das Butterbrot'], tip: 'Butter + Brot: German glues nouns together. The last part decides the article: das Brot → das Butterbrot.' },
        { t: 'mc', q: 'Which word is spelled correctly?', opts: ['das würstchen', 'das Würstchen', 'Das Wurstchen'], a: 1, tip: 'Nouns always start with a capital letter in German.' },
        { t: 'dictation', q: 'Listen and write the word with its article', say: 'die Autobahn', a: ['die Autobahn'] },
        { t: 'type', q: 'Write it in German (with article)', prompt: 'the suitcase', a: ['der Koffer'] },
        { t: 'match', q: 'Article + noun', pairs: [['der', 'Kindergarten'], ['die', 'Flasche'], ['das', 'Würstchen']] },
        { t: 'dictation', q: 'Listen and write', say: 'das Handtuch', a: ['das Handtuch'] },
      ],
    },
    // ---------------------------------------------------------------- L2
    {
      id: 'c1-l2', title: 'Hallo! Tschüs!', sub: 'Informal greetings, introducing yourself', book: 'KB S. 10 · ÜB S. 6–7',
      words: ['c1w01', 'c1w06', 'c1w08', 'c1w09', 'c1w11', 'c1w12', 'c1w13', 'c1w14'],
      items: [
        T('Saying hi to friends', `<b>Hallo!</b> = Hi! · <b>Tschüs!</b> / <b>Ciao!</b> = Bye! · <b>Bis bald!</b> = See you soon!<br><br>
          <b>Wie geht's?</b> or <b>Wie geht's dir?</b> = How are you?<br>
          Answers: <i>Sehr gut! 😀😀 · Gut, danke. 😀 · Ganz gut. 🙂</i>, then ask back: <b>Und dir?</b><br><br>
          Introducing yourself: <b>Ich bin …</b> / <b>Ich heiße …</b><br>
          Asking: <b>Wer bist du?</b> / <b>Wie heißt du?</b>`),
        { t: 'mc', q: 'Your friend says "Hallo! Wie geht\'s?" What do you answer?', opts: ['Danke, gut. Und dir?', 'Tschüs!', 'Ich heiße gut.'], a: 0 },
        { t: 'mc', q: 'What does "Bis bald!" mean?', opts: ['See you soon!', 'Very good!', 'Good night!'], a: 0, say: 'Bis bald!' },
        { t: 'order', q: 'Build the question', prompt: '"What\'s your name?" (informal)', a: 'Wie heißt du?', words: ['Wie', 'heißt', 'du?'], extra: ['bist'] },
        { t: 'order', q: 'Build the sentence', prompt: '"Hi, I\'m Mira. And who are you?"', a: 'Hallo, ich bin Mira. Und wer bist du?', words: ['Hallo,', 'ich', 'bin', 'Mira.', 'Und', 'wer', 'bist', 'du?'] },
        { t: 'cloze', q: 'Complete the dialogue', prompt: '○ Hallo Tom! Wie geht\'s?\n● Gut, danke. Und ___?', a: ['dir'], tip: 'Und dir? is informal. The formal version is Und Ihnen?' },
        { t: 'cloze', q: 'Complete', prompt: '○ Wie heißt du?\n● Ich ___ Jonas.', a: ['heiße', 'bin'] },
        { t: 'match', q: 'Match the answer to the smiley', pairs: [['Sehr gut!', '😀😀'], ['Gut, danke.', '😀'], ['Ganz gut.', '🙂']] },
        { t: 'dictation', q: 'Listen and write', say: 'Hallo! Wie geht\'s dir?', a: ['Hallo! Wie [geht\'s|geht es] dir?'] },
        { t: 'type', q: 'Translate into German', prompt: 'Bye! See you soon!', a: ['[Tschüs|Ciao]! Bis bald!'] },
        { t: 'mc', q: 'Which one is NOT a goodbye?', opts: ['Ciao!', 'Tschüs!', 'Hallo!'], a: 2 },
        { t: 'speak', a: 'Hallo! Ich heiße Mira. Wie heißt du?', q: 'Say it out loud' },
        { t: 'order', q: 'Put the dialogue line in order', prompt: '"Sorry, what\'s your name?"', a: 'Entschuldigung, wie heißt du?', words: ['Entschuldigung,', 'wie', 'heißt', 'du?'] },
      ],
    },
    // ---------------------------------------------------------------- L3
    {
      id: 'c1-l3', title: 'Guten Tag! Auf Wiedersehen!', sub: 'Formal greetings, du or Sie', book: 'KB S. 11 · ÜB S. 7–8',
      words: ['c1w02', 'c1w03', 'c1w04', 'c1w05', 'c1w07', 'c1w10', 'c1w15', 'c1w16', 'c1w17'],
      items: [
        T('Formal German: Sie', `With strangers, at work and at official places, use <b>Sie</b> (always capital S) and <b>Herr / Frau + surname</b>.<br><br>
          <table><tr><th>informal (du)</th><th>formal (Sie)</th></tr>
          <tr><td>Wie heißt du?</td><td>Wie heißen Sie? / Wie ist Ihr Name?</td></tr>
          <tr><td>Wer bist du?</td><td>Wer sind Sie?</td></tr>
          <tr><td>Wie geht's dir?</td><td>Wie geht es Ihnen?</td></tr>
          <tr><td>Und dir?</td><td>Und Ihnen?</td></tr>
          <tr><td>Tschüs!</td><td>Auf Wiedersehen!</td></tr></table>
          Time of day: <i>Guten Morgen!</i> (morning) · <i>Guten Tag!</i> (daytime) · <i>Guten Abend!</i> (evening) · <i>Gute Nacht!</i> (going to bed)`),
        { t: 'mc', q: 'It\'s 8 a.m. You meet your boss. You say:', opts: ['Guten Morgen, Frau Lindner!', 'Gute Nacht, Frau Lindner!', 'Hallo Anna!'], a: 0 },
        { t: 'mc', q: 'It\'s 11 p.m. and you\'re going to bed. You say:', opts: ['Guten Abend!', 'Gute Nacht!', 'Guten Tag!'], a: 1, tip: 'Guten Abend is a greeting when you meet someone in the evening. Gute Nacht is for going to bed or leaving late at night.' },
        { t: 'mc', q: 'du or Sie? You ask a stranger at the station for their name.', opts: ['Wie heißt du?', 'Wie heißen Sie?'], a: 1 },
        { t: 'mc', q: 'du or Sie? You talk to a 7-year-old child.', opts: ['Wie heißt du?', 'Wie heißen Sie?'], a: 0 },
        { t: 'cloze', q: 'Complete (formal)', prompt: '○ Guten Tag! Wie geht es ___?\n● Danke, gut.', a: ['Ihnen'] },
        { t: 'cloze', q: 'Complete (formal)', prompt: '○ Guten Tag. Mein Name ist Kaya. Wie ___ Sie?', a: ['heißen'] },
        { t: 'cloze', q: 'Complete (formal)', prompt: '○ Entschuldigung, wer ___ Sie?', a: ['sind'] },
        { t: 'order', q: 'Build the formal sentence', prompt: '"Good day, Mr Weiß! How are you?"', a: 'Guten Tag, Herr Weiß! Wie geht es Ihnen?', words: ['Guten', 'Tag,', 'Herr', 'Weiß!', 'Wie', 'geht', 'es', 'Ihnen?'], extra: ['dir?'] },
        { t: 'order', q: 'Introduce a colleague', prompt: '"This is Ms Albers."', a: 'Das ist Frau Albers.', words: ['Das', 'ist', 'Frau', 'Albers.'], extra: ['Herr'] },
        { t: 'type', q: 'Translate (formal)', prompt: 'My name is Ravi Sharma.', a: ['Mein Name ist Ravi Sharma.', 'Ich heiße Ravi Sharma.'] },
        { t: 'type', q: 'Translate (formal)', prompt: 'Goodbye, Ms Novak!', a: ['Auf Wiedersehen, Frau Novak!'] },
        { t: 'dictation', q: 'Listen and write', say: 'Guten Abend, Herr Brandt!', a: ['Guten Abend, Herr Brandt!'] },
        { t: 'match', q: 'informal ↔ formal', pairs: [['Wie heißt du?', 'Wie heißen Sie?'], ['Und dir?', 'Und Ihnen?'], ['Tschüs!', 'Auf Wiedersehen!'], ['Wer bist du?', 'Wer sind Sie?']], speakLeft: false },
        { t: 'speak', q: 'Say it out loud', a: 'Guten Tag! Mein Name ist Ravi. Wie heißen Sie?' },
      ],
    },
    // ---------------------------------------------------------------- L4
    {
      id: 'c1-l4', title: 'Woher kommen Sie?', sub: 'kommen, wohnen, sein · W-questions', book: 'KB S. 12 · ÜB S. 9–10',
      words: ['c1w18', 'c1w19', 'c1w20', 'c1w21', 'c1w25', 'c1w26', 'c1w27', 'c1w28', 'c1w29'],
      items: [
        T('Verb endings', `<table><tr><th></th><th>kommen</th><th>wohnen</th><th>sein</th></tr>
          <tr><td>ich</td><td>komm<b>e</b></td><td>wohn<b>e</b></td><td><b>bin</b></td></tr>
          <tr><td>du</td><td>komm<b>st</b></td><td>wohn<b>st</b></td><td><b>bist</b></td></tr>
          <tr><td>er / sie</td><td>komm<b>t</b></td><td>wohn<b>t</b></td><td><b>ist</b></td></tr>
          <tr><td>Sie</td><td>komm<b>en</b></td><td>wohn<b>en</b></td><td><b>sind</b></td></tr></table>
          <b>Woher</b> kommst du? – (Ich komme) <b>aus</b> Indien.<br>
          <b>Wo</b> wohnst du? – (Ich wohne) <b>in</b> Mumbai.<br>
          The verb is always in <b>position 2</b>.`),
        { t: 'mc', q: 'Choose the right form', prompt: 'Ich ___ aus Indien.', opts: ['komme', 'kommst', 'kommt'], a: 0 },
        { t: 'mc', q: 'Choose the right form', prompt: 'Wo ___ du?', opts: ['wohne', 'wohnst', 'wohnen'], a: 1 },
        { t: 'mc', q: 'Choose the right form', prompt: 'Frau Haas ___ in Leipzig.', opts: ['wohnst', 'wohnen', 'wohnt'], a: 2 },
        { t: 'mc', q: 'Choose the right form', prompt: 'Woher ___ Sie, Herr Costa?', opts: ['kommen', 'kommt', 'kommst'], a: 0 },
        { t: 'cloze', q: 'Complete with sein', prompt: 'Das ___ Jan. Er kommt aus Polen.', a: ['ist'] },
        { t: 'cloze', q: 'Complete with sein', prompt: 'Wer ___ du?', a: ['bist'] },
        { t: 'cloze', q: 'Complete with sein', prompt: 'Ich ___ Leonie.', a: ['bin'] },
        { t: 'mc', q: 'Which question fits the answer?', prompt: '● Aus Italien.', opts: ['Wo wohnst du?', 'Woher kommst du?', 'Wie heißt du?'], a: 1 },
        { t: 'mc', q: 'Which question fits the answer?', prompt: '● In Hamburg.', opts: ['Wo wohnen Sie?', 'Woher kommen Sie?', 'Wer sind Sie?'], a: 0 },
        { t: 'cloze', q: 'Complete with a W-word', prompt: '○ ___ kommst du?\n● Aus Brasilien.', a: ['Woher'] },
        { t: 'cloze', q: 'Complete with a W-word', prompt: '○ ___ wohnen Sie?\n● In Wien.', a: ['Wo'] },
        { t: 'order', q: 'Build the question', prompt: '"Where do you live?" (informal)', a: 'Wo wohnst du?', words: ['Wo', 'wohnst', 'du?'], extra: ['wohnt', 'Woher'] },
        { t: 'order', q: 'Build the sentence', prompt: '"He comes from Frankfurt and lives in Zurich."', a: 'Er kommt aus Frankfurt und wohnt in Zürich.', words: ['Er', 'kommt', 'aus', 'Frankfurt', 'und', 'wohnt', 'in', 'Zürich.'] },
        { t: 'type', q: 'Answer about yourself in a full sentence', prompt: 'Woher kommen Sie?', a: ['Ich komme aus Indien.'], re: '^(ich komme )?aus (der |dem |den )?[a-zäöüß]{2,}', tip: 'Any country works: Ich komme aus … Some need an article: aus der Schweiz, aus den USA.', ph: 'Ich komme …' },
        { t: 'type', q: 'Translate', prompt: 'Where do you come from, Ms Kurz? (formal)', a: ['Woher kommen Sie, Frau Kurz?'] },
        { t: 'dictation', q: 'Listen and write', say: 'Wo wohnen Sie?', a: ['Wo wohnen Sie?'] },
        { t: 'speak', q: 'Say it out loud', a: 'Ich komme aus Indien und wohne in Pune.' },
      ],
    },
    // ---------------------------------------------------------------- L5
    {
      id: 'c1-l5', title: 'Zahlen 0–20', sub: 'Numbers and phone numbers', book: 'KB S. 13 · ÜB S. 11–12',
      words: ['c1w32', 'c1w33', 'c1w34'],
      items: [
        T('Zahlen', `0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn<br>
          11 elf · 12 zwölf · 13 dreizehn · 14 vierzehn · 15 fünfzehn · 16 <b>sech</b>zehn · 17 <b>sieb</b>zehn · 18 achtzehn · 19 neunzehn · 20 zwanzig<br><br>
          From 13 to 19 you say the small number first: <i>vier + zehn = vierzehn</i>.<br>
          Watch out: 16 = sech<b>zehn</b> (no s), 17 = sieb<b>zehn</b> (no en).<br>
          On the phone people often say <b>zwo</b> instead of zwei so it isn't confused with drei.`),
        { t: 'match', q: 'Match the numbers', pairs: [['drei', '3'], ['acht', '8'], ['elf', '11'], ['zwölf', '12'], ['zwanzig', '20']] },
        { t: 'mc', q: 'Listen. Which number?', say: 'siebzehn', opts: ['7', '17', '70'], a: 1 },
        { t: 'mc', q: 'Listen. Which number?', say: 'dreizehn', opts: ['3', '13', '30'], a: 1 },
        { t: 'mc', q: 'Listen. Which number?', say: 'neun', opts: ['9', '19', '6'], a: 0 },
        { t: 'type', q: 'Write the number as a word', prompt: '16', a: ['sechzehn'], tip: 'sechs + zehn → sechzehn (drop the s).' },
        { t: 'type', q: 'Write the number as a word', prompt: '7', a: ['sieben'] },
        { t: 'type', q: 'Write the number as a word', prompt: '15', a: ['fünfzehn'] },
        { t: 'type', q: 'Write the number as a word', prompt: '0', a: ['null'] },
        { t: 'mc', q: 'Which is correct?', prompt: '17', opts: ['siebenzehn', 'siebzehn', 'zehnsieben'], a: 1 },
        { t: 'dictation', q: 'Listen and write the digits (e.g. 4 7 1)', say: 'vier, null, acht, zwei, fünf', a: ['4 0 8 2 5', '40825', '4-0-8-2-5', '4, 0, 8, 2, 5'], ph: 'Ziffern …' },
        { t: 'mc', q: 'Listen. Which phone number?', say: 'null, eins, sieben, eins. Drei, sechs, null, neun, zwei', opts: ['0171 – 36092', '0171 – 36029', '0117 – 36092'], a: 0 },
        { t: 'order', q: 'Build the question', prompt: '"What\'s your phone number?" (informal)', a: 'Wie ist deine Telefonnummer?', words: ['Wie', 'ist', 'deine', 'Telefonnummer?'], extra: ['Ihre'] },
        { t: 'order', q: 'Build the question (formal)', prompt: '"What\'s your mobile number?"', a: 'Wie ist Ihre Handynummer?', words: ['Wie', 'ist', 'Ihre', 'Handynummer?'], extra: ['deine'] },
        { t: 'mc', q: 'Math in German', prompt: 'acht + vier = ?', opts: ['elf', 'zwölf', 'zwanzig'], a: 1 },
        { t: 'mc', q: 'Math in German', prompt: 'zwanzig − sechs = ?', opts: ['vierzehn', 'sechzehn', 'vier'], a: 0 },
        { t: 'speak', q: 'Say your number out loud (example)', a: 'Meine Nummer ist null, eins, sieben, drei, fünf.' },
      ],
    },
    // ---------------------------------------------------------------- L6
    {
      id: 'c1-l6', title: 'Das Alphabet & E-Mail', sub: 'Spelling, email addresses, "Wie bitte?"', book: 'KB S. 13 · ÜB S. 12–13',
      words: ['c1w24', 'c1w35', 'c1w36', 'c1w37', 'c1w38', 'c1w39'],
      items: [
        T('The German alphabet', `A a · B be · C tse · D de · E e · F ef · G ge · H ha · I i · J jot · K ka · L el · M em · N en · O o · P pe · Q ku · R er · S es · T te · U u · V fau · W we · X iks · Y üpsilon · Z tset<br>
          Ä ä · Ö ö · Ü ü · ß estset<br><br>
          Tricky for English speakers: <b>E</b> sounds like "ay", <b>I</b> like "ee", <b>J</b> = "yot", <b>V</b> = "fow", <b>W</b> = "vay", <b>Z</b> = "tset".<br><br>
          Email: <b>@</b> = ät · <b>.</b> = Punkt · <b>-</b> = minus · <b>_</b> = Unterstrich`, ),
        { t: 'mc', q: 'Listen. Which letter?', say: 'W', opts: ['V', 'W', 'B'], a: 1, tip: 'W is said "we" (like English "vay"). V is said "fau".' },
        { t: 'mc', q: 'Listen. Which letter?', say: 'J', opts: ['G', 'J', 'Y'], a: 1 },
        { t: 'mc', q: 'Listen. Which letter?', say: 'E', opts: ['A', 'I', 'E'], a: 2 },
        { t: 'mc', q: 'Listen. Which letter?', say: 'Z', opts: ['C', 'Z', 'S'], a: 1 },
        { t: 'dictation', q: 'Listen to the spelling and write the name', say: 'K, A, R, I, M', a: ['Karim'], ph: 'Name …' },
        { t: 'dictation', q: 'Listen to the spelling and write the name', say: 'W, E, B, E, R', a: ['Weber'], ph: 'Name …' },
        { t: 'mc', q: 'How do you say "@" in German?', opts: ['ät', 'Punkt', 'Unterstrich'], a: 0 },
        { t: 'mc', q: 'How do you say "_" in German?', opts: ['minus', 'Unterstrich', 'Punkt'], a: 1 },
        { t: 'type', q: 'Write the email address', prompt: 'mia Punkt roth ät web Punkt de', a: ['mia.roth@web.de'], ph: 'E-Mail …' },
        { t: 'type', q: 'Write the email address', prompt: 'ben Unterstrich lo ät gmx minus mail Punkt com', a: ['ben_lo@gmx-mail.com'], ph: 'E-Mail …' },
        { t: 'mc', q: 'You didn\'t understand. You say:', opts: ['Wie bitte?', 'Bis bald!', 'Danke, gut.'], a: 0 },
        { t: 'match', q: 'Useful phrases', pairs: [['Wie bitte?', 'Pardon?'], ['Noch einmal, bitte.', 'Once more, please.'], ['Bitte langsamer.', 'Slower, please.'], ['Kannst du das buchstabieren?', 'Can you spell that?']] },
        { t: 'order', q: 'Build the question', prompt: '"Can you spell that?" (informal)', a: 'Kannst du das buchstabieren?', words: ['Kannst', 'du', 'das', 'buchstabieren?'] },
        { t: 'speak', q: 'Spell your name like this (example)', a: 'R, A, V, I' },
      ],
    },
    // ---------------------------------------------------------------- L7
    {
      id: 'c1-l7', title: 'Länder und Sprachen', sub: 'Countries, languages, sprechen, er/sie', book: 'KB S. 14–15 · ÜB S. 13–14',
      words: ['c1w22', 'c1w23', 'c1w30', 'c1w31', 'c1w40', 'c1w41', 'c1w42', 'c1w43', 'c1w44', 'c1w45', 'c1w46', 'c1w47', 'c1w48', 'c1w49', 'c1w50'],
      items: [
        T('Countries and languages', `<table><tr><th>Land</th><th>Sprache</th></tr>
          <tr><td>Deutschland</td><td>Deutsch</td></tr><tr><td>Österreich</td><td>Deutsch</td></tr>
          <tr><td>die Schweiz</td><td>Deutsch, Französisch, Italienisch, Rätoromanisch</td></tr>
          <tr><td>Frankreich</td><td>Französisch</td></tr><tr><td>Spanien</td><td>Spanisch</td></tr>
          <tr><td>Indien</td><td>Hindi, Englisch, Marathi …</td></tr><tr><td>Japan</td><td>Japanisch</td></tr>
          <tr><td>die Türkei</td><td>Türkisch</td></tr><tr><td>die USA</td><td>Englisch</td></tr></table>
          <b>sprechen</b> changes e → i: ich spreche, du spr<b>i</b>chst, er/sie spr<b>i</b>cht, Sie sprechen.<br>
          Article countries: aus <b>der</b> Schweiz, aus <b>der</b> Türkei, aus <b>den</b> USA.`),
        { t: 'match', q: 'Country ↔ language', pairs: [['Frankreich', 'Französisch'], ['Polen', 'Polnisch'], ['Japan', 'Japanisch'], ['Italien', 'Italienisch'], ['Russland', 'Russisch']] },
        { t: 'mc', q: 'Choose the right form', prompt: 'Sie ___ Englisch und Deutsch. (she)', opts: ['spreche', 'sprichst', 'spricht'], a: 2 },
        { t: 'mc', q: 'Choose the right form', prompt: 'Welche Sprachen ___ du?', opts: ['sprichst', 'sprechst', 'spricht'], a: 0 },
        { t: 'mc', q: 'Complete', prompt: 'Ich komme aus ___ Schweiz.', opts: ['die', 'der', 'den'], a: 1 },
        { t: 'mc', q: 'Complete', prompt: 'Mark kommt aus ___ USA.', opts: ['der', 'dem', 'den'], a: 2 },
        { t: 'mc', q: 'Complete', prompt: 'Priya kommt aus ___ .', opts: ['Indien', 'der Indien', 'den Indien'], a: 0 },
        { t: 'cloze', q: 'Write the language', prompt: 'In Spanien spricht man ___.', a: ['Spanisch'] },
        { t: 'cloze', q: 'Write the language', prompt: 'In Portugal spricht man ___.', a: ['Portugiesisch'] },
        { t: 'cloze', q: 'Write the country', prompt: 'In ___ spricht man Griechisch.', a: ['Griechenland'] },
        T('er / sie in a text', `Instead of repeating the name, use <b>er</b> (he) or <b>sie</b> (she):<br>
          <i>Das ist <b>Elif</b>. <b>Sie</b> kommt aus der Türkei. <b>Sie</b> wohnt in Köln.</i><br>
          Verbs with er/sie end in <b>-t</b>: er komm<b>t</b>, sie wohn<b>t</b>, er lern<b>t</b>, sie spri<b>cht</b>, er <b>ist</b>.`),
        { t: 'mc', q: 'Read and answer', prompt: 'Das ist Tomás. Er kommt aus Mexiko und wohnt in Berlin. Er spricht Spanisch und Englisch. Er lernt Deutsch.\n\nWo wohnt Tomás?', opts: ['in Mexiko', 'in Berlin', 'in Spanien'], a: 1 },
        { t: 'mc', q: 'Read and answer', prompt: 'Das ist Tomás. Er kommt aus Mexiko und wohnt in Berlin. Er spricht Spanisch und Englisch. Er lernt Deutsch.\n\nWelche Sprache lernt er?', opts: ['Spanisch', 'Englisch', 'Deutsch'], a: 2 },
        { t: 'cloze', q: 'Complete with er or sie', prompt: 'Das ist Frau Ito. ___ kommt aus Japan.', a: ['Sie'] },
        { t: 'cloze', q: 'Complete with the verb', prompt: 'Lukas ___ (lernen) Französisch.', a: ['lernt'] },
        { t: 'order', q: 'Build the question', prompt: '"Which languages do you speak?" (formal)', a: 'Welche Sprachen sprechen Sie?', words: ['Welche', 'Sprachen', 'sprechen', 'Sie?'], extra: ['spricht'] },
        { t: 'type', q: 'Write about yourself', prompt: 'Welche Sprachen sprechen Sie? (Answer: I speak Hindi, English and a little German.)', a: ['Ich spreche Hindi, Englisch und [ein bisschen|ein wenig|etwas] Deutsch.'] },
        { t: 'dictation', q: 'Listen and write', say: 'Sie kommt aus Österreich und spricht Deutsch.', a: ['Sie kommt aus Österreich und spricht Deutsch.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Ich spreche Englisch und Hindi. Ich lerne Deutsch.' },
      ],
    },
    // ---------------------------------------------------------------- L8 (book audio)
    {
      id: 'c1-l8', kind: 'listen', title: 'Hören mit dem Buch', sub: 'Original book recordings (login needed)', book: 'KB 1.01–1.12 · ÜB 1.02–1.14',
      items: [
        T('Listening with the book audio', `These questions use the real recordings from your Kursbuch (KB) and Übungsbuch (ÜB). The track number is shown above each question, so you can find the page in the book.<br><br>
          Play a track as often as you like. In the real A1 exam you hear most texts <b>twice</b>.`),
        { t: 'audio', src: 'kb/1-01.mp3', track: 'KB 1.01', q: 'Which two answers to "Wie geht\'s?" do you hear?', opts: ['„Sehr gut" and „ganz gut"', '„Gut" and „nicht so gut"', '„Super" and „auch gut"'], a: 0 },
        { t: 'audio', src: 'kb/1-02.mp3', track: 'KB 1.02', type: 'type', q: 'What is the man\'s name?', a: ['Niklas'], ph: 'Name …' },
        { t: 'audio', src: 'kb/1-03.mp3', track: 'KB 1.03', q: 'Which words do you hear?', opts: ['Tschüs, bis bald, ciao', 'Auf Wiedersehen, gute Nacht', 'Hallo, guten Tag'], a: 0 },
        { t: 'audio', src: 'kb/1-04.mp3', track: 'KB 1.04', q: 'What time of day is it?', opts: ['morning', 'afternoon', 'late evening'], a: 0 },
        { t: 'audio', src: 'kb/1-04.mp3', track: 'KB 1.04', type: 'type', q: 'What is the woman\'s surname?', a: ['Weber'], ph: 'Nachname …' },
        { t: 'audio', src: 'kb/1-05.mp3', track: 'KB 1.05', q: 'Do the people say du or Sie?', opts: ['Sie (formal)', 'du (informal)'], a: 0 },
        { t: 'audio', src: 'kb/1-07.mp3', track: 'KB 1.07', type: 'type', q: 'In which city does Frau Lang live?', a: ['Frankfurt', 'in Frankfurt'], ph: 'Stadt …' },
        { t: 'audio', src: 'kb/1-07.mp3', track: 'KB 1.07', q: 'How many languages does she speak?', opts: ['two', 'three', 'four'], a: 1 },
        { t: 'audio', src: 'kb/1-09.mp3', track: 'KB 1.09', q: 'What is Herr Klein\'s phone number?', opts: ['0159 – 8234 607', '0159 – 8243 607', '0195 – 8234 670'], a: 0 },
        { t: 'audio', src: 'kb/1-10.mp3', track: 'KB 1.10', q: 'What is Frau Groß\'s phone number?', opts: ['0157 – 8316 924', '0175 – 8316 924', '0157 – 8361 942'], a: 0 },
        { t: 'audio', src: 'kb/1-12.mp3', track: 'KB 1.12', q: 'How is Ruben\'s surname spelled?', opts: ['Gonzalez', 'Gonsales', 'Gonzales'], a: 0 },
        { t: 'audio', src: 'kb/1-06.mp3', track: 'KB 1.06', q: 'The people say goodbye. How do they talk to each other?', opts: ['with Herr / Frau + surname', 'with first names', 'without any names'], a: 0 },
        { t: 'audio', src: 'kb/1-13.mp3', track: 'KB 1.13', q: 'Gut gesagt: when do you need these phrases?', opts: ['You did not understand something.', 'You want to say goodbye.', 'You want to introduce a friend.'], a: 0 },
        { t: 'audio', src: 'ub/1-01.mp3', track: 'ÜB 1.01', q: 'What are the two names?', opts: ['Valentin and Kilian', 'Valentin and Julian', 'Martin and Kilian'], a: 0 },
        { t: 'audio', src: 'ub/1-02.mp3', track: 'ÜB 1.02', q: 'How are Conny and Jakob?', opts: ['Both are fine.', 'One of them is not well.', 'They don\'t say.'], a: 0 },
        { t: 'audio', src: 'ub/1-03.mp3', track: 'ÜB 1.03', q: 'What is the woman\'s name?', opts: ['Susanne Müller', 'Susanne Möller', 'Suse Müller'], a: 0 },
        { t: 'audio', src: 'ub/1-04.mp3', track: 'ÜB 1.04', type: 'type', q: 'What is the girl\'s name?', a: ['Maja'], ph: 'Name …' },
        { t: 'audio', src: 'ub/1-05.mp3', track: 'ÜB 1.05', q: 'How is Moritz?', opts: ['He is fine, too.', 'He is not well.', 'So-so.'], a: 0 },
        { t: 'audio', src: 'ub/1-07.mp3', track: 'ÜB 1.07', type: 'type', q: 'Sentence 3: in which city does the speaker live?', a: ['Hamburg', 'in Hamburg'], ph: 'Stadt …' },
        { t: 'audio', src: 'ub/1-06.mp3', track: 'ÜB 1.06', q: 'Who is introduced to Herr Schmidt?', opts: ['his colleague Felix Winter', 'his boss Frau Winter', 'his friend Felix Schmidt'], a: 0 },
        { t: 'audio', src: 'ub/1-10.mp3', track: 'ÜB 1.10', q: 'Message 1: What is Pia\'s number?', opts: ['0175 – 34 89 679', '0175 – 34 98 679', '0157 – 34 89 697'], a: 0 },
        { t: 'audio', src: 'ub/1-13.mp3', track: 'ÜB 1.13', type: 'type', q: 'Which country does Lorena Steiner come from?', a: ['aus der Schweiz', 'die Schweiz', 'Schweiz', 'der Schweiz'], ph: 'Land …' },
        { t: 'audio', src: 'ub/1-13.mp3', track: 'ÜB 1.13', q: 'Which language does she speak only a little?', opts: ['Italienisch', 'Französisch', 'Deutsch'], a: 0 },
        { t: 'audio', src: 'ub/1-14.mp3', track: 'ÜB 1.14', type: 'type', q: 'In which city does Max live?', a: ['Wien', 'in Wien'], ph: 'Stadt …' },
      ],
    },
    // ---------------------------------------------------------------- TEST
    {
      id: 'c1-test', kind: 'test', title: 'Kapiteltest 1', sub: '20 random questions from the whole chapter · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Formal: "How are you?"', opts: ['Wie geht es Ihnen?', 'Wie geht\'s dir?', 'Wie heißen Sie?'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Woher ___ du?', opts: ['kommst', 'kommt', 'komme'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Herr Lang ___ in Graz.', opts: ['wohne', 'wohnt', 'wohnst'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: '___ Sie Frau Meier? (formal)', opts: ['Sind', 'Ist', 'Bist'], a: 0 },
        { t: 'mc', q: 'Which answer fits "Wo wohnst du?"', opts: ['In Köln.', 'Aus Köln.', 'Gut, danke.'], a: 0 },
        { t: 'mc', q: 'Listen. Which number?', say: 'vierzehn', opts: ['4', '14', '40'], a: 1 },
        { t: 'mc', q: 'Listen. Which number?', say: 'zwölf', opts: ['2', '12', '20'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Flasche', opts: ['der', 'die', 'das'], a: 1 },
        { t: 'mc', q: 'Complete', prompt: 'Ich komme aus ___ Türkei.', opts: ['die', 'der', 'den'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Er ___ Arabisch und Französisch.', opts: ['spricht', 'sprecht', 'sprichst'], a: 0 },
        { t: 'cloze', q: 'Complete', prompt: '○ Wie heißen Sie?\n● Mein Name ___ Fischer.', a: ['ist'] },
        { t: 'cloze', q: 'Complete', prompt: '○ ___ heißt du?\n● Nora.', a: ['Wie'] },
        { t: 'cloze', q: 'Complete', prompt: 'Ich ___ (sein) Student.', a: ['bin'] },
        { t: 'cloze', q: 'Complete', prompt: 'Du ___ (wohnen) in Berlin.', a: ['wohnst'] },
        { t: 'type', q: 'Write the number as a word', prompt: '19', a: ['neunzehn'] },
        { t: 'type', q: 'Write the number as a word', prompt: '12', a: ['zwölf'] },
        { t: 'type', q: 'Translate', prompt: 'Goodbye! (formal)', a: ['Auf Wiedersehen!'] },
        { t: 'type', q: 'Translate (informal)', prompt: 'Where do you come from?', a: ['Woher kommst du?'] },
        { t: 'dictation', q: 'Listen and write the name', say: 'J, U, L, I, A', a: ['Julia'] },
        { t: 'dictation', q: 'Listen and write', say: 'Ich wohne in Wien.', a: ['Ich wohne in Wien.'] },
        { t: 'order', q: 'Build the sentence', prompt: '"She comes from Switzerland."', a: 'Sie kommt aus der Schweiz.', words: ['Sie', 'kommt', 'aus', 'der', 'Schweiz.'], extra: ['die'] },
        { t: 'order', q: 'Build the question', prompt: '"What is your email address?" (formal)', a: 'Wie ist Ihre E-Mail-Adresse?', words: ['Wie', 'ist', 'Ihre', 'E-Mail-Adresse?'] },
        { t: 'type', q: 'Write the email address', prompt: 'lisa minus bauer ät mail Punkt de', a: ['lisa-bauer@mail.de'] },
        { t: 'mc', q: 'It\'s 7 p.m. You arrive at a restaurant. You say:', opts: ['Guten Abend!', 'Gute Nacht!', 'Guten Morgen!'], a: 0 },
        { t: 'mc', q: 'Read and answer', prompt: 'Das ist Anika. Sie kommt aus Indien, aus Chennai. Sie wohnt in München. Sie spricht Tamil, Englisch und Deutsch.\n\nWoher kommt Anika?', opts: ['aus München', 'aus Indien', 'aus Deutschland'], a: 1 },
      ],
    },
  ],
};
