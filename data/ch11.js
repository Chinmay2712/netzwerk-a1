// Kapitel 11 — Die Jacke gefällt mir!
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names, shops and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, at, di, sp, vocab, ids, range } from './kit.js';

const W = (a, b) => ids('c11', a, b);

const POST = 'Foto: Ben mit Mantel und Mütze\n\nBen: Neu! Den Mantel habe ich am Montag bestellt, gestern ist er angekommen.\nZoe: Der Mantel sieht super aus! Aber die Mütze … Entschuldige, ohne Mütze siehst du besser aus.\nBen: Die hat mir Tarek empfohlen.\nTarek: Ja! Ich habe sie in einem kleinen Laden entdeckt. Ich finde sie toll.\nMila: Mir gefällt beides. Hast du viel bezahlt?\nBen: Zusammen 95 Euro.\nZoe: Online kaufe ich nichts mehr. Die letzte Hose hat nicht gepasst und ich habe sie zurückgeschickt.';

const TAFEL = '4. Stock: Sport / Bademode / Café\n3. Stock: Computer / Kameras / Elektrogeräte\n2. Stock: Herrenmode / Kinderkleidung / Spielwaren\n1. Stock: Damenmode / Schuhe\nErdgeschoss: Parfüm / Schmuck / Bücher / Schreibwaren\nUntergeschoss: Lebensmittel / Haushaltswaren';

const BERLIN = 'A · Regenbogen-Schuhe\nKleine Werkstatt in Kreuzberg. Hier bekommen Sie Schuhe in allen Farben. Jedes Paar ist ein Original und sehr bequem.\n\nB · Alte Seiten\nIn diesem Laden gibt es 20.000 Bücher aus zweiter Hand. Beim Lesen können Sie Kaffee trinken und Kuchen essen.\n\nC · Hof 9\nNeun Künstler zeigen hier ihre Bilder. Jeden Monat gibt es eine neue Ausstellung. Der Eintritt ist frei.\n\nD · Berlin im Koffer\nSie suchen ein Souvenir? Tassen, T-Shirts, Taschen: Alle Sachen kommen von Designern aus der Stadt.';

const STADT = 'A · In Berlin leben über 3,6 Millionen Menschen. Seit 1990 ist die Stadt wieder die Hauptstadt von Deutschland.\nB · Berlin hat rund 170 Museen. Besonders bekannt ist die Museumsinsel. Dort stehen fünf Museen zusammen.\nC · Am Abend ist in der Stadt viel los: Clubs, Konzerte, Theater. Viele junge Leute kommen nur für ein Wochenende.\nD · Im Februar gibt es ein großes Filmfestival, die Berlinale. Der beste Film bekommt einen Bären aus Gold.';

const SCHILDER = 'A · Obst Aydin: Mo–Fr 8–19 Uhr, Sa 8–14 Uhr\nB · Café Linde: Montag Ruhetag\nC · Bäckerei Korn: Jetzt auch sonntags geöffnet, 8–11 Uhr!\nD · Schuhhaus Wolf: Am 3. Mai schließen wir schon um 13 Uhr.';

export const ch11 = {
  n: 11,
  title: 'Die Jacke gefällt mir!',
  goals: 'talk about clothes · welcher? – dieser · compliments · more Perfekt (bestellt, angekommen) · buy clothes: passt mir, gefällt mir, steht mir · find things in a department store · learn about Berlin',
  tracks: [...range('kb', 46, 56), ...range('ub', 37, 43)],

  words: vocab('c11', `
die Kleidung (Sg.) ; clothes, clothing
die Klamotten (Pl.) ; clothes (informal)
die Hose ; die Hosen ; trousers
die Jeans ; die Jeans ; jeans
das T-Shirt ; die T-Shirts ; T-shirt
das Hemd ; die Hemden ; shirt
der Pullover / der Pulli ; die Pullover / die Pullis ; jumper, sweater
das Sweatshirt ; die Sweatshirts ; sweatshirt
der Rock ; die Röcke ; skirt
die Bluse ; die Blusen ; blouse
das Kleid ; die Kleider ; dress
der Anzug ; die Anzüge ; suit
die Krawatte ; die Krawatten ; tie
der Mantel ; die Mäntel ; coat
die Jacke ; die Jacken ; jacket
der Schuh ; die Schuhe ; shoe
der Stiefel ; die Stiefel ; boot
die Mütze ; die Mützen ; cap, woolly hat
der Hut ; die Hüte ; hat
der Schal ; die Schals ; scarf
das Tuch ; die Tücher ; (neck) scarf, cloth
die Tasche ; die Taschen ; bag
die Uhr ; die Uhren ; watch, clock
der Schmuck (Sg.) ; jewellery
tragen (er trägt, hat getragen) ; to wear
an·ziehen (er zieht an, hat angezogen) ; to put on
aus·ziehen (er zieht aus, hat ausgezogen) ; to take off
aus·gehen (er geht aus, ist ausgegangen) ; to go out
eng ; tight
weit (Die Hose ist zu weit.) ; loose, wide
kurz ; short
lang ; long
viel zu (viel zu groß) ; much too
doof ; stupid, silly
böse ; angry, cross
gleich (Was ist gleich?) ; the same
das Kleidergeschäft ; die Kleidergeschäfte ; clothes shop
der Laden ; die Läden ; shop
der Secondhand-Laden ; die Secondhand-Läden ; second-hand shop
der Shop ; die Shops ; shop
shoppen ; to go shopping
online ; online
die Mode ; die Moden ; fashion
welcher? welches? welche? ; which?
dieser, dieses, diese ; this, these
meinen (Was meinst du?) ; to mean, think
besser ; better
also (Also, ich finde das nicht schön.) ; well, so
Quatsch! ; Nonsense!
bestellen (hat bestellt) ; to order
empfehlen (er empfiehlt, hat empfohlen) ; to recommend
erzählen (hat erzählt) ; to tell
entdecken (hat entdeckt) ; to discover
an·kommen (er kommt an, ist angekommen) ; to arrive
um·tauschen (hat umgetauscht) ; to exchange
zurück·schicken (hat zurückgeschickt) ; to send back
nerven (Das nervt!) ; to be annoying
fern·sehen (er sieht fern, hat ferngesehen) ; to watch television
vorgestern ; the day before yesterday
ohne ; without
an·probieren (hat anprobiert) ; to try on
passen (Die Hose passt mir.) ; to fit
stehen (Der Pulli steht dir gut.) ; to suit
gefallen (Die Jacke gefällt mir.) ; to please (I like …)
bequem ; comfortable
kaputt ; broken
einfach (Mir gefällt einfach alles.) ; simply
auf jeden Fall ; definitely
Ich danke Ihnen. ; Thank you. (formal)
das Kaufhaus ; die Kaufhäuser ; department store
die Kasse ; die Kassen ; till, cash desk
das Untergeschoss ; die Untergeschosse ; basement
das Produkt ; die Produkte ; product
die Sache ; die Sachen ; thing
das Papier ; die Papiere ; paper
der Kugelschreiber ; die Kugelschreiber ; ballpoint pen
der Bleistift ; die Bleistifte ; pencil
die Zeitschrift ; die Zeitschriften ; magazine
die Kosmetik ; die Kosmetika ; cosmetics
das Parfüm ; die Parfüms ; perfume
das Duschgel ; die Duschgels ; shower gel
die Kamera ; die Kameras ; camera
der USB-Stick ; die USB-Sticks ; USB stick
der Haushalt ; die Haushalte ; household
praktisch ; practical
kriegen ; to get (informal)
der Buchladen ; die Buchläden ; bookshop
der / die Jugendliche ; die Jugendlichen ; young person, teenager
die Öffnungszeiten (Pl.) ; opening hours
öffnen ; to open
schließen (er schließt, hat geschlossen) ; to close
täglich geöffnet von … bis … ; open daily from … to …
auf sein / zu sein (Der Laden ist zu.) ; to be open / closed
zu·haben (er hat zu) ; to be closed
das Schild ; die Schilder ; sign
die Hauptstadt ; die Hauptstädte ; capital
das Design ; die Designs ; design
(top)aktuell ; (very) up to date
kreativ ; creative
originell ; original
attraktiv ; attractive
die Architektur (Sg.) ; architecture
das Souvenir ; die Souvenirs ; souvenir
die Erfindung ; die Erfindungen ; invention
der Hof ; die Höfe ; courtyard
`),

  grammar: [
    { title: 'Welcher? – dieser', html: `
      The endings are like the article (der, das, die):<br>
      <table><tr><th></th><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr>
      <tr><td><b>der</b> Mantel</td><td>welch<b>er</b>? dies<b>er</b></td><td>welch<b>en</b>? dies<b>en</b></td><td>welch<b>em</b>? dies<b>em</b></td></tr>
      <tr><td><b>das</b> Kleid</td><td>welch<b>es</b>? dies<b>es</b></td><td>welch<b>es</b>? dies<b>es</b></td><td>welch<b>em</b>? dies<b>em</b></td></tr>
      <tr><td><b>die</b> Jacke</td><td>welch<b>e</b>? dies<b>e</b></td><td>welch<b>e</b>? dies<b>e</b></td><td>welch<b>er</b>? dies<b>er</b></td></tr>
      <tr><td><b>die</b> Schuhe (Pl.)</td><td>welch<b>e</b>? dies<b>e</b></td><td>welch<b>e</b>? dies<b>e</b></td><td>welch<b>en</b>? dies<b>en</b></td></tr></table>
      <i>Welchen Mantel nimmst du? – Diesen hier.</i>` },
    { title: 'Partizip II of verbs with a prefix', html: `
      <b>Separable</b> (an-, auf-, aus-, ein-, mit-, um-, zurück- …): <b>-ge-</b> in the middle<br>
      ankommen → ist an<b>ge</b>kommen · umtauschen → hat um<b>ge</b>tauscht · einkaufen → hat ein<b>ge</b>kauft<br><br>
      <b>Not separable</b> (be-, emp-, ent-, er-, ge-, ver-, zer-): <b>no ge-</b><br>
      bestellen → hat bestellt · erzählen → hat erzählt · verstehen → hat verstanden · gefallen → hat gefallen` },
    { title: 'Pronouns in the dative', html: `
      <table><tr><td>ich → <b>mir</b></td><td>wir → <b>uns</b></td></tr><tr><td>du → <b>dir</b></td><td>ihr → <b>euch</b></td></tr>
      <tr><td>er / es → <b>ihm</b></td><td>sie (Pl.) → <b>ihnen</b></td></tr><tr><td>sie → <b>ihr</b></td><td>Sie → <b>Ihnen</b></td></tr></table>` },
    { title: 'Verbs with the dative', html: `
      <b>gefallen, passen, stehen, helfen, danken</b><br>
      <i>Die Jacke <b>gefällt mir</b>.</i> = I like the jacket.<br>
      <i>Die Schuhe <b>passen ihm</b> nicht.</i> = The shoes don't fit him.<br>
      <i>Blau <b>steht dir</b> gut.</i> = Blue suits you.<br>
      <i>Kann ich <b>Ihnen helfen</b>?</i><br><br>
      But: <i>Ich finde <b>die Jacke</b> schön.</i> (finden + accusative)` },
    { title: 'In the shop', html: `
      <table><tr><th>shop assistant</th><th>customer</th></tr>
      <tr><td>Kann ich Ihnen helfen?</td><td>Ja, ich suche eine Jacke. / Danke, ich möchte nur schauen.</td></tr>
      <tr><td>Welche Größe haben Sie?</td><td>Größe 40. / Meistens M.</td></tr>
      <tr><td>Wie gefällt Ihnen diese hier?</td><td>Haben Sie die auch in Blau?</td></tr>
      <tr><td>Passt sie Ihnen?</td><td>Nein, sie ist zu eng. / Ja, ich nehme sie.</td></tr></table>` },
    { title: 'Word stress', html: `
      Prefix stressed → separable: <b>AN</b>kommen, <b>EIN</b>kaufen, <b>AUF</b>stehen.<br>
      Prefix not stressed → not separable: be<b>KOM</b>men, ver<b>KAU</b>fen, ver<b>STE</b>hen.` },
  ],

  lessons: [
    {
      id: 'c11-l1', title: 'Was ziehe ich an?', sub: 'Clothes and colours', book: 'KB S. 126–127 · ÜB S. 138', words: W(1, 36),
      items: [
        mc('KB 1a', 'Where do you say this?', '„Das macht 89 Euro, bitte.“', ['an der Kasse', 'zu Hause am Schrank', 'auf der Party']),
        mc('KB 1a', 'Which sentence is a compliment?', '', ['Du siehst toll aus!', 'Der Rock ist zu kurz.', 'Hoffentlich finde ich hier etwas.']),
        mc('KB 1a', 'You look in the mirror. The T-shirt is not good. What do you say?', '', ['Das ist zu weit und viel zu lang.', 'Das steht mir gut.', 'Das kaufe ich!']),
        au('kb/2-46', 'KB 1b', 'Conversation 1: what is new?', ['Hannahs Kleid', 'Felix\' T-Shirt', 'Lenas Wohnung']),
        au('kb/2-47', 'KB 1b', 'Conversation 2: where is the new T-shirt?', ['in der Tüte', 'im Schrank', 'im Kaufhaus']),
        au('kb/2-47', 'KB 1b', 'The comic: they buy new clothes, but wear their old T-shirts at the party. Which conversation fits?', ['Gespräch 2', 'Gespräch 1']),
        ma('KB 2a', 'Where do you wear it?', [['beim Sport', 'die Sportschuhe'], ['im Winter draußen', 'der Mantel'], ['bei einer Hochzeit', 'der Anzug'], ['im Bett', 'der Schlafanzug']]),
        ty('KB 2a', 'What do you wear? (example)', 'Write: At work I wear a shirt and trousers. (tragen)', ['[Bei der|In der] Arbeit trage ich ein Hemd und eine Hose.', 'Ich trage bei der Arbeit ein Hemd und eine Hose.']),
        mc('KB 2b', 'Which German word is almost the same in English?', '', ['die Bluse', 'die Hose', 'der Mantel']),
        ma('ÜB 1', 'What fits?', [['Das Hemd steht Ihnen gut!', 'Vielen Dank, es ist neu.'], ['Was kostet die Jeans?', 'Sie kostet 69 Euro.'], ['Was ziehe ich heute an?', 'Zieh doch das Kleid an!']]),
        ma('ÜB 2a', 'Clothes', [['skirt', 'der Rock'], ['coat', 'der Mantel'], ['boots', 'die Stiefel'], ['shirt', 'das Hemd'], ['dress', 'das Kleid']]),
        ma('ÜB 2a', 'Clothes', [['suit', 'der Anzug'], ['trousers', 'die Hose'], ['cap', 'die Mütze'], ['bag', 'die Tasche'], ['jacket', 'die Jacke']]),
        ty('ÜB 2b', 'Which colour? Complete the sentence', 'Write: The coat is grey and the bag is red.', 'Der Mantel ist grau und die Tasche ist rot.'),
      ],
    },
    {
      id: 'c11-l2', title: 'Ich brauche neue Kleidung!', sub: 'Welcher? – Dieser hier', book: 'KB S. 128 · ÜB S. 139–140', words: W(37, 49),
      items: [
        ma('KB 3a', 'Where do you buy clothes?', [['new things, only clothes', 'im Kleidergeschäft'], ['at home with the laptop', 'im Internet'], ['outside, on Saturdays', 'auf dem Markt'], ['used things', 'im Secondhand-Laden'], ['a big shop with many floors', 'im Kaufhaus']]),
        au('kb/2-48', 'KB 3b', 'Where does Andreas want to buy clothes?', ['im Internet', 'im Kaufhaus', 'auf dem Markt']),
        au('kb/2-49', 'KB 3c', 'The black T-shirt: what does Andreas think?', ['Es ist ganz gut.', 'Es ist schrecklich.', 'Es ist zu bunt.']),
        au('kb/2-49', 'KB 3c', 'What does he think of the colourful jumper?', ['Er mag ihn nicht.', 'Er findet ihn super.', 'Er kauft ihn.']),
        au('kb/2-50', 'KB 3d', 'What does Andreas order in the end?', ['einen Hut und ein T-Shirt', 'einen Mantel und eine Jacke', 'eine Jeans und einen Hut']),
        T('Welcher? – dieser', 'The endings are like <b>der, das, die</b>:<br><b>der</b> Mantel → Welch<b>er</b>? Dies<b>er</b>.<br><b>das</b> Kleid → Welch<b>es</b>? Dies<b>es</b>.<br><b>die</b> Jacke → Welch<b>e</b>? Dies<b>e</b>.<br>Accusative masculine: Ich nehme <b>den</b> Mantel. → Welch<b>en</b>? Dies<b>en</b>.'),
        cl('KB 4a', 'Complete the rule (der Mantel)', 'Nominativ: Welch___ Mantel? – Akkusativ: Welch___ Mantel?', 'er, en'),
        mc('KB 4b', 'Which word is right?', '○ Der Rock ist schön! ● ___?', ['Welcher', 'Welchen', 'Welches']),
        mc('KB 4b', 'Which word is right?', '○ Wie findest du ___ Schal?', ['diesen', 'dieser', 'dieses']),
        ty('KB 4b', 'Make a dialogue', '○ Ich finde das Tuch schön. ● (Ask: Which scarf do you mean? – das Tuch)', 'Welches Tuch meinst du?'),
        au('ub/2-37', 'ÜB 3a', 'Which place is number 1?', ['clothes shops of brand companies', 'the internet', 'department stores']),
        au('ub/2-37', 'ÜB 3a', 'Which place has online shopping?', ['number 3', 'number 1', 'number 5']),
        au('ub/2-37', 'ÜB 3a', 'What is on place 5?', ['the market', 'the supermarket', 'the department store']),
        cl('ÜB 3b', 'meinst, weiß, nehme', '○ Die Hose ist doch schön! ● Welche ___ du? ○ Die in Grau. ● Na ja, ich ___ nicht … Doch, die ___ ich.', 'meinst, weiß, nehme'),
        cl('ÜB 3b', 'findest, langweilig, mag', '○ Wie ___ du das Hemd? ● Immer nur Weiß, das ist doch ___! ○ Aber Bunt ___ ich nicht.', 'findest, langweilig, mag'),
        mc('ÜB 4a', 'What is right?', '○ Sieh mal, das Kleid! ● ___? ○ ___ hier.', ['Welches – Dieses', 'Welche – Diese', 'Welcher – Dieser']),
        mc('ÜB 4a', 'What is right?', '○ Ich nehme den Hut. ● ___? ○ ___ hier.', ['Welchen – Diesen', 'Welcher – Dieser', 'Welches – Dieses']),
        cl('ÜB 4b', 'Complete the ending', 'Welch___ Hemd ziehst du an?', 'es'),
        cl('ÜB 4b', 'Complete the ending', 'Welch___ Anzug kaufst du?', 'en'),
        cl('ÜB 4b', 'Complete the ending', 'Welch___ Stiefel sind bequem? (Plural)', 'e'),
        ty('ÜB 4c', 'Ask your partner (du, gut finden)', 'die Jeans', 'Welche Jeans findest du gut?'),
        ty('ÜB 4c', 'Ask your partner (du, gut finden)', 'der Pullover', 'Welchen Pullover findest du gut?'),
        mc('ÜB 4d', 'After mit: dative', 'Mit ___ Schuhen können Sie überall tanzen!', ['diesen', 'diese', 'diesem']),
        cl('ÜB 4d', 'After mit: dative (dies-)', 'Mit ___ Mantel ist Ihnen im Winter nie kalt. Und mit ___ Mütze auch nicht!', 'diesem, dieser'),
      ],
    },
    {
      id: 'c11-l3', title: 'Die Reaktionen', sub: 'bestellt, entdeckt, angekommen', book: 'KB S. 129 · ÜB S. 141–142', words: W(50, 60),
      items: [
        mc('KB 5a', 'Who likes the coat but not the cap?', POST, ['Zoe', 'Mila', 'Tarek']),
        mc('KB 5a', 'Who found the cap in a shop?', POST, ['Tarek', 'Ben', 'Mila']),
        T('Partizip II with prefixes', '<b>Not separable</b> (be-, emp-, ent-, er-, ge-, ver-): no ge-<br>bestellen → bestellt, entdecken → entdeckt, verstehen → verstanden<br><br><b>Separable</b> (an-, auf-, aus-, ein-, um-, zurück-): -ge- in the middle<br>ankommen → an<b>ge</b>kommen, umtauschen → um<b>ge</b>tauscht'),
        ma('KB 5b', 'Infinitive and participle', [['bestellen', 'bestellt'], ['empfehlen', 'empfohlen'], ['ankommen', 'angekommen'], ['aussehen', 'ausgesehen'], ['bezahlen', 'bezahlt']]),
        ty('KB 5b', 'Partizip II', 'zurückschicken', 'zurückgeschickt'),
        ty('KB 5b', 'Partizip II', 'erzählen', 'erzählt'),
        ty('KB 7', 'What did you do? (ich)', 'gestern – meine Oma anrufen', ['Gestern habe ich meine Oma angerufen.', 'Ich habe gestern meine Oma angerufen.']),
        ty('KB 7', 'What did you do? (ich)', 'vor drei Tagen – mein Fahrrad verkaufen', ['Vor drei Tagen habe ich mein Fahrrad verkauft.', 'Ich habe vor drei Tagen mein Fahrrad verkauft.', 'Ich habe mein Fahrrad vor drei Tagen verkauft.']),
        or('ÜB 5a', 'What did Nina do? Put it in order', '', 'Nina hat im Internet Schuhe bestellt.|Das Paket ist angekommen.|Sie hat die Schuhe anprobiert.|Sie waren zu klein.|Sie hat sie zurückgeschickt.'),
        cl('ÜB 5b', 'empfehlen, kaufen, bezahlen', 'Den Pulli hat mir Lea ___. Ich habe ihn heute ___ und nur 15 Euro ___!', 'empfohlen, gekauft, bezahlt'),
        cl('ÜB 5b', 'finden, verstehen', '○ Ich habe meinen Schlüssel wieder ___! ● Was? Ich habe dich nicht ___.', 'gefunden, verstanden'),
        mc('ÜB 5c', 'Which verb is separable?', '', ['umtauschen', 'bekommen', 'entdecken', 'verkaufen']),
        mc('ÜB 5c', 'Which verb is NOT separable?', '', ['erzählen', 'einpacken', 'aufmachen', 'anziehen']),
        ty('ÜB 5d', 'Write the question in the Perfekt', 'bestellen / wann / du / die Tasche / ?', 'Wann hast du die Tasche bestellt?'),
        ty('ÜB 5d', 'Write the question in the Perfekt', 'warum / du / die Hose / umtauschen / ?', 'Warum hast du die Hose umgetauscht?'),
        ty('ÜB 7', 'Who did what? Answer', 'Frau Vee – vor drei Tagen – fernsehen', ['Frau Vee hat vor drei Tagen ferngesehen.', 'Vor drei Tagen hat Frau Vee ferngesehen.']),
        ty('ÜB 7', 'Who did what? Answer', 'Herr Hafiz – am Samstag – um 5 Uhr aufstehen', ['Herr Hafiz ist am Samstag um [5|fünf] Uhr aufgestanden.', 'Am Samstag ist Herr Hafiz um [5|fünf] Uhr aufgestanden.'], 'aufstehen → ist aufgestanden'),
      ],
    },
    {
      id: 'c11-l4', title: 'Wortakzent', sub: 'EINkaufen – verKAUfen', book: 'KB S. 129 · ÜB S. 142',
      items: [
        T('Listen for the stress', 'Prefix <b>stressed</b> → separable: <b>mit</b>kommen, <b>ein</b>kaufen<br>Prefix <b>not</b> stressed → not separable: be<b>kom</b>men, ver<b>kau</b>fen'),
        au('kb/2-51', 'KB 6a', 'Number 2: where is the stress in „einkaufen"?', ['EINkaufen', 'einKAUfen']),
        au('kb/2-51', 'KB 6a', 'Number 3: where is the stress in „verstehen"?', ['verSTEhen', 'VERstehen']),
        mc('KB 6a', 'The rule: the prefix is stressed. The verb is …', '', ['separable', 'not separable']),
        at('kb/2-52', 'KB 6b', 'Number 2: write the sentence', 'Er hat den Hut verkauft.', 'Er hat …'),
        sp('KB 6b', 'Say the sentence', 'Hast du heute schon eingekauft?'),
        au('ub/2-38', 'ÜB 6a', 'Number 2: which part of „mitkommen" is stressed?', ['MITkommen', 'mitKOMmen']),
        au('ub/2-38', 'ÜB 6a', 'Number 3: which part of „verkaufen" is stressed?', ['verKAUfen', 'VERkaufen']),
        sp('ÜB 6b', 'Say the pairs', 'kommen, bekommen, kaufen, verkaufen'),
        mc('ÜB 6c', 'Where is the stress?', 'aussehen', ['AUSsehen', 'ausSEhen']),
        mc('ÜB 6c', 'Where is the stress?', 'bezahlen', ['beZAHlen', 'BEzahlen']),
        at('ub/2-39', 'ÜB 6d', 'Number 2: write the sentence', 'Ich habe das Kleid verkauft.', 'Ich habe …'),
        at('ub/2-39', 'ÜB 6d', 'Number 6: write the sentence', 'Wir haben die Jacke umgetauscht.', 'Wir haben …'),
      ],
    },
    {
      id: 'c11-l5', title: 'Kann ich Ihnen helfen?', sub: 'gefallen, passen, stehen + dative', book: 'KB S. 130 · ÜB S. 143–144', words: W(61, 69),
      items: [
        au('kb/2-53', 'KB 8a', 'Which colour does the customer want?', ['blau', 'grün', 'rot']),
        at('kb/2-53', 'KB 8a', 'How much is the jumper?', ['49,90', '49,90 Euro', '49,90 €', '49.90'], 'Preis'),
        au('kb/2-53', 'KB 8a', 'What is the problem with the first size?', ['Er ist zu weit.', 'Er ist zu kurz.', 'Er ist zu eng.']),
        ma('KB 8b', 'Question and answer', [['Kann ich Ihnen helfen?', 'Ja, ich suche einen Pullover.'], ['Welche Größe brauchen Sie?', 'Meistens M.'], ['Haben Sie den auch in Rot?', 'Moment, hier ist er in Rot.'], ['Passt er Ihnen?', 'Nein, er ist zu weit.'], ['Wie viel kostet er?', 'Nur 35 Euro.']]),
        T('mir, dir, ihm …', 'ich – <b>mir</b> · du – <b>dir</b> · er/es – <b>ihm</b> · sie – <b>ihr</b><br>wir – <b>uns</b> · ihr – <b>euch</b> · sie – <b>ihnen</b> · Sie – <b>Ihnen</b><br><br><i>Der Pullover <b>gefällt mir</b>. Er <b>steht dir</b> gut. Die Schuhe <b>passen ihm</b> nicht.</i>'),
        mc('KB 8c', 'Which verb takes the dative?', '', ['helfen', 'kaufen', 'anprobieren', 'suchen']),
        ty('KB 8d', 'Your own dialogue', 'Write: Do you have the jacket in blue too? (Sie)', ['Haben Sie [die|diese] Jacke auch in Blau?']),
        cl('KB 9a', 'Complete with mir or dir', '○ Diese Jacke gefällt ___ sehr gut. Ich probiere sie mal an. ● Super, sie steht ___!', 'mir, dir'),
        cl('KB 9a', 'Complete with ihr or uns', '○ Können Sie ___ helfen, bitte? Unsere Tochter braucht Stiefel. Diese passen ___ nicht.', 'uns, ihr'),
        au('kb/2-54', 'KB 9a', 'Conversation 2: what is the problem?', ['Die Hose passt dem Sohn nicht.', 'Die Hose gefällt dem Sohn nicht.', 'Die Hose ist zu teuer.']),
        au('kb/2-54', 'KB 9a', 'Conversation 3: why doesn\'t she buy the dress?', ['Es ist zu teuer.', 'Es steht ihr nicht.', 'Es ist zu groß.']),
        ty('KB 9b', 'Dice: make a sentence', 'die Schuhe – gefallen – er – nicht', 'Die Schuhe gefallen ihm nicht.'),
        ty('KB 9b', 'Dice: make a question', 'das Hemd – passen – du – ?', 'Passt dir das Hemd?'),
        mc('ÜB 8a', 'What does the customer say?', '○ Wie gefällt Ihnen diese Jacke in Gelb? ● …', ['Die Farbe steht mir nicht.', 'Meistens Größe L.', 'Ja, bitte. Ich suche eine Jacke.']),
        mc('ÜB 8a', 'What does the customer say?', '○ Ich bringe sie Ihnen in XL. Und? ● …', ['Ja, die passt genau.', 'Ich möchte nur schauen.', 'Schwarz finde ich gut.']),
        ma('ÜB 8b', 'What fits together?', [['Probier das Kleid doch mal an!', 'Nein, das steht mir nicht.'], ['Kann ich Ihnen helfen?', 'Danke, ich schaue nur.'], ['Gefällt euch der Hut?', 'Nee, den finden wir hässlich.'], ['Das Tuch ist schön für Oma.', 'Ja, das gefällt ihr bestimmt!']]),
        ma('ÜB 8c', 'Nominative and dative', [['ich', 'mir'], ['du', 'dir'], ['er', 'ihm'], ['sie (she)', 'ihr'], ['ihr', 'euch']]),
        cl('ÜB 8d', 'Which pronoun?', 'Was sagst du? Wie gefallen ___ meine Schuhe?', 'dir'),
        cl('ÜB 8d', 'Which pronoun?', 'Paul sieht komisch aus. Dieser Hut steht ___ nicht!', 'ihm'),
        mc('ÜB 9a', 'Which pronoun is right?', 'Wo ist mein Schal? Ich finde ___ nicht.', ['ihn', 'ihm']),
        mc('ÜB 9a', 'Which pronoun is right?', 'Können Sie ___ helfen?', ['mir', 'mich']),
        cl('ÜB 9b', 'Dative or accusative? (Sie / ich / es)', '○ Wie gefällt ___ dieses Hemd? ● Es ist schön, ich nehme ___. ○ Ja, das T-Shirt passt ___ aber nicht, Mama!', 'Ihnen, es, mir'),
        ty('ÜB 9c', 'Write the answer. Start with leider', 'leider / sie (Pl.) / passen / mir / nicht', 'Leider passen sie mir nicht.'),
        ty('ÜB 9c', 'Write the answer. Start with ich', 'ich / können / dir / ein Geschäft / empfehlen', 'Ich kann dir ein Geschäft empfehlen.'),
      ],
    },
    {
      id: 'c11-l6', title: 'Im Kaufhaus', sub: 'Finding things · opening hours', book: 'KB S. 131 · ÜB S. 144–145', words: W(70, 95),
      items: [
        au('kb/2-55', 'KB 10a', 'What does the man need for his suit?', ['einen Schal', 'einen Hut', 'eine Krawatte']),
        au('kb/2-55', 'KB 10a', 'What present do they want to buy for Lucy?', ['Tee', 'eine Tasse', 'ein Parfüm']),
        au('kb/2-55', 'KB 10b', 'Where do they go first?', ['in den fünften Stock', 'ins Erdgeschoss', 'in den zweiten Stock']),
        mc('KB 10c', 'Where do you find a football?', TAFEL, ['im 4. Stock', 'im 3. Stock', 'im Erdgeschoss']),
        mc('KB 10c', 'Where do you find a pan (eine Pfanne)?', TAFEL, ['im Untergeschoss', 'im 1. Stock', 'im 3. Stock']),
        mc('KB 10c', 'Where do you find a toy for a child?', TAFEL, ['im 2. Stock', 'im 4. Stock', 'im 1. Stock']),
        ty('KB 11a', 'Ask in the department store', 'Write: Excuse me, where do I find perfume?', ['Entschuldigung, wo [finde|bekomme|kriege] ich Parfüm?', 'Entschuldigung, wo gibt es Parfüm?']),
        ty('KB 11a', 'Answer', 'Write: On the third floor.', ['[Das gibt es |Das finden Sie |]im [dritten|3.] Stock.']),
        au('kb/2-56', 'Gut gesagt', 'Where can you find paper?', ['im Erdgeschoss', 'im dritten Stock', 'im Untergeschoss']),
        ma('KB 11b', 'Where do you buy it?', [['Brot', 'in der Bäckerei'], ['Bücher', 'im Buchladen'], ['Medikamente', 'in der Apotheke'], ['Obst', 'auf dem Markt']]),
        mc('ÜB 10a', 'Which word does not fit?', '', ['die Bluse', 'der Kugelschreiber', 'der Bleistift', 'das Papier']),
        mc('ÜB 10a', 'Which word does not fit?', '', ['der Schal', 'das Parfüm', 'das Duschgel', 'die Kosmetik']),
        ty('ÜB 10b', 'Fill the gaps and write article and plural', 'K _ M _ R _', 'die Kamera, die Kameras'),
        ty('ÜB 10b', 'Fill the gaps and write article and plural', 'Z _ _ T S C H R _ F T', 'die Zeitschrift, die Zeitschriften'),
        mc('ÜB 10c', 'Puzzle: what does Ole buy?', 'Ida, Ole und Eva kaufen eine Tasse, einen Schal und ein Buch. Ida liest nicht gern. Eva kauft den Schal.', ['ein Buch', 'eine Tasse', 'einen Schal']),
        au('ub/2-40', 'ÜB 11a', 'Conversation A: where are the cups?', ['im Untergeschoss', 'im Erdgeschoss', 'im 4. Stock']),
        au('ub/2-40', 'ÜB 11a', 'Conversation B: what does the person need?', ['einen USB-Stick', 'ein Handy', 'einen Computer']),
        au('ub/2-40', 'ÜB 11a', 'Conversation C: does the shop have mobile phones?', ['nein', 'ja, im 4. Stock', 'ja, im Untergeschoss']),
        cl('ÜB 11a', 'helfen, brauchen, finden', '○ Können Sie mir ___? Ich ___ einen Bleistift. ● Schreibwaren ___ Sie im Erdgeschoss.', 'helfen, brauche, finden'),
        mc('ÜB 11b', 'Which sign fits? "Am Sonntagmorgen kann man hier Brot kaufen."', SCHILDER, ['C', 'A', 'B', 'D']),
        mc('ÜB 11b', 'Which sign fits? "Einmal in der Woche ist hier zu."', SCHILDER, ['B', 'C', 'D']),
        mc('ÜB 11b', 'Which sign fits? "An einem Tag im Mai ist nur bis mittags auf."', SCHILDER, ['D', 'A', 'B']),
      ],
    },
    {
      id: 'c11-l7', title: 'Berlin, Berlin', sub: 'The capital and your own city', book: 'KB S. 132–133 · ÜB S. 146', words: W(96, 105),
      items: [
        mc('KB 12a', 'Which heading fits?', 'In Berlin leben viele Designer, Künstler und Musiker. Junge Leute studieren Mode und machen dann einen eigenen Laden auf. Immer gibt es etwas Neues.', ['Kreative Stadt Berlin', 'Berlin im 19. Jahrhundert', 'Essen in Berlin']),
        mc('KB 12b', 'Where do you find pictures and exhibitions?', BERLIN, ['C', 'A', 'B', 'D']),
        mc('KB 12b', 'Where can you eat something?', BERLIN, ['B', 'A', 'C', 'D']),
        mc('KB 12b', 'Where do you buy a present from Berlin?', BERLIN, ['D', 'B', 'C']),
        mc('KB 12b', 'Which topic is NOT in the texts?', BERLIN, ['Möbel', 'Schuhe', 'Bücher', 'Taschen']),
        ty('KB 12c', 'Present a place', 'Write: The shop is open daily from 10 to 18 o\'clock. (der Laden, geöffnet)', 'Der Laden ist täglich von 10 bis 18 Uhr geöffnet.'),
        mc('ÜB 12a', 'Which text fits? "Die Hauptstadt"', STADT, ['A', 'B', 'C', 'D']),
        mc('ÜB 12a', 'Which text fits? "Ein Preis für Filme"', STADT, ['D', 'A', 'B', 'C']),
        mc('ÜB 12a', 'Which text fits? "Nachts unterwegs"', STADT, ['C', 'A', 'B', 'D']),
        arf('ub/2-41', 'ÜB 12b', 'Conversation 1: Lara was in Berlin for a course.', true),
        arf('ub/2-41', 'ÜB 12b', 'Conversation 1: Lara was at the theatre in Berlin.', false),
        arf('ub/2-41', 'ÜB 12b', 'Conversation 1: Lara wants to go to Berlin again soon.', true),
        arf('ub/2-42', 'ÜB 12b', 'Conversation 2: Mark was in Berlin for his company.', true),
        arf('ub/2-42', 'ÜB 12b', 'Conversation 2: The shops are very important to him.', false),
        ma('ÜB 12c', 'Which phrase answers the question?', [['Wie heißt Ihre Stadt?', 'Meine Stadt heißt …'], ['Wie viele Menschen leben da?', '… hat … Einwohner.'], ['Was gefällt Ihnen gut?', 'Mir gefällt …'], ['Was können Besucher machen?', 'Die Besucher können …']]),
        ty('ÜB 12d', 'Write about your city (example)', 'Write: I live in Pune. The city is very big.', 'Ich [lebe|wohne] in Pune. Die Stadt ist sehr groß.'),
        ty('ÜB 12d', 'Write about your city (example)', 'Write: I like the old houses. (gefallen)', 'Mir gefallen die alten Häuser.', 'die alten Häuser: plural, so gefallen'),
      ],
    },
    {
      id: 'c11-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 147)', book: 'ÜB S. 147',
      items: [
        au('ub/2-43', 'ÜB R1', 'What does Herr Weber wear in the evening?', ['Jeans, T-Shirt und Jacke', 'einen Anzug', 'Arbeitskleidung']),
        au('ub/2-43', 'ÜB R1', 'What does Frau Djuric like to wear at home?', ['Jeans und einen warmen Pullover', 'einen Rock und eine Bluse', 'ein schwarzes Kleid']),
        au('ub/2-43', 'ÜB R1', 'Which colour does Frau Djuric like for dresses?', ['schwarz', 'rot', 'blau']),
        ty('ÜB R2', 'You try on a jumper. Ask your partner (du)', 'Write: Does the jumper suit me?', 'Steht mir der [Pullover|Pulli]?'),
        ty('ÜB R2', 'Your partner tries on a jacket. Answer', 'Write: The jacket is too tight.', 'Die Jacke ist zu eng.'),
        ty('ÜB R3', 'What happened to Lisa? Perfekt', 'Lisa / im Kleidergeschäft / eine Hose / anprobieren', 'Lisa hat im Kleidergeschäft eine Hose anprobiert.'),
        ty('ÜB R3', 'What happened to Lisa? Perfekt', 'sie / die Hose / zurückschicken', '[Sie|Lisa] hat die Hose zurückgeschickt.'),
        ty('ÜB R3', 'What happened to Lisa? Perfekt', 'sie / wieder / ins Geschäft / gehen', '[Sie|Lisa] ist wieder ins Geschäft gegangen.'),
      ],
    },
    {
      id: 'c11-test', kind: 'test', title: 'Kapiteltest 11', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Choose', 'Die Bluse gefällt ___.', ['mir', 'mich', 'ich']),
        mc('', 'Choose', 'Die Schuhe ___ mir nicht.', ['passen', 'passt', 'passe']),
        mc('', 'Choose', '○ Welchen Rock nimmst du? ● ___ hier.', ['Diesen', 'Dieser', 'Dieses']),
        mc('', 'Choose', '___ T-Shirt ist neu?', ['Welches', 'Welcher', 'Welchen']),
        mc('', 'Partizip II: verkaufen', '', ['verkauft', 'geverkauft', 'vergekauft']),
        mc('', 'Partizip II: einkaufen', '', ['eingekauft', 'geeinkauft', 'einkauft']),
        mc('', 'Partizip II: verstehen', '', ['verstanden', 'versteht', 'geverstanden']),
        mc('', 'What do you wear on your head?', '', ['die Mütze', 'der Stiefel', 'die Krawatte']),
        mc('', 'The trousers are too small. They are …', '', ['zu eng', 'zu weit', 'zu lang']),
        mc('', 'You only want to look around. What do you say?', '', ['Danke, ich möchte nur schauen.', 'Haben Sie das auch in L?', 'Wo ist die Kasse?']),
        mc('', 'Where do you pay?', '', ['an der Kasse', 'im Hof', 'am Schild']),
        cl('', 'Complete (du)', 'Blau steht ___ super!', 'dir'),
        cl('', 'Complete (wir)', 'Können Sie ___ bitte helfen?', 'uns'),
        cl('', 'Complete (er)', 'Ich habe Tom ein Hemd gekauft, aber es gefällt ___ nicht.', 'ihm'),
        cl('', 'Complete (ankommen)', 'Das Paket ___ gestern ___.', 'ist, angekommen'),
        cl('', 'Complete (bestellen)', 'Ich ___ eine Jacke ___.', 'habe, bestellt'),
        ty('', 'Article and plural', 'dress', 'das Kleid, die Kleider'),
        ty('', 'Article and plural', 'coat', 'der Mantel, die Mäntel'),
        ty('', 'Translate', 'The skirt is too short.', 'Der Rock ist zu kurz.'),
        ty('', 'Translate', 'I like this shirt. (gefallen)', ['Dieses Hemd gefällt mir.', 'Mir gefällt dieses Hemd.']),
        or('', 'Build the sentence', 'She sent the shoes back.', 'Sie|hat|die Schuhe|zurückgeschickt.', { extra: ['ist'] }),
        or('', 'Build the question', 'Can I help you? (formal)', 'Kann|ich|Ihnen|helfen?', { extra: ['Sie'] }),
        di('', 'Welche Größe brauchen Sie?'),
        di('', 'Haben Sie die Jacke auch in Schwarz?'),
      ],
    },
  ],
};
