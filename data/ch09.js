// Kapitel 9 — Meine Wohnung
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, at, di, sp, vocab, ids, range } from './kit.js';

const W = (a, b) => ids('c9', a, b);

const FLATS = 'A · 1-Zimmer-Apartment, möbliert, 24 qm, direkt an der Uni. Miete 390 €.\nB · 3 Zimmer, 85 qm, Altbau, hell, Balkon, 5 Minuten bis zum Marktplatz, ruhige Straße. Miete 780 €.\nC · 3 Zimmer, 90 qm, Garten, 40 Minuten mit dem Zug in die Stadt. Miete 600 €.\nD · 3 Zimmer, 75 qm, zentral, neben der Disco „Nachtlicht“. Miete 700 €.';

const FORUM = 'A · mia_k: Im Sommer frühstücke ich jeden Tag auf dem Balkon. Ich sitze in der Sonne und lese die Zeitung. Herrlich!\nB · tim2000: Mein Zimmer ist noch wie früher, mit einem kleinen Bett und bunten Bildern. Ich bin sechzehn! Ich spare jetzt für neue Möbel.\nC · fr_ziegler: Ich arbeite oft bis acht. Meine Wohnung sehe ich nur nachts. Das macht mich nicht glücklich.\nD · schlafmaus: Am Samstag stehe ich erst um zwölf auf. Kaffee, Musik, ein Film – alles im Bett!';

const ANZEIGE = 'Rosenweg, Nähe Stadtpark – hell und ruhig\n2-Zimmer-Wohnung, 3. Stock, ca. 62 qm\nWohnzimmer mit Balkon, Bad mit Fenster\nfrei ab 1.10., keine Haustiere\nMiete: 690 € inklusive Nebenkosten\nHausverwaltung Berger, Tel. 0341-55 20 18';

const HOME = 'Yusuf, 24: Ich wohne in einem Hochhaus im neunten Stock. Meine Wohnung hat nur ein Zimmer, aber der Blick auf die Stadt ist toll. Leider ist der Aufzug oft kaputt.\n\nPauline, 21: Ich habe ein Zimmer in einer WG. Es ist klein und etwas dunkel, aber gemütlich. Die Lage ist perfekt: Ich gehe zu Fuß zur Uni.\n\nFamilie Berg: Wir wohnen in einem Reihenhaus mit Garten. Die Kinder können draußen spielen. In die Stadt müssen wir mit dem Auto fahren, das ist nicht so schön.';

const BOAT = 'Nele, 25, wohnt auf einem Hausboot in Hamburg.\n„In der Stadt sind die Mieten sehr hoch. Mein Onkel hatte ein altes Boot und jetzt wohne ich hier, schon seit einem Jahr. Ich habe eine kleine Küche, ein Bett und einen Tisch. Mehr brauche ich nicht. Die Miete ist günstig: 200 Euro im Monat.\nIm Sommer sitze ich abends draußen, und meine Freunde kommen zum Grillen. Im Winter ist es oft kalt und das Wasser ist laut. Dann schlafe ich manchmal bei meiner Schwester. Post bekomme ich im Büro vom Hafen.\nIch arbeite als Köchin und habe nicht viel Freizeit. Aber am Morgen trinke ich Kaffee und sehe die Schiffe. Hier will ich noch lange bleiben!“';

export const ch09 = {
  n: 9,
  title: 'Meine Wohnung',
  goals: 'name rooms and furniture · understand flat adverts · describe a flat · say where things go and where they are · answer an invitation · say what you like and don\'t like · colours · write about your home',
  tracks: [...range('kb', 23, 35), ...range('ub', 19, 23)],

  words: vocab('c9', `
die Wohnung ; die Wohnungen ; flat
der Raum ; die Räume ; room
das Bad ; die Bäder ; bathroom
die Dusche ; die Duschen ; shower
die Toilette ; die Toiletten ; toilet
der Flur ; die Flure ; hallway
die Küche ; die Küchen ; kitchen
das Schlafzimmer ; die Schlafzimmer ; bedroom
das Wohnzimmer ; die Wohnzimmer ; living room
das Kinderzimmer ; die Kinderzimmer ; children's room
das Arbeitszimmer ; die Arbeitszimmer ; study
der Balkon ; die Balkone ; balcony
die Terrasse ; die Terrassen ; terrace, patio
der Garten ; die Gärten ; garden
die Möbel (Pl.) ; furniture
das Gerät ; die Geräte ; appliance, device
die Lampe ; die Lampen ; lamp
das Regal ; die Regale ; shelf
der Schrank ; die Schränke ; cupboard, wardrobe
der Schreibtisch ; die Schreibtische ; desk
der Sessel ; die Sessel ; armchair
das Sofa ; die Sofas ; sofa
der Stuhl ; die Stühle ; chair
der Tisch ; die Tische ; table
der Teppich ; die Teppiche ; carpet, rug
das Bett ; die Betten ; bed
das Bild ; die Bilder ; picture
der Fernseher ; die Fernseher ; television
der Herd ; die Herde ; cooker, stove
die Kaffeemaschine ; die Kaffeemaschinen ; coffee machine
der Kühlschrank ; die Kühlschränke ; fridge
die Spülmaschine ; die Spülmaschinen ; dishwasher
die Waschmaschine ; die Waschmaschinen ; washing machine
die Pflanze ; die Pflanzen ; plant
das Apartment ; die Apartments ; (small) apartment
das Erdgeschoss ; die Erdgeschosse ; ground floor
der Stock (im zweiten Stock) ; floor, storey
die Lage (Sg.) ; location
die Nähe (Sg.) ; vicinity, closeness
das Zentrum ; die Zentren ; centre
zentral ; central
direkt (direkt am Bahnhof) ; right, directly
weit ; far
billig ; cheap
günstig ; good value, cheap
dunkel ; dark
hell ; bright, light
laut ; loud, noisy
elegant ; elegant
die Anzeige ; die Anzeigen ; advert
der Wunsch ; die Wünsche ; wish
die Miete ; die Mieten ; rent
mieten ; to rent
vermieten ; to rent out, let
der Vermieter / die Vermieterin ; die Vermieter / die Vermieterinnen ; landlord / landlady
besichtigen ; to view, visit
der Vertrag ; die Verträge ; contract
unterschreiben ; to sign
packen ; to pack
ziehen (in eine Wohnung ziehen) ; to move (into a flat)
um·ziehen (er zieht um) ; to move house
der Umzug ; die Umzüge ; move (house)
stellen (Ich stelle den Schrank ins Bad.) ; to put, place (upright)
schließen ; to close
das Licht ; die Lichter ; light
die Tür ; die Türen ; door
die Feier ; die Feiern ; party, celebration
der Glückwunsch ; die Glückwünsche ; congratulations
bald ; soon
hinter ; behind
neben ; next to
über ; above, over
unter ; under
zwischen ; between
genau ; exactly
gemütlich ; cosy
aus·sehen (Das sieht schön aus.) ; to look (nice …)
hässlich ; ugly
besonders ; especially
nicht mehr ; not any more
positiv / negativ ; positive / negative
blau ; blue
braun ; brown
gelb ; yellow
grau ; grey
grün ; green
lila ; purple
orange ; orange
rot ; red
schwarz ; black
weiß ; white
das Hochhaus ; die Hochhäuser ; high-rise building
die WG (Wohngemeinschaft) ; die WGs ; shared flat
das Reihenhaus ; die Reihenhäuser ; terraced house
die Treppe ; die Treppen ; stairs
die Decke ; die Decken ; ceiling; blanket
das Holz ; die Hölzer ; wood
der Blick (der Blick aus dem Fenster) ; die Blicke ; view
oben ; upstairs, at the top
die Blume ; die Blumen ; flower
der Baum ; die Bäume ; tree
das Heft ; die Hefte ; exercise book
jung ; young
zufrieden ; satisfied, content
nie ; never
ein paar (ein paar Jahre) ; a few
zurzeit ; at the moment
`),

  grammar: [
    { title: 'sein + adjective: nicht, sehr, zu', html: `
      Die Wohnung ist <b>teuer</b>. (expensive)<br>Die Wohnung ist <b>nicht billig</b>. (not cheap)<br>
      Die Wohnung ist <b>sehr teuer</b>. (very expensive)<br>Die Wohnung ist <b>zu teuer</b>. (too expensive – I don't want it)<br><br>
      After <b>sein</b> the adjective has <b>no ending</b>: <i>Die Zimmer sind hell.</i>` },
    { title: 'Two-way prepositions: Wohin? or Wo?', html: `
      <b>in, an, auf, neben, hinter, vor, über, unter, zwischen</b> take two cases:<br>
      <table><tr><th></th><th>Wohin? → Akkusativ</th><th>Wo? • Dativ</th></tr>
      <tr><td>der Flur</td><td>in <b>den</b> Flur</td><td><b>im</b> Flur</td></tr>
      <tr><td>das Bad</td><td><b>ins</b> Bad</td><td><b>im</b> Bad</td></tr>
      <tr><td>die Küche</td><td>in <b>die</b> Küche</td><td>in <b>der</b> Küche</td></tr>
      <tr><td>die Regale (Pl.)</td><td>in <b>die</b> Regale</td><td>in <b>den</b> Regale<b>n</b></td></tr></table>
      <b>stellen</b> = movement: <i>Ich stelle den Stuhl <b>in die</b> Küche.</i><br>
      <b>stehen / sein</b> = position: <i>Der Stuhl steht <b>in der</b> Küche.</i><br>
      Short forms: in + das = <b>ins</b>, in + dem = <b>im</b>, an + dem = <b>am</b>.` },
    { title: 'Where exactly?', html: `
      <table><tr><td><b>auf</b> dem Tisch</td><td>on</td><td><b>unter</b> dem Tisch</td><td>under</td></tr>
      <tr><td><b>über</b> dem Sofa</td><td>above</td><td><b>neben</b> dem Bett</td><td>next to</td></tr>
      <tr><td><b>vor</b> dem Fenster</td><td>in front of</td><td><b>hinter</b> der Tür</td><td>behind</td></tr>
      <tr><td><b>an</b> der Wand</td><td>on (vertical), at</td><td><b>zwischen</b> dem Bett und dem Schrank</td><td>between</td></tr></table>
      A picture hangs <b>an</b> der Wand, a cup stands <b>auf</b> dem Tisch.` },
    { title: 'Answering an invitation', html: `
      <table><tr><th>You can come</th><th>You can't come</th></tr>
      <tr><td>Vielen Dank für die Einladung!</td><td>Danke für die Einladung.</td></tr>
      <tr><td>Ich komme sehr gern.</td><td>Ich kann leider nicht kommen.</td></tr>
      <tr><td>Ich freue mich auf die Feier.</td><td>Ich muss am Samstag arbeiten.</td></tr>
      <tr><td>Kann ich etwas mitbringen?</td><td>Hoffentlich sehen wir uns bald.</td></tr></table>` },
    { title: 'Likes and dislikes', html: `
      ☺ Das Wohnzimmer ist <b>echt / wirklich / total / ganz</b> schön. · Das sieht toll aus.<br>
      ☹ Ich finde die Lampe hässlich. · Ich mag das Bild nicht besonders. · Der Tisch ist nicht mehr schön.` },
    { title: 'Long and short e', html: `
      <b>eh</b> and <b>ee</b> are always long: <i>sehr, mehr, Idee, Tee</i>.<br>
      <b>e</b> alone can be long (<i>Regal, reden</i>) or short (<i>Bett, hell</i>). Before a double consonant it is short.` },
  ],

  lessons: [
    {
      id: 'c9-l1', title: 'Möbel und Zimmer', sub: 'Rooms, furniture, favourite places', book: 'KB S. 100–101 · ÜB S. 110–111', words: W(1, 34),
      items: [
        ma('KB 1a', 'Which room? (one possibility)', [['der Herd', 'die Küche'], ['das Bett', 'das Schlafzimmer'], ['die Dusche', 'das Bad'], ['das Sofa', 'das Wohnzimmer'], ['der Schreibtisch', 'das Arbeitszimmer']]),
        mc('KB 1a', 'Which appliance does NOT belong in the kitchen?', '', ['der Fernseher', 'die Spülmaschine', 'der Kühlschrank', 'die Kaffeemaschine']),
        mc('KB 1b', 'You move into a flat and want something green in the living room. What do you need?', '', ['Pflanzen', 'Stühle', 'Regale']),
        au('kb/2-23', 'KB 2a', 'Person 1 (journalist): which room is it?', ['das Arbeitszimmer', 'das Wohnzimmer', 'die Küche']),
        au('kb/2-23', 'KB 2a', 'Person 2 (teacher): which room is it?', ['die Küche', 'das Schlafzimmer', 'der Balkon']),
        au('kb/2-23', 'KB 2a', 'Person 3 (student): which room is it?', ['das Wohnzimmer', 'das Bad', 'das Arbeitszimmer']),
        au('kb/2-23', 'KB 2a', 'Person 4 (IT specialist): which place is it?', ['der Balkon', 'der Flur', 'die Küche']),
        or('KB 2b', 'Your favourite room (example)', 'My favourite room is the kitchen.', 'Mein|Lieblingszimmer|ist|die Küche.', { extra: ['der Küche.'] }),
        ma('ÜB 1a', 'Match', [['bookshelf', 'das Regal'], ['rug', 'der Teppich'], ['armchair', 'der Sessel'], ['cupboard', 'der Schrank'], ['washing machine', 'die Waschmaschine']]),
        ma('ÜB 1a', 'Match', [['chair', 'der Stuhl'], ['lamp', 'die Lampe'], ['table', 'der Tisch'], ['picture', 'das Bild'], ['dishwasher', 'die Spülmaschine']]),
        ty('ÜB 1b', 'Article and plural', 'Stuhl', 'der Stuhl, die Stühle'),
        ty('ÜB 1b', 'Article and plural', 'Bett', 'das Bett, die Betten'),
        ty('ÜB 1b', 'Article and plural', 'Schrank', 'der Schrank, die Schränke'),
        ty('ÜB 1b', 'Article and plural', 'Lampe', 'die Lampe, die Lampen'),
        ty('ÜB 1c', 'Which room is it? (with article)', 'Here you sleep. There is a big bed.', ['das Schlafzimmer', 'Schlafzimmer']),
        ty('ÜB 1c', 'Which room is it? (with article)', 'Here you cook.', ['die Küche', 'Küche']),
        mc('ÜB 2', 'Who is this? "Die Person liegt am Tag gern im Bett."', FORUM, ['D', 'A', 'B', 'C']),
        mc('ÜB 2', 'Who is this? "Die Person möchte neue Möbel kaufen."', FORUM, ['B', 'A', 'C', 'D']),
        mc('ÜB 2', 'Who is this? "Die Person ist wenig zu Hause und nicht zufrieden."', FORUM, ['C', 'A', 'B', 'D']),
      ],
    },
    {
      id: 'c9-l2', title: 'Die Wohnungssuche', sub: 'Adverts · zu teuer, sehr ruhig', book: 'KB S. 102 · ÜB S. 111–112', words: W(35, 52),
      items: [
        T('sehr, zu, nicht', 'Die Wohnung ist <b>sehr</b> teuer. = very expensive<br>Die Wohnung ist <b>zu</b> teuer. = too expensive, we can\'t take it<br>Die Wohnung ist <b>nicht</b> billig. = not cheap<br><br>Opposites: ruhig ↔ laut · klein ↔ groß · hell ↔ dunkel · teuer ↔ billig/günstig'),
        mc('KB 3a', 'Read the message. What are they looking for?', 'Hallo zusammen,\nwir suchen eine Wohnung: 3 Zimmer, ca. 80 qm, höchstens 800 Euro. Die Wohnung soll im Zentrum sein, ruhig und hell. Ein Balkon ist super!\nLiebe Grüße, Mina und Jonas', ['a quiet flat in the centre for up to 800 €', 'a house with a garden outside the city', 'a flat with 80 m² for more than 800 €']),
        cl('KB 3b', 'Complete the note (same message: 3 Zimmer, ca. 80 qm, höchstens 800 Euro, im Zentrum)', 'Zimmer: ___ · Größe: ___ qm · Miete maximal: ___ Euro', '3, 80, 800'),
        au('kb/2-24', 'KB 3c', 'Which flat are Carla and Alex talking about?', ['an elegant one on the 6th floor with a balcony', 'a small one near the university', 'a quiet one with a terrace']),
        au('kb/2-24', 'KB 3c', 'Why does it not suit them?', ['It is too expensive.', 'It is too small.', 'It has no lift.']),
        mc('KB 3d', 'Mina and Jonas want 3 rooms, central, quiet, up to 800 €. Which flat fits?', FLATS, ['B', 'A', 'C', 'D']),
        mc('KB 3d', 'Why does flat D not fit?', FLATS, ['Sie ist zu laut.', 'Sie ist zu klein.', 'Sie ist nicht zentral.']),
        ma('KB 3d', 'Opposites', [['ruhig', 'laut'], ['hell', 'dunkel'], ['groß', 'klein'], ['teuer', 'billig']]),
        cl('ÜB 3a', 'hell, klein, billig or ruhig?', 'Meine Wohnung kostet nur 300 €, das ist ___. Sie hat große Fenster und ist sehr ___.', 'billig, hell'),
        cl('ÜB 3a', 'hell, klein, billig or ruhig?', 'Das Bad ist leider ___, nur drei Quadratmeter. Aber es gibt keine Autos in der Straße, es ist ___.', 'klein, ruhig'),
        ty('ÜB 3b', 'Read the advert: Wie groß ist die Wohnung?', ANZEIGE, ['[ca. |circa |ungefähr |]62 [qm|Quadratmeter|m²]', '62']),
        ty('ÜB 3b', 'Read the advert: Was kostet die Wohnung?', ANZEIGE, ['690[ €| Euro|]']),
        mc('ÜB 3b', 'Read the advert: Wo ist die Wohnung?', ANZEIGE, ['in der Nähe vom Park', 'im Erdgeschoss am Bahnhof', 'im 2. Stock am Marktplatz']),
        mc('ÜB 3c', 'Which flat fits?', 'Herr Sahin hat einen Hund und sucht zwei Zimmer mit Garten bis 700 €.\n\nA · 2 Zimmer, Garten, 650 €, Tiere willkommen\nB · 2 Zimmer, Balkon, 620 €, keine Haustiere', ['Wohnung A', 'Wohnung B']),
        ty('ÜB 3c', 'Why does flat B not fit? Write one sentence', 'Write: The flat has no garden.', '[Die Wohnung|Wohnung B|Sie] hat keinen Garten.'),
        ty('ÜB 3d', 'Write an advert: one line', 'Write: Student (female) is looking for a room in a shared flat.', 'Studentin sucht [ein |]Zimmer in [einer |]WG.'),
        sp('', 'Say it out loud', 'Die Wohnung ist schön, aber leider zu teuer.'),
      ],
    },
    {
      id: 'c9-l3', title: 'Die neue Wohnung', sub: 'Wohin? in + accusative · invitations', book: 'KB S. 103 · ÜB S. 112–114', words: W(53, 69),
      items: [
        T('Wohin? → in + Akkusativ', `<i>Wohin stellen wir den Stuhl?</i><br>
          <table><tr><td>der Flur</td><td>in <b>den</b> Flur</td></tr><tr><td>das Bad</td><td><b>ins</b> Bad (in das)</td></tr>
          <tr><td>die Küche</td><td>in <b>die</b> Küche</td></tr><tr><td>die Regale</td><td>in <b>die</b> Regale</td></tr></table>`),
        au('kb/2-25', 'KB 4a', 'Where does Carla want to put the computer?', ['in die Küche', 'ins Arbeitszimmer', 'ins Schlafzimmer']),
        au('kb/2-25', 'KB 4a', 'Where does Alex want to put the television?', ['ins Wohnzimmer', 'ins Schlafzimmer', 'in den Flur']),
        au('kb/2-25', 'KB 4a', 'Where does Alex need the lamp?', ['im Schlafzimmer', 'im Wohnzimmer', 'im Arbeitszimmer']),
        au('kb/2-25', 'KB 4a', 'Where does Carla want to put the fridge?', ['in den Flur', 'in die Küche', 'ins Bad']),
        ty('KB 4b', 'Where do you put it? (ich, stellen)', 'der Herd → die Küche', 'Ich stelle den Herd in die Küche.'),
        ty('KB 4b', 'Where do you put it? (ich, stellen)', 'das Regal → das Wohnzimmer', 'Ich stelle das Regal [ins|in das] Wohnzimmer.'),
        mc('KB 5a', 'Read the invitation. Which information is missing?', 'Liebe Freunde,\nunser Umzug ist fertig! Das feiern wir am Freitag in der neuen Wohnung in der Gartenstraße 8. Kommt alle und bringt gute Laune mit!\nMina und Jonas', ['die Uhrzeit', 'der Tag', 'die Adresse']),
        au('kb/2-26', 'KB 5b', 'On which date is Carla and Alex\'s party?', ['3 June', '13 June', '3 July']),
        at('kb/2-26', 'KB 5b', 'What time does it start? (00:00)', ['19[:00|.00|] [Uhr|]', '19:00', 'um 19 Uhr'], '00:00'),
        or('KB 5c', 'Write an answer: put it in order (you can come)', '', 'Liebe Mina, lieber Jonas,|vielen Dank für die Einladung.|Ich freue mich auf die Feier und komme gern.|Kann ich etwas mitbringen?|Viele Grüße|Lea'),
        ty('KB 5c', 'You can\'t come. Write one sentence', 'Write: Unfortunately I can\'t come.', ['Ich kann leider nicht kommen.', 'Leider kann ich nicht kommen.']),
        au('ub/2-19', 'ÜB 4a', 'Kira and Daniela: which of these do they NOT talk about?', ['der Teppich', 'der Schrank', 'die Waschmaschine', 'das Sofa']),
        au('ub/2-19', 'ÜB 4b', 'Where does the washing machine go?', ['ins Bad', 'in die Küche', 'in den Flur']),
        au('ub/2-19', 'ÜB 4b', 'Where do the shelves go?', ['in den Flur', 'ins Wohnzimmer', 'in die Küche']),
        au('ub/2-19', 'ÜB 4b', 'Where does the big table go?', ['in die Küche', 'ins Wohnzimmer', 'ins Schlafzimmer']),
        mc('ÜB 4c', 'Which form is right?', 'Wir stellen den Sessel ___ Wohnzimmer.', ['ins', 'in den', 'in die']),
        mc('ÜB 4c', 'Which form is right?', 'Den Spiegel hängen wir ___ Flur.', ['in den', 'ins', 'in die']),
        mc('ÜB 4c', 'Which form is right?', 'Die Betten stellen sie ___ zwei Schlafzimmer.', ['in die', 'ins', 'in den'], 'Plural: in die'),
        or('ÜB 4d', 'Build the sentence', 'We put the fridge in the kitchen.', 'Wir|stellen|den Kühlschrank|in die|Küche.', { extra: ['in der'] }),
        ty('ÜB 4e', 'Dice: ich + stellen', 'die Lampe + der Flur', 'Ich stelle die Lampe in den Flur.'),
        ty('ÜB 4e', 'Dice: ich + stellen', 'der Schrank + das Bad', 'Ich stelle den Schrank [ins|in das] Bad.'),
        ma('ÜB 4f', 'The move: what goes together?', [['die Wohnung', 'besichtigen'], ['den Vertrag', 'unterschreiben'], ['die Kisten', 'packen'], ['das Licht', 'ausmachen']]),
        ty('ÜB 4f', 'Describe the picture', 'Write: They sign the contract.', 'Sie unterschreiben den Vertrag.'),
        au('ub/2-20', 'ÜB 5a', 'Who can NOT come to the party?', ['Georg', 'Jessica', 'Sven', 'Carla\'s mother']),
        au('ub/2-20', 'ÜB 5a', 'How long will Carla\'s mother stay?', ['not long', 'the whole night', 'until Sunday']),
        or('ÜB 5b', 'Put the message in order (Ella can\'t come)', '', 'Hallo Mina und Jonas,|danke für eure Einladung.|Am Freitag muss ich leider arbeiten und kann nicht kommen.|Vielleicht besuche ich euch am Sonntag?|Feiert schön!|Ella'),
      ],
    },
    {
      id: 'c9-l4', title: 'Alles fertig', sub: 'Wo? prepositions + dative', book: 'KB S. 104 · ÜB S. 114–115', words: W(70, 75),
      items: [
        T('Wo? • Dativ', `<table><tr><td>der Flur</td><td><b>im</b> Flur</td></tr><tr><td>das Bad</td><td><b>im</b> Bad</td></tr>
          <tr><td>die Küche</td><td>in <b>der</b> Küche</td></tr><tr><td>die Regale</td><td>in <b>den</b> Regale<b>n</b></td></tr></table>
          Also with <b>an, auf, hinter, neben, über, unter, vor, zwischen</b>:<br><i>Das Bild hängt über <b>dem</b> Sofa. Die Tasche liegt unter <b>der</b> Lampe.</i>`),
        cl('KB 6a', 'Where is it?', 'Der Kühlschrank steht ___ Küche.', 'in der'),
        cl('KB 6a', 'Where is it?', 'Das Fahrrad steht ___ Flur.', 'im'),
        ma('KB 6b', 'Prepositions', [['on (the table)', 'auf'], ['under', 'unter'], ['between', 'zwischen'], ['behind', 'hinter'], ['next to', 'neben']]),
        ty('KB 6b', 'Where exactly?', 'The picture is above the sofa. → Das Bild ist …', '[Das Bild |][ist |hängt |]über dem Sofa.'),
        ty('KB 6b', 'Where exactly?', 'The dog is in front of the door. → Der Hund ist …', '[Der Hund |][ist |liegt |sitzt |]vor der Tür.'),
        ty('KB 6c', 'In your room (example)', 'Write: The desk is (stehen) next to the window.', '[Der|Mein] Schreibtisch [steht|ist] neben dem Fenster.'),
        cl('ÜB 6a', 'Where is the key? Write the preposition', 'It is lying on top. → Der Schlüssel liegt ___ dem Schrank.', 'auf'),
        cl('ÜB 6a', 'Where is the key? Write the preposition', 'It is hanging on the wall. → Der Schlüssel hängt ___ der Wand.', 'an'),
        cl('ÜB 6a', 'Where is the key? Write the preposition', 'One cupboard left, one cupboard right. → Der Schlüssel liegt ___ den Schränken.', 'zwischen'),
        cl('ÜB 6a', 'Where is the key? Write the preposition', 'You can\'t see it from the front. → Der Schlüssel liegt ___ dem Schrank.', 'hinter'),
        au('ub/2-21', 'ÜB 6b', 'Where is the cutlery (das Besteck)?', ['auf dem Tisch', 'neben dem Kühlschrank', 'im Schrank']),
        au('ub/2-21', 'ÜB 6b', 'Where are the glasses?', ['über den Tassen', 'unter den Büchern', 'auf dem Tisch']),
        au('ub/2-21', 'ÜB 6b', 'Where is the bottle?', ['hinter dem Sofa', 'neben dem Kühlschrank', 'unter dem Tisch']),
        au('ub/2-21', 'ÜB 6b', 'Where are the serviettes?', ['unter den Büchern', 'über den Tassen', 'hinter dem Sofa']),
        ty('ÜB 6c', 'Answer the question', 'Wo ist die Katze? (unter – der Tisch)', '[Die Katze ist |Sie ist |Die Katze liegt |]unter dem Tisch.'),
        ty('ÜB 6c', 'Answer the question', 'Wo ist die Lampe? (neben – das Bett)', '[Die Lampe ist |Sie ist |Die Lampe steht |Sie steht |]neben dem Bett.'),
        ty('ÜB 6c', 'Answer the question', 'Wo sind die Poster? (an – die Wand)', '[Die Poster sind |Sie sind |Die Poster hängen |Sie hängen |]an der Wand.'),
        mc('ÜB 6d', 'Your partner describes the picture. What do you draw?', '„Das Handy liegt auf dem Stuhl, und die Flasche steht unter dem Tisch.“', ['a phone on the chair, a bottle under the table', 'a phone under the chair, a bottle on the table', 'a phone next to the chair, a bottle behind the table']),
        mc('', 'Wohin or wo?', 'Ich stelle die Blumen ___ Tisch.', ['auf den', 'auf dem', 'auf der'], 'stellen → Wohin? → accusative'),
        mc('', 'Wohin or wo?', 'Die Blumen stehen ___ Tisch.', ['auf dem', 'auf den', 'auf das'], 'stehen → Wo? → dative'),
      ],
    },
    {
      id: 'c9-l5', title: 'Wie findest du das?', sub: 'Likes, dislikes and colours', book: 'KB S. 105 · ÜB S. 116–117', words: W(76, 91),
      items: [
        T('Schön oder hässlich?', '☺ Das ist <b>ganz</b> toll. · Ich finde das <b>echt</b> super. · Das sieht <b>total</b> gut aus.<br>☹ Ich finde das hässlich. · Ich mag das nicht besonders. · Das ist nicht mehr schön.'),
        au('kb/2-27', 'KB 7a', 'Who thinks the kitchen lamp is ugly?', ['Carla', 'Vanessa', 'Alex']),
        au('kb/2-27', 'KB 7a', 'What does Carla think of the picture above the television?', ['She doesn\'t like it much.', 'She loves it.', 'She painted it herself.']),
        au('kb/2-27', 'KB 7a', 'What is wrong with the table on the terrace?', ['It is old and broken.', 'It is too big.', 'It was too expensive.']),
        au('kb/2-28', 'KB 7', 'Gut gesagt: which sentence do you hear second?', ['Ich finde das echt super!', 'Das ist ganz toll!', 'Das sieht total gut aus!']),
        mc('KB 7b', 'Positive or negative?', '„Den Teppich mag ich nicht besonders.“', ['negativ', 'positiv']),
        mc('KB 7b', 'Positive or negative?', '„Die Küche sieht richtig gemütlich aus!“', ['positiv', 'negativ']),
        ma('KB 9a', 'Colours', [['black', 'schwarz'], ['white', 'weiß'], ['red', 'rot'], ['blue', 'blau'], ['green', 'grün']]),
        ma('KB 9a', 'Colours', [['yellow', 'gelb'], ['brown', 'braun'], ['grey', 'grau'], ['purple', 'lila'], ['orange', 'orange']]),
        or('KB 9b', 'Compare languages', '"Red" is called "rosso" in Italian.', '„Rot“|heißt|auf Italienisch|„rosso“.'),
        ty('KB 9c', 'Your opinion (example)', 'Write: I find the armchair really beautiful. (total)', 'Ich finde den Sessel [total|echt|wirklich|sehr] schön.'),
        mc('ÜB 7a', 'Which sentence in this e-mail is negative?', '1 Meine neue Wohnung ist hell und zentral.\n2 Der Balkon ist wirklich schön.\n3 Aber mein altes Sofa ist kaputt und total hässlich.', ['3', '1', '2']),
        mc('ÜB 7b', 'A friend asks: "Soll ich das Sofa kaufen?" Who likes it?', 'Ali: Die Farbe ist toll, das passt genau!\nBea: Bequem, aber ich finde es nicht schön.\nCem: Viel zu groß für dein Zimmer.', ['Ali', 'Bea', 'Cem']),
        ty('ÜB 7c', 'Write a comment', 'Write: The sofa is beautiful, but too small.', 'Das Sofa ist schön, aber [es ist |]zu klein.'),
        ty('ÜB 9a', 'Which colour? Sort the letters', 'L A U B', 'blau'),
        ty('ÜB 9a', 'Which colour? Sort the letters', 'R C H Z A W S', 'schwarz'),
        ty('ÜB 9a', 'Which colour? Sort the letters', 'N Ü R G', 'grün'),
        au('ub/2-23', 'ÜB 9b', 'Person 1: which colour is the armchair?', ['grün', 'blau', 'schwarz']),
        au('ub/2-23', 'ÜB 9b', 'Person 2: which colour is the armchair?', ['blau', 'grün', 'braun']),
        au('ub/2-23', 'ÜB 9b', 'Person 3: which colour is the table?', ['braun', 'weiß', 'schwarz']),
        ty('ÜB 9c', 'Describe your room', 'Write: The cupboard is white and the chairs are red.', 'Der Schrank ist weiß und die Stühle sind rot.'),
        sp('', 'Say it out loud', 'Die Lampe sieht total schön aus. Das finde ich echt super!'),
      ],
    },
    {
      id: 'c9-l6', title: 'Langes und kurzes e', sub: 'Pronunciation', book: 'KB S. 105 · ÜB S. 116',
      items: [
        T('eh, ee, e', '<b>eh</b> and <b>ee</b>: always long – <i>sehr, Idee</i><br><b>e</b> alone: long (<i>Regal</i>) or short (<i>Bett</i>)<br>Before two consonants the e is usually short: <i>hell, Zentrum</i>.'),
        au('kb/2-29', 'KB 8a', 'Word 3 (hell): long or short e?', ['short', 'long']),
        au('kb/2-29', 'KB 8a', 'Word 4 (sehr): long or short e?', ['long', 'short']),
        au('kb/2-29', 'KB 8a', 'Word 6 (Regal): long or short e?', ['long', 'short']),
        au('kb/2-29', 'KB 8a', 'Word 11 (Zentrum): long or short e?', ['short', 'long']),
        mc('KB 8b', 'The rule: eh and ee are …', '', ['always long', 'always short', 'long or short']),
        mc('KB 8b', 'The rule: e alone is …', '', ['long or short', 'always long', 'always short']),
        au('kb/2-30', 'KB 8c', 'Listen. Where is the armchair?', ['in front of the window', 'next to the shelf', 'in the kitchen']),
        sp('KB 8c', 'Say the sentence', 'Der Tee steht neben dem Bett.'),
        au('ub/2-22', 'ÜB 8a', 'Name 1: what do you hear?', ['Frau Keller', 'Frau Kehler']),
        au('ub/2-22', 'ÜB 8a', 'Name 3: what do you hear?', ['Herr Dreese', 'Herr Dresse']),
        au('ub/2-22', 'ÜB 8a', 'Name 6: what do you hear?', ['Herr Heese', 'Herr Hesse']),
        di('ÜB 8b', 'Herr Keller', ['Keller']),
        sp('ÜB 8b', 'Say the names', 'Frau Seeler, Herr Hesse, Frau Kehler'),
      ],
    },
    {
      id: 'c9-l7', title: 'Wer wohnt denn da?', sub: 'Types of homes · writing about your home', book: 'KB S. 106–107 · ÜB S. 117–118', words: W(92, 107),
      items: [
        ma('KB 10a', 'Which heading fits the photo?', [['a tower block', 'Im Hochhaus: ganz oben!'], ['houses side by side', 'Reihenhaus mit Garten'], ['one huge room', 'Das Loft: ein Raum für alles'], ['an old house with wooden beams', 'Das Fachwerkhaus: alt und klein']]),
        au('kb/2-31', 'KB 10b', 'High-rise: what is the disadvantage?', ['You don\'t know the neighbours.', 'The rooms are dark.', 'The rent is high.']),
        au('kb/2-32', 'KB 10b', 'Loft: what is the disadvantage?', ['It is often cold in winter.', 'The room is too small.', 'It is loud.']),
        au('kb/2-33', 'KB 10b', 'Terraced house: what is the advantage?', ['The children can play in the garden.', 'You are always alone.', 'Every house looks different.']),
        au('kb/2-34', 'KB 10b', 'Old building: what is missing?', ['ein Aufzug', 'eine Treppe', 'hohe Decken']),
        au('kb/2-35', 'KB 10b', 'Half-timbered house: how old is it?', ['over 200 years', 'over 100 years', 'about 20 years']),
        ty('KB 10c', 'Your opinion (example)', 'Write: I would like to live in a loft. (möchte)', 'Ich möchte [gern |]in einem Loft [wohnen|leben].'),
        mc('KB 11a', 'Who lives near the university?', HOME, ['Pauline', 'Yusuf', 'Familie Berg']),
        mc('KB 11a', 'What is Yusuf\'s problem?', HOME, ['Der Aufzug ist oft kaputt.', 'Die Lage ist schlecht.', 'Die Wohnung ist zu dunkel.']),
        cl('KB 11b', 'Useful phrases for your own text', 'Meine Wohnung ist schön, ___ klein. Die ___ ist gut: nur fünf Minuten bis zum Zentrum.', 'aber, Lage'),
        ty('KB 11c', 'Write about a home', 'Write: My flat has two rooms and a balcony.', 'Meine Wohnung hat zwei Zimmer und einen Balkon.'),
        ty('KB 11c', 'Write about a home', 'Write: The kitchen is small but bright.', 'Die Küche ist klein, aber [sie ist |]hell.'),
        ty('KB 12', 'How do people live in your country? (example)', 'Write: Many people live in high-rise buildings.', 'Viele [Leute|Menschen] [wohnen|leben] in Hochhäusern.', 'in + dative plural: Hochhäusern'),
        ty('ÜB 10a', 'Which word? (with article)', 'Viele Stockwerke, ein Aufzug und ein toller Blick:', ['das Hochhaus', 'Hochhaus']),
        ty('ÜB 10a', 'Which word? (with article)', 'Links ein Haus, rechts ein Haus, und alle sehen gleich aus:', ['das Reihenhaus', 'Reihenhaus']),
        mc('ÜB 10b', 'Which sentence is normally a disadvantage (ein Nachteil)?', '', ['Man hört die Nachbarn.', 'Die Fenster sind groß.', 'Die Zimmer sind hell.']),
        or('ÜB 11', 'How does Dana live?', 'Her flat has three rooms and a terrace.', 'Ihre Wohnung|hat|drei Zimmer|und|eine Terrasse.', { extra: ['Seine Wohnung'] }),
        mc('ÜB 12a', 'What does Nele NOT talk about?', BOAT, ['Sport', 'Geld', 'Freunde', 'Wohnen']),
        rf('ÜB 12b', `${BOAT}\n\nNele wohnt seit einem Jahr auf dem Boot.`, true),
        rf('ÜB 12b', `${BOAT}\n\nNele zahlt keine Miete.`, false, 'She pays 200 € a month.'),
        rf('ÜB 12b', `${BOAT}\n\nIm Winter ist Nele nicht immer auf dem Boot.`, true),
        rf('ÜB 12b', `${BOAT}\n\nNele möchte bald umziehen.`, false, '"Hier will ich noch lange bleiben!"'),
      ],
    },
    {
      id: 'c9-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 119)', book: 'ÜB S. 119',
      items: [
        ty('ÜB R1', 'Plan the furniture: make a suggestion', 'Write: We put the table in front of the window. (stellen)', 'Wir stellen den Tisch vor das Fenster.', 'stellen → Wohin? → accusative'),
        ty('ÜB R1', 'Plan the furniture: agree on the result', 'Write: The sofa is (stehen) next to the door.', 'Das Sofa [steht|ist] neben der Tür.'),
        mc('ÜB R2', 'Read the invitation. What should you bring?', 'Liebe Freunde,\nich feiere am 12.5. ab 19 Uhr in meiner neuen Wohnung, Seestraße 5. Getränke habe ich, bitte bringt etwas zum Essen mit. Antwortet bitte bis zum 10.5.!\nViele Grüße, Tarek', ['food', 'drinks', 'chairs']),
        ty('ÜB R2', 'Answer Tarek', 'Write: Thank you very much for the invitation. I\'ll bring a salad.', '[Vielen|Herzlichen] Dank für die Einladung. Ich bringe einen Salat mit.'),
        ty('ÜB R3', 'Name the colours', 'Write: My bed is brown and my desk is black.', 'Mein Bett ist braun und mein Schreibtisch ist schwarz.'),
      ],
    },
    {
      id: 'c9-test', kind: 'test', title: 'Kapiteltest 9', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Choose', 'Wohin kommt der Herd? – ___ Küche.', ['In die', 'In der', 'Ins']),
        mc('', 'Choose', 'Wo ist Papa? – ___ Bad.', ['Im', 'Ins', 'In den']),
        mc('', 'Choose', 'Das Bild hängt ___ Wand.', ['an der', 'an die', 'auf der']),
        mc('', 'Choose', 'Die Katze schläft ___ Sofa.', ['unter dem', 'unter den', 'unter der']),
        mc('', 'Choose', 'Stell den Stuhl bitte neben ___ Tisch!', ['den', 'dem', 'der'], 'stellen → Wohin? → accusative'),
        mc('', 'Choose', 'Die Bücher stehen in den ___.', ['Regalen', 'Regale', 'Regal']),
        mc('', 'What is the opposite of hell?', '', ['dunkel', 'laut', 'weit']),
        mc('', 'We have 700 €. The flat costs 900 €. It is …', '', ['zu teuer', 'sehr günstig', 'nicht teuer']),
        mc('', 'What do you do with a contract?', '', ['unterschreiben', 'besichtigen', 'packen']),
        mc('', 'Which answer means "I can\'t come"?', '', ['Es tut mir leid, ich habe am Samstag keine Zeit.', 'Ich freue mich schon auf Samstag.', 'Kann ich einen Kuchen mitbringen?']),
        mc('', 'Read and answer', '2-Zimmer-Wohnung, 55 qm, Erdgeschoss mit Terrasse, ruhig, 20 Minuten bis zum Zentrum, 580 €\n\nWas ist richtig?', ['Die Wohnung hat eine Terrasse.', 'Die Wohnung ist im Zentrum.', 'Die Wohnung ist im ersten Stock.']),
        cl('', 'Complete', 'Der Teppich liegt ___ Wohnzimmer. (in + das)', 'im'),
        cl('', 'Complete', 'Wir stellen das Regal ___ Arbeitszimmer. (in + das)', ['ins', 'in das']),
        cl('', 'Complete', 'Der Sessel steht zwischen dem Sofa und ___ Lampe.', 'der'),
        cl('', 'Complete', 'Wir ziehen am Samstag ___. Kannst du uns helfen? (umziehen)', 'um'),
        ty('', 'Plural (with die)', 'der Stuhl', 'die Stühle'),
        ty('', 'Plural (with die)', 'das Haus', 'die Häuser'),
        ty('', 'Which colour? Milk is …', '', 'weiß'),
        ty('', 'Translate', 'The kitchen is too small.', 'Die Küche ist zu klein.'),
        ty('', 'Translate', 'The key is on the table.', 'Der Schlüssel [ist|liegt] auf dem Tisch.'),
        or('', 'Build the sentence', 'The lamp is next to the bed.', 'Die Lampe|steht|neben|dem|Bett.', { extra: ['das'] }),
        or('', 'Build the question', 'Where do we put the cupboard?', 'Wohin|stellen|wir|den Schrank?', { extra: ['Wo'] }),
        di('', 'Die Wohnung ist hell und ruhig.'),
        di('', 'Der Schreibtisch steht vor dem Fenster.'),
      ],
    },
  ],
};
