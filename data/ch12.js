// Kapitel 12 — Ab in den Urlaub!
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, at, di, sp, vocab, ids, range } from './kit.js';

const W = (a, b) => ids('c12', a, b);

const GRUESSE = 'A · Hallo Jan, wir sind seit drei Tagen im Schnee. Am Vormittag fahren wir Ski, am Nachmittag trinken wir heiße Schokolade. Viele Grüße, Mona\n\nB · Liebe Eltern, unser Zelt steht direkt am See. Leider regnet es, und mein Schlafsack ist nass! Euer Timo\n\nC · Hi Sara, gestern Museum, heute Oper, morgen Stadtführung: In Wien wird es nie langweilig! LG Ute';

const KARTE = 'Liebe Oma, lieber Opa,\n\nin Bern ist es wunderschön, denn die Altstadt ist sehr alt und es gibt viele kleine Läden. Gestern haben wir das Münster besichtigt und Käsefondue gegessen. Morgen fahren wir mit dem Zug in die Berge.\n\nBis bald und viele Grüße\nEure Lena und Euer Max';

const REISE_A = 'Nora_unterwegs: Im Mai war ich mit meinem Bruder in Prag. Unsere Pension war klein, aber sehr sauber. Am zweiten Tag haben wir einen langen Spaziergang gemacht. Um 22 Uhr waren wir müde und wollten zurück, aber wir hatten den Namen von der Pension vergessen! Mein Handy war im Zimmer. Zum Glück hat uns eine Verkäuferin geholfen: Sie hat im Internet gesucht und die Pension gefunden.';
const REISE_B = 'Radfan_Kai: Letzten Sommer bin ich mit zwei Freunden eine Woche an der Donau Rad gefahren, von Passau nach Wien. Jeden Tag sind wir nach dem Frühstück losgefahren. In Linz haben wir meine Tante besucht. Nach sieben Tagen sind wir mit dem Zug nach Hause gefahren. Wir sind sofort eingeschlafen und haben unseren Bahnhof verpasst. Ein Student hat uns geweckt, aber zu spät: Wir waren schon in Nürnberg!';
const REISE_C = 'Schneemann_Urs: Im Februar bin ich nach Innsbruck geflogen. Am Flughafen habe ich gewartet, aber mein Koffer war nicht da. Ich hatte zwei Tage lang nur meine Jeans und einen Pullover! Vor dem ersten Skitag habe ich Handschuhe und eine Jacke gekauft. Am dritten Tag ist der Koffer angekommen. Jetzt nehme ich immer nur einen Rucksack mit.';

const BLOG = '10.07. – Heute bin ich auf Rügen angekommen. Die Insel ist groß, das Wasser ist kalt, und am Strand war ich fast allein. Am Abend habe ich Fisch gegessen.\n\n12.07. – Hamburg! Ich habe eine Hafenrundfahrt gemacht und war im Miniaturmuseum. Nachts habe ich mit Leuten aus Spanien getanzt.\n\n14.07. – Nach fünf Stunden Zugfahrt bin ich jetzt in den Bergen. Die Luft ist wunderbar! Morgen wandere ich zu einem See. Übermorgen fahre ich leider nach Hause.';

const ZIELE = 'A · Viele Leute fahren gern ans Meer. Auf den Inseln in der Nord- und Ostsee kann man baden, Rad fahren und lange am Strand spazieren gehen.\nB · Auch Städte sind beliebt: Berlin, Hamburg, München oder Köln. Dort besuchen die Touristen Museen und gehen am Abend aus.\nC · Im Süden sind die Alpen. Im Sommer wandern die Leute dort, im Winter fahren sie Ski.';

export const ch12 = {
  n: 12,
  title: 'Ab in den Urlaub!',
  goals: 'pack for a holiday · suggest things to do in a city (man) · give and understand directions · write a postcard (denn) · understand travel reports and ask about them · time with ab, an, in, nach, seit, vor · talk about the weather and travel destinations',
  tracks: [...range('kb', 57, 62), ...range('ub', 44, 50)],

  words: vocab('c12', `
der Badeurlaub ; die Badeurlaube ; beach holiday
der Campingurlaub ; die Campingurlaube ; camping holiday
der Stadturlaub ; die Stadturlaube ; city holiday
der Berg ; die Berge ; mountain
die Insel ; die Inseln ; island
der Strand ; die Strände ; beach
ein·packen (hat eingepackt) ; to pack
das Gepäck (Sg.) ; luggage
die Reisetasche ; die Reisetaschen ; travel bag
der Badeanzug ; die Badeanzüge ; swimsuit
die Badehose ; die Badehosen ; swimming trunks
der Bikini ; die Bikinis ; bikini
die Regenjacke ; die Regenjacken ; rain jacket
der Regenschirm ; die Regenschirme ; umbrella
der Reiseführer ; die Reiseführer ; guidebook
die Seife ; die Seifen ; soap
die Sonnenbrille ; die Sonnenbrillen ; sunglasses
die Sonnencreme ; die Sonnencremes ; sun cream
das Geschirr (Sg.) ; dishes, crockery
der Schlafsack ; die Schlafsäcke ; sleeping bag
das Zelt ; die Zelte ; tent
die Sehenswürdigkeit ; die Sehenswürdigkeiten ; sight, attraction
die Stadtführung ; die Stadtführungen ; guided city tour
der Zoo ; die Zoos ; zoo
der Vorschlag ; die Vorschläge ; suggestion
spazieren gehen (er geht spazieren, ist spazieren gegangen) ; to go for a walk
zum Schluss ; at the end, finally
die Kultur ; die Kulturen ; culture
die Kunst ; die Künste ; art
die Anmeldung ; die Anmeldungen ; registration
der Ausweis ; die Ausweise ; ID card
die Papiere (Pl.) ; (identity) papers
der Pass ; die Pässe ; passport
das Doppelzimmer ; die Doppelzimmer ; double room
das Einzelzimmer ; die Einzelzimmer ; single room
reservieren (hat reserviert) ; to reserve
die Rezeption ; die Rezeptionen ; reception
die Jugendherberge ; die Jugendherbergen ; youth hostel
die Pension ; die Pensionen ; guest house
die Karte (mit Karte zahlen) ; die Karten ; (credit) card
übernachten (hat übernachtet) ; to stay overnight
vorne ; in front
unten ; downstairs, below
der Flughafen ; die Flughäfen ; airport
der Bahnsteig ; die Bahnsteige ; platform
das Gleis ; die Gleise ; track, platform
die Haltestelle ; die Haltestellen ; (bus/tram) stop
ein·steigen (er steigt ein, ist eingestiegen) ; to get on
um·steigen (er steigt um, ist umgestiegen) ; to change (trains)
aus·steigen (er steigt aus, ist ausgestiegen) ; to get off
ab·fahren (er fährt ab, ist abgefahren) ; to depart
die Abfahrt ; die Abfahrten ; departure
die Ankunft ; die Ankünfte ; arrival
die Nummer ; die Nummern ; number
benutzen (hat benutzt) ; to use
alle (alle 10 Minuten) ; every (10 minutes)
der Ausgang ; die Ausgänge ; exit
der Platz ; die Plätze ; square; place
die Ecke ; die Ecken ; corner
gegenüber ; opposite
außerhalb ; outside (the town)
etwas (etwas außerhalb) ; a bit
die Postkarte ; die Postkarten ; postcard
denn (Ich bin müde, denn ich habe viel gearbeitet.) ; because
die Tante ; die Tanten ; aunt
wünschen ; to wish
die Reise ; die Reisen ; journey, trip
der Flug ; die Flüge ; flight
zurück·fahren (er fährt zurück, ist zurückgefahren) ; to go back
verpassen (hat verpasst) ; to miss (a train)
wecken (hat geweckt) ; to wake (someone)
der / die Bekannte ; die Bekannten ; acquaintance
Auskunft geben ; to give information
gehören (Der Koffer gehört mir.) ; to belong to
sauber ; clean
froh ; glad
wunderbar ; wonderful
erst ; only, not until
der Traum ; die Träume ; dream
die Sonne (Sg.) ; sun
sonnig ; sunny
scheinen (Die Sonne scheint.) ; to shine
die Hitze (Sg.) ; heat
die Wolke ; die Wolken ; cloud
bewölkt ; cloudy
der Regen (Sg.) ; rain
regnen (Es regnet.) ; to rain
der Schnee (Sg.) ; snow
schneien (Es schneit.) ; to snow
… Grad minus / plus ; … degrees below / above zero
der Wind ; die Winde ; wind
windig ; windy
der Wetterbericht ; die Wetterberichte ; weather report
der Norden (Sg.) ; north
der Osten (Sg.) ; east
der Süden (Sg.) ; south
der Westen (Sg.) ; west
die Himmelsrichtung ; die Himmelsrichtungen ; compass direction
liegen (Wo liegt Zürich?) ; to lie, be situated
die Landschaft ; die Landschaften ; landscape
das Dorf ; die Dörfer ; village
`),

  grammar: [
    { title: 'man', html: `
      <b>man</b> = you / people in general. The verb is like <b>er/sie</b>:<br>
      <i>Was <b>kann man</b> in Basel machen? – <b>Man kann</b> Museen besichtigen.</i><br>
      <i>Hier <b>spricht man</b> Deutsch.</i>` },
    { title: 'denn: giving a reason', html: `
      <table><tr><th></th><th>0</th><th>1</th><th>2</th><th></th></tr>
      <tr><td>Die Stadt ist toll,</td><td><b>denn</b></td><td>man</td><td><b>kann</b></td><td>viel machen.</td></tr>
      <tr><td>Ich bin müde,</td><td><b>denn</b></td><td>ich</td><td><b>habe</b></td><td>schlecht geschlafen.</td></tr></table>
      <b>denn</b> is in position 0, like <i>und, oder, aber</i>. The word order does not change.` },
    { title: 'Question words', html: `
      <table><tr><th></th><th>person</th><th>thing</th></tr>
      <tr><td>Nominativ</td><td><b>Wer</b> hat geholfen?</td><td><b>Was</b> ist passiert?</td></tr>
      <tr><td>Akkusativ</td><td><b>Wen</b> haben sie besucht?</td><td><b>Was</b> haben sie gemacht?</td></tr>
      <tr><td>Dativ</td><td><b>Wem</b> gehört der Koffer? <b>Mit wem</b> bist du gefahren?</td><td></td></tr></table>
      place: <b>wo? wohin? woher?</b> · time: <b>wann? wie lange?</b> · how: <b>wie?</b> · reason: <b>warum?</b>` },
    { title: 'Time: ab, an, in, nach, seit, vor + Dativ', html: `
      <table><tr><td><b>ab</b> dem Wochenende</td><td>from … on</td></tr>
      <tr><td><b>am</b> Montag, <b>am</b> Abend, <b>am</b> Wochenende</td><td>day, part of the day</td></tr>
      <tr><td><b>im</b> August, <b>im</b> Sommer, <b>in der</b> Nacht</td><td>month, season; also <i>in zwei Tagen</i> = in two days</td></tr>
      <tr><td><b>nach dem</b> Frühstück, <b>nach der</b> Arbeit</td><td>after</td></tr>
      <tr><td><b>seit</b> zwei Jahren</td><td>since, for (still going on)</td></tr>
      <tr><td><b>vor dem</b> Essen, <b>vor</b> drei Tagen</td><td>before; ago</td></tr></table>` },
    { title: 'By bus and tram', html: `
      <i>Fahren Sie <b>mit dem Bus / mit der Straßenbahn</b> Nummer 3.</i><br>
      <i><b>Steigen</b> Sie am Markt <b>ein</b> / <b>um</b> / <b>aus</b>.</i><br>
      <i>Das Museum ist direkt <b>an der Haltestelle</b>.</i><br>
      Switzerland: <b>das Tram</b>, southern Germany and Austria: <b>die Tram</b>.` },
    { title: 'The weather', html: `
      Es ist warm / kalt / heiß / sonnig / windig / bewölkt.<br>Die Sonne scheint. · Es regnet. · Es schneit.<br>
      Wir haben 5 Grad (minus/plus).<br>Informal: <i>So eine Hitze! · So ein Mistwetter! · Es schüttet!</i>` },
  ],

  lessons: [
    {
      id: 'c12-l1', title: 'Koffer packen', sub: 'Types of holiday and luggage', book: 'KB S. 136–137 · ÜB S. 150–151', words: W(1, 21),
      items: [
        ma('KB 1a', 'Which holiday fits the photo?', [['tents under trees', 'der Campingurlaub'], ['a deckchair by the sea', 'der Badeurlaub'], ['old houses by a river', 'der Stadturlaub'], ['snow and mountains', 'der Skiurlaub']]),
        mc('KB 1b', 'What do you NOT need for a camping holiday in summer?', '', ['die Winterjacke', 'das Zelt', 'der Schlafsack', 'das Geschirr']),
        mc('KB 1b', 'What do you pack for the beach?', '', ['Sonnencreme und Badehose', 'Helm und Handschuhe', 'Regenschirm und Schlafsack']),
        au('kb/2-57', 'KB 2a', 'What do the two want to do on their trip?', ['eine Stadt ansehen', 'im Meer schwimmen', 'in den Bergen wandern']),
        au('kb/2-57', 'KB 2b', 'What does she pack?', ['Hosen, T-Shirts und einen Pulli', 'die Winterjacke und Handschuhe', 'den Bikini und Sonnencreme']),
        au('kb/2-57', 'KB 2b', 'What does he have?', ['einen Regenschirm', 'eine Badehose', 'ein Zelt']),
        ty('KB 2c', 'What else does she need? (example)', 'Write: She still needs a guidebook. (noch)', '[Sie|Katharina] braucht noch einen Reiseführer.'),
        ty('KB 2d', 'Play "Kofferpacken"', 'Write: I pack trousers and a jumper. (Ich fahre in Urlaub und …)', ['Ich fahre in [den |]Urlaub und [ich |]packe eine Hose und einen [Pullover|Pulli] ein.']),
        mc('ÜB 1a', 'Which holiday is it? Text A', GRUESSE, ['Skiurlaub', 'Städtereise', 'Campingurlaub']),
        mc('ÜB 1a', 'Which holiday is it? Text B', GRUESSE, ['Campingurlaub', 'Badeurlaub in Italien', 'Städtereise']),
        ty('ÜB 1b', 'Put the parts together, write article and plural', 'sack – Schlaf', 'der Schlafsack, die Schlafsäcke'),
        ty('ÜB 1b', 'Put the parts together, write article and plural', 'nen – Son – le – bril', 'die Sonnenbrille, die Sonnenbrillen'),
        au('ub/2-44', 'ÜB 1c', 'Person 1: what does this person always take?', ['Sonnencreme und Bücher', 'Tabletten und Seife', 'Regenschirm und Tee']),
        au('ub/2-44', 'ÜB 1c', 'Person 2: what does this person always take?', ['einen Rucksack', 'einen Koffer', 'eine Handtasche']),
        au('ub/2-44', 'ÜB 1c', 'Person 3: what does this person drink every day?', ['Kräutertee', 'Kaffee', 'Saft']),
        ty('ÜB 1d', 'Write about the last person', 'Write: Person 4 always packs a cap. (die Mütze, einpacken)', ['Person [4|vier] packt immer eine Mütze ein.']),
        ma('ÜB 1e', 'What is it called?', [['umbrella', 'der Regenschirm'], ['soap', 'die Seife'], ['towel', 'das Handtuch'], ['guidebook', 'der Reiseführer'], ['tent', 'das Zelt']]),
        ma('ÜB 2', 'Packing: what fits?', [['Ich bin fertig. Und du?', 'Gleich! Mein Koffer geht nicht zu.'], ['Vier Pullover? Es ist Sommer!', 'Aber abends ist es oft kalt.'], ['Nimmst du die Sportschuhe mit?', 'Nein, ich will nur am Strand liegen.']]),
      ],
    },
    {
      id: 'c12-l2', title: 'Städtereise', sub: 'What can you do there? man', book: 'KB S. 138 · ÜB S. 152–153', words: W(22, 43),
      items: [
        ty('KB 3a', 'What would you like to do? (example)', 'Write: I would like to visit a museum and buy souvenirs. (besuchen)', ['Ich möchte [gern |]ein Museum besuchen und [ich möchte |]Souvenirs kaufen.']),
        au('kb/2-58', 'KB 3b', 'Which suggestion do they take for the morning?', ['eine Stadttour mit der Tram', 'einen Spaziergang in der Altstadt', 'eine Bergtour']),
        au('kb/2-58', 'KB 3b', 'What kind of museum do they choose?', ['ein Museum für Design', 'das Kunstmuseum', 'ein Spielzeugmuseum']),
        T('man', '<b>man</b> = you, people in general. Verb like er/sie:<br><i>In Basel <b>kann man</b> viel sehen.</i><br><i>Hier <b>spricht man</b> Deutsch.</i>'),
        ty('KB 3c', 'What can you do in Basel? Use man', 'in der Altstadt spazieren gehen (Start: Man …)', 'Man kann in der Altstadt spazieren gehen.'),
        or('KB 3d', 'Their plan for the day: listen again if you like (KB 2.58)', '', 'Zuerst frühstücken sie im Hotel.|Dann machen sie die Stadttour.|Danach fahren sie zum Museum.|Später essen sie in einem Restaurant.|Zum Schluss gehen sie in einen Club.'),
        or('KB 3e', 'A day in the city (example)', 'First I want to visit the zoo.', 'Zuerst|will|ich|den Zoo|besuchen.', { extra: ['wollen'] }),
        cl('ÜB 3a', 'Einzelzimmer, Pass, Aufzug', '○ Guten Abend, ich habe ein ___ reserviert. ● Kann ich bitte Ihren ___ haben? … Danke. Zimmer 312. Der ___ ist da vorne links.', 'Einzelzimmer, Pass, Aufzug'),
        cl('ÜB 3a', 'Rezeption, Karte, Frühstück', '○ Wo gibt es ___? ● Im Restaurant, neben der ___. ○ Kann ich mit ___ zahlen? ● Natürlich!', 'Frühstück, Rezeption, Karte'),
        ty('ÜB 3b', 'Write a sentence with man', 'in diesem Geschäft / man / Englisch / sprechen', 'In diesem Geschäft spricht man Englisch.'),
        ty('ÜB 3b', 'Write a question with man', 'wie / man / von München nach Basel / kommen', 'Wie kommt man von München nach Basel?'),
        au('ub/2-45', 'ÜB 3c', 'What does Tobias recommend first in Innsbruck?', ['in der Altstadt spazieren gehen', 'shoppen gehen', 'eine Bergtour machen']),
        au('ub/2-45', 'ÜB 3c', 'Where do they want to try typical food?', ['in einem Restaurant', 'im Museum', 'bei Tobias zu Hause']),
        ma('ÜB 3c', 'What goes together?', [['den Dom', 'besichtigen'], ['eine Stadtführung', 'machen'], ['typisches Essen', 'probieren'], ['in der Altstadt', 'spazieren gehen']]),
        or('ÜB 3d', 'A day in Munich: put the story in order', '', 'Mia und Ben sind früh aufgestanden.|Zuerst sind sie nach München gefahren.|Danach haben sie ein Schloss besichtigt.|Später haben sie Freunde getroffen.|Zum Schluss waren sie im Stadion.'),
        ty('ÜB 3e', 'Your day out (example)', 'Write: Then we went shopping. (dann, shoppen gehen)', ['Dann sind wir shoppen gegangen.', 'Dann sind wir einkaufen gegangen.']),
      ],
    },
    {
      id: 'c12-l3', title: 'Der Weg zur Stadttour', sub: 'einsteigen, umsteigen, aussteigen', book: 'KB S. 138–139 · ÜB S. 153–154', words: W(44, 62),
      items: [
        au('kb/2-59', 'KB 4a', 'Where do they get on the tram?', ['Bankverein', 'Centralbahnplatz', 'Marktplatz']),
        au('kb/2-59', 'KB 4a', 'Do they have to change?', ['nein, die Tram fährt direkt', 'ja, einmal', 'ja, zweimal']),
        au('kb/2-59', 'KB 4a', 'Which tram numbers go there?', ['8 und 10', '3 und 11', '6 und 12']),
        or('KB 4b', 'Describe the way', 'You take the bus number 3 to the museum.', 'Zum Museum|fährt|man|mit dem Bus|Nummer 3.', { extra: ['mit den Bus'] }),
        ty('KB 4b', 'Describe the way', 'Write: You change at the market. (man, am Markt)', ['Man steigt am Markt um.', 'Am Markt steigt man um.']),
        ty('ÜB 4a', 'Say it another way (Sie)', 'Sie müssen mit dem Bus 12 fahren. (nehmen)', 'Nehmen Sie [bitte |]den Bus 12!'),
        ty('ÜB 4a', 'Say it another way (Sie)', 'Fahren Sie bis zur Haltestelle Rathaus. (aussteigen)', 'Steigen Sie [bitte |]an der Haltestelle Rathaus aus!'),
        cl('ÜB 4b', 'Ausgang, Haltestelle, Ecke', 'Gehen Sie am Flughafen aus dem ___ nach rechts. Dort ist die ___ für den Bus 5. Das Hotel ist am Markt, an der ___.', 'Ausgang, Haltestelle, Ecke'),
        cl('ÜB 4b', 'um, aus (umsteigen, aussteigen)', 'Steigen Sie am Bahnhof in die U2 ___ und an der dritten Station ___.', 'um, aus'),
        au('ub/2-46', 'ÜB 4c', 'Announcement 1: which platform for Berlin?', ['Gleis 13', 'Gleis 3', 'Gleis 30']),
        au('ub/2-46', 'ÜB 4c', 'Announcement 3: which exit for Herr Ruiz?', ['A17', 'A70', 'E17']),
        au('ub/2-46', 'ÜB 4c', 'Announcement 4: which bus goes on from the market?', ['die Linie 65', 'die Linie 61', 'die Linie 56']),
        ma('', 'Opposites', [['einsteigen', 'aussteigen'], ['die Abfahrt', 'die Ankunft'], ['der Eingang', 'der Ausgang'], ['abfahren', 'ankommen']]),
      ],
    },
    {
      id: 'c12-l4', title: 'Die Postkarte', sub: 'Giving a reason with denn', book: 'KB S. 139 · ÜB S. 154–155', words: W(63, 66),
      items: [
        mc('KB 5a', 'Wie finden Lena und Max Bern?', KARTE, ['Sie finden die Stadt sehr schön.', 'Sie finden die Stadt langweilig.', 'Sie finden die Stadt zu teuer.']),
        mc('KB 5a', 'Was haben sie gemacht?', KARTE, ['Sie haben eine Kirche besichtigt.', 'Sie sind in die Berge gefahren.', 'Sie waren im Zoo.'], 'das Münster = a big church'),
        mc('KB 5a', 'Was machen sie morgen?', KARTE, ['Sie fahren in die Berge.', 'Sie essen Fondue.', 'Sie fahren nach Hause.']),
        T('denn', '<b>denn</b> gives the reason. It stands in position 0, the word order stays normal:<br><i>Wir sind müde, <b>denn</b> wir haben viel gesehen.</i>'),
        ty('KB 5b', 'Join the sentences with denn', 'Ich mag das Museum. Kunst gefällt mir.', 'Ich mag das Museum, denn Kunst gefällt mir.'),
        ty('KB 5b', 'Join the sentences with denn', 'Wir essen viel. Die Restaurants sind gut.', 'Wir essen viel, denn die Restaurants sind gut.'),
        ty('KB 6a', 'Report about a city (example)', 'Write: One sight is the castle. (das Schloss)', 'Eine Sehenswürdigkeit ist das Schloss.'),
        or('KB 6b', 'Write a postcard: put it in order', '', 'Liebe Anna,|in Leipzig ist es super, denn man kann viel machen.|Heute haben wir den Zoo besucht.|Morgen gehen wir in ein Konzert.|Bis bald und liebe Grüße|Jonas'),
        mc('ÜB 5a', 'oder, denn or aber?', 'Ich nehme einen Regenschirm mit, ___ das Wetter ist schlecht.', ['denn', 'oder', 'aber']),
        mc('ÜB 5a', 'oder, denn or aber?', 'Gestern war es warm, ___ heute schneit es.', ['aber', 'denn', 'oder']),
        mc('ÜB 5a', 'oder, denn or aber?', 'Gehen wir ins Theater ___ möchtest du lieber ausgehen?', ['oder', 'denn', 'aber']),
        ty('ÜB 5b', 'Complete with denn', 'Das Hotel ist super, … (es / sehr zentral / sein)', '[Das Hotel ist super, |]denn es ist sehr zentral.'),
        ty('ÜB 5b', 'Complete with denn', 'Wir frühstücken spät, … (wir / lange / schlafen – Perfekt)', '[Wir frühstücken spät, |]denn wir haben lange geschlafen.'),
        ma('ÜB 6', 'Parts of a postcard', [['Anrede', 'Lieber Tom,'], ['Urlaubsort', 'Hier in Rom ist es toll.'], ['Aktivitäten', 'Gestern haben wir den Dom besichtigt.'], ['Gruß', 'Herzliche Grüße']]),
      ],
    },
    {
      id: 'c12-l5', title: 'Wie war\'s?', sub: 'Travel reports and question words', book: 'KB S. 140–141 · ÜB S. 155', words: W(67, 80),
      items: [
        mc('KB 7a', 'Which heading fits?', REISE_A, ['Wo ist unsere Pension?', 'Im Sommer ans Meer', 'Müde im Zug']),
        mc('KB 7a', 'Which heading fits?', REISE_B, ['Zu weit gefahren', 'Tipps für Wien', 'Mit dem Auto an die Donau']),
        mc('KB 7b', 'Mit wem war Nora in Prag?', REISE_A, ['mit ihrem Bruder', 'mit einer Freundin', 'allein']),
        mc('KB 7b', 'Wer hat ihnen geholfen?', REISE_A, ['eine Verkäuferin', 'ein Taxifahrer', 'die Polizei']),
        T('Wer? Wen? Wem?', '<b>Wer</b> hat geholfen? (nominative) – Eine Verkäuferin.<br><b>Wen</b> haben sie besucht? (accusative) – Die Tante.<br><b>Wem</b> gehört der Koffer? (dative) – Mir. · <b>Mit wem</b> warst du da?<br>Things: <b>was?</b>'),
        cl('KB 7c', 'Which question word?', `${REISE_B}\n\n___ haben sie in Linz besucht? – Kais Tante.`, 'Wen'),
        cl('KB 7c', 'Which question word?', '___ hat die Tour gedauert? – Eine Woche. (two words)', 'Wie lange'),
        cl('KB 7c', 'Which question word?', '___ hat sie im Zug geweckt? – Ein Student.', 'Wer'),
        mc('KB 7d', 'Was hat Urs vor dem ersten Skitag gekauft?', REISE_C, ['eine Jacke und Handschuhe', 'einen Koffer', 'eine Jeans']),
        ty('KB 7d', 'Write a question about the text', `${REISE_C}\n\n… – Im Februar. (wohin/wann? Urs, fliegen, nach Innsbruck)`, 'Wann ist [Urs|er] nach Innsbruck geflogen?'),
        ty('ÜB 7a', 'Ask for the marked part', 'Marco hat [in Griechenland] Urlaub gemacht.', 'Wo hat [Marco|er] Urlaub gemacht?'),
        ty('ÜB 7a', 'Ask for the marked part', 'Er war [mit seiner Familie] dort.', 'Mit wem war [er|Marco] dort?'),
        ty('ÜB 7a', 'Ask for the marked part', '[Ein Autofahrer] hat ihnen geholfen.', 'Wer hat ihnen geholfen?'),
        ty('ÜB 7b', 'Travel quiz: ask', 'Mira – in Oslo: (Wetter?) – Es war kalt.', ['Wie war das Wetter in Oslo?', 'Wie war das Wetter?']),
        ty('ÜB 7b', 'Travel quiz: answer in the Perfekt', 'Was hat Jan in New York gemacht? (die Stadt besichtigen)', '[Er|Jan] hat [in New York |]die Stadt besichtigt.'),
      ],
    },
    {
      id: 'c12-l6', title: 'Vor dem Urlaub, nach dem Urlaub', sub: 'ab, an, in, nach, seit, vor · f, v, w', book: 'KB S. 141 · ÜB S. 156–157',
      items: [
        T('Time + dative', '<b>vor dem</b> Frühstück · <b>nach der</b> Arbeit · <b>am</b> Montag · <b>im</b> August<br><b>seit</b> zwei Jahren (and still now) · <b>ab dem</b> Wochenende (from then on)<br><b>vor</b> zwei Jahren = two years ago'),
        mc('KB 8a', 'Which time is in the past?', '', ['vor drei Tagen', 'in drei Tagen', 'ab morgen']),
        ty('KB 8b', 'Make a sentence', 'vor – das Frühstück – duschen (ich)', ['Vor dem Frühstück dusche ich.', 'Ich dusche vor dem Frühstück.']),
        ty('KB 8b', 'Make a sentence', 'nach – der Kurs – nach Hause gehen (ich)', ['Nach dem Kurs gehe ich nach Hause.', 'Ich gehe nach dem Kurs nach Hause.']),
        ty('KB 9', 'Write about a trip (example)', 'Write: In summer I was in Vienna for a week.', ['Im Sommer war ich eine Woche [lang |]in Wien.', 'Ich war im Sommer eine Woche [lang |]in Wien.']),
        au('kb/2-60', 'KB 10a', 'Number 1 (vorstellen): do you hear f or w?', ['f', 'w']),
        au('kb/2-60', 'KB 10a', 'Number 3 (warten): do you hear f or w?', ['w', 'f']),
        au('kb/2-60', 'KB 10a', 'Number 5 (Video): do you hear f or w?', ['w', 'f'], 'v = f in most German words, but w in many foreign words'),
        at('kb/2-61', 'KB 10b', 'Sentence 1: write what you hear', 'Der Fotograf fährt nach Frankfurt.', 'Der …'),
        sp('KB 10b', 'Say the sentence', 'Wir wollen im Winter wandern.'),
        sp('KB 10c', 'Say the sentence', 'Viele Väter fahren im Februar nach Venedig.'),
        mc('ÜB 8a', 'Which preposition fits?', 'Wir fahren ___ fünf Jahren immer im Mai ans Meer.', ['seit', 'nach', 'am']),
        mc('ÜB 8a', 'Which preposition fits?', '___ dem Abendessen haben wir noch Karten gespielt.', ['Nach', 'Seit', 'Am']),
        cl('ÜB 8b', 'am, in, seit', '___ der Pause trinke ich Tee. ___ Freitag gehe ich ins Kino. ___ einem Jahr lerne ich Deutsch.', 'In, Am, Seit'),
        cl('ÜB 8c', 'Complete the note', 'Wir sind ___ (ab – das Wochenende) weg und kommen ___ (in – neun Tage) zurück.', 'ab dem Wochenende, in neun Tagen'),
        cl('ÜB 8c', 'Complete the note', 'Ich rufe dich ___ (nach – die Arbeit) an, also nicht ___ (vor – das Abendessen).', 'nach der Arbeit, vor dem Abendessen'),
        au('ub/2-47', 'ÜB 9a', 'What happened first?', ['Sie hat mit dem Bus einen Ausflug gemacht.', 'Der Bus ist ohne sie losgefahren.', 'Eine Familie hat sie mitgenommen.']),
        au('ub/2-47', 'ÜB 9b', 'Who was she on holiday with?', ['mit ihrer Schwester', 'mit einer Freundin', 'mit einer Familie']),
        au('ub/2-47', 'ÜB 9b', 'What was the problem after the break?', ['Der Bus war weg.', 'Ihr Geld war weg.', 'Die Schwester war krank.']),
        au('ub/2-47', 'ÜB 9b', 'What did the bus driver do in the end?', ['Er hat sie zu einem Kaffee eingeladen.', 'Er hat ihr Geld gegeben.', 'Er hat nichts gesagt.']),
        au('ub/2-48', 'ÜB 10a', 'Number 2: v or w?', ['v', 'w']),
        au('ub/2-48', 'ÜB 10a', 'Number 6: v or w?', ['w', 'v']),
        at('ub/2-48', 'ÜB 10a', 'Number 5: write the word', 'Verspätung', 'ein Wort'),
        sp('ÜB 10b', 'Say the words', 'voll, wandern, Wetter, verstehen'),
        or('ÜB 10c', 'Build the question and say it aloud', 'Does Walter live in Vienna or in Würzburg?', 'Wohnt|Walter|in Wien|oder|in Würzburg?'),
      ],
    },
    {
      id: 'c12-l7', title: 'Immer dieses Wetter!', sub: 'Weather and compass directions', book: 'KB S. 142 · ÜB S. 157', words: W(81, 100),
      items: [
        ma('KB 11a', 'Where is the city in Germany?', [['Rostock', 'im Norden'], ['Dresden', 'im Osten'], ['Freiburg', 'im Süden'], ['Düsseldorf', 'im Westen'], ['Kassel', 'in der Mitte']]),
        mc('KB 11b', 'Which weather report fits?', '„Brrr! Wir haben 6 Grad minus. Alles ist weiß, aber im Café ist es warm.“', ['Schnee, −6 Grad', 'sonnig, 16 Grad', 'Regen, 6 Grad']),
        mc('KB 11b', 'Which weather report fits?', '„So ein Pech, wir brauchen den ganzen Tag einen Regenschirm. Morgen scheint hoffentlich die Sonne.“', ['Regen, 12 Grad', 'sonnig, 25 Grad', 'Schnee, −2 Grad']),
        ma('KB 11c', 'Noun and sentence', [['der Regen', 'es regnet'], ['der Schnee', 'es schneit'], ['die Sonne', 'es ist sonnig'], ['die Wolke', 'es ist bewölkt'], ['der Wind', 'es ist windig']]),
        ty('KB 11d', 'The weather where you live (example)', 'Write: In summer it is often very hot here. (bei uns)', ['Bei uns ist es im Sommer oft sehr heiß.', 'Im Sommer ist es bei uns oft sehr heiß.', 'Im Sommer ist es hier oft sehr heiß.']),
        ty('KB 11d', 'The weather where you live (example)', 'Write: The sun is shining.', 'Die Sonne scheint.'),
        au('kb/2-62', 'Gut gesagt', 'Which sentence means: it is raining very hard?', ['Es schüttet!', 'So eine Hitze!', 'Mann, ist das heiß!']),
        ma('ÜB 11', 'Every weather has two sides', [['Nein! Es regnet.', 'Super, heute habe ich Zeit zum Lesen.'], ['Ach, es schneit!', 'Toll, morgen fahre ich Ski.'], ['Oje, es ist windig.', 'Prima Wetter zum Segeln!'], ['34 Grad! Diese Hitze!', 'Dann gehen wir schwimmen.']]),
      ],
    },
    {
      id: 'c12-l8', title: 'Reiseziele in Deutschland', sub: 'Sea, mountains or city?', book: 'KB S. 143 · ÜB S. 158', words: W(101, 101),
      items: [
        ty('KB 12a', 'Which place do you know? (example)', 'Write: I have already been to Berlin. (Ich war …)', 'Ich war schon [einmal |mal |]in Berlin.'),
        mc('KB 12b', 'Where do people go hiking in summer?', ZIELE, ['in den Alpen', 'auf den Inseln', 'in Köln']),
        mc('KB 12b', 'What do tourists do in the cities?', ZIELE, ['Sie besuchen Museen.', 'Sie baden im Meer.', 'Sie fahren Ski.']),
        or('KB 12c', 'Report on text A', 'Many people like to go to the sea.', 'Viele Leute|fahren|gern|ans Meer.', { extra: ['am Meer.'] }),
        ty('KB 13a', 'Your country (example)', 'Write: In my country many people go to the mountains. (fahren)', ['In meinem Land fahren viele [Leute|Menschen] [gern |]in die Berge.', 'Viele [Leute|Menschen] in meinem Land fahren in die Berge.']),
        mc('ÜB 12a', 'Which heading fits the entry on 12.07.?', BLOG, ['In der Großstadt', 'Allein am Strand', 'Natur pur']),
        mc('ÜB 12a', 'Which heading fits the entry on 14.07.?', BLOG, ['Endlich in den Bergen', 'Eine Insel im Norden', 'Eine Nacht im Club']),
        mc('ÜB 12b', 'What did the person do on Rügen?', BLOG, ['Fisch gegessen', 'getanzt', 'gewandert']),
        ty('ÜB 13a', 'Talk about a place (example)', 'Write: In Hamburg you can take a harbour tour. (man, eine Hafenrundfahrt machen)', ['In Hamburg kann man eine Hafenrundfahrt machen.', 'Man kann in Hamburg eine Hafenrundfahrt machen.']),
        ty('ÜB 13b', 'Write a blog entry (example)', 'Write: Yesterday I visited the castle. The weather was wonderful. (besichtigen)', ['Gestern habe ich das Schloss [besichtigt|besucht]. Das Wetter war wunderbar.', 'Ich habe gestern das Schloss [besichtigt|besucht]. Das Wetter war wunderbar.']),
      ],
    },
    {
      id: 'c12-l9', title: 'Das kann ich', sub: 'Self-check (ÜB p. 159)', book: 'ÜB S. 159',
      items: [
        au('ub/2-49', 'ÜB R1', 'Where was Leo?', ['im Norden von Mallorca', 'im Süden von Mallorca', 'an der Ostsee']),
        au('ub/2-49', 'ÜB R1', 'What did Leo and his friends do almost every day?', ['wandern', 'tanzen', 'Rad fahren']),
        au('ub/2-49', 'ÜB R1', 'What was not so good?', ['Es war sehr heiß.', 'Das Essen war schlecht.', 'Der Strand war voll.']),
        ty('ÜB R2', 'Ask your partner about the holiday (du)', 'Write: Who were you on holiday with?', 'Mit wem warst du im Urlaub?'),
        ty('ÜB R2', 'Ask your partner about the holiday (du)', 'Write: What did you like? (gefallen, Perfekt)', 'Was hat dir gefallen?'),
        ty('ÜB R2', 'Answer', 'Write: The weather was good, but a bit windy.', ['Das Wetter war gut, aber [es war |]etwas windig.', 'Das Wetter war gut, aber [es war |]ein bisschen windig.']),
        au('ub/2-50', 'ÜB R3', 'What is the weather like in the south?', ['sonnig und windig', 'Regen, 10 Grad', 'bewölkt, 24 Grad']),
        au('ub/2-50', 'ÜB R3', 'What is the weather like in the north?', ['Regen, höchstens 10 Grad', 'sonnig und windig', 'Schnee, 0 Grad']),
        at('ub/2-50', 'ÜB R3', 'How many degrees in the east?', ['24', '24 Grad', 'vierundzwanzig [Grad|]'], 'Zahl'),
      ],
    },
    {
      id: 'c12-test', kind: 'test', title: 'Kapiteltest 12', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Choose', 'Hier ___ man gut essen.', ['kann', 'können', 'kannst']),
        mc('', 'Choose', 'Ich bleibe zu Hause, ___ ich bin krank.', ['denn', 'oder', 'aber']),
        mc('', 'Choose', '___ hast du in Rom getroffen? – Meinen Onkel.', ['Wen', 'Wer', 'Wem']),
        mc('', 'Choose', '___ gehört dieser Koffer? – Mir.', ['Wem', 'Wen', 'Wer']),
        mc('', 'Choose', 'Ich wohne ___ drei Jahren in Köln. (still today)', ['seit', 'vor', 'ab']),
        mc('', 'Choose', '___ einem Jahr war ich in Japan. (one year ago)', ['Vor', 'Seit', 'Nach']),
        mc('', 'Choose', '___ Winter fahren wir Ski.', ['Im', 'Am', 'Um']),
        mc('', 'You change from the bus to the tram. What is that?', '', ['umsteigen', 'aussteigen', 'einsteigen']),
        mc('', 'You need it when it rains.', '', ['der Regenschirm', 'die Sonnenbrille', 'die Seife']),
        mc('', 'Two people, one hotel room. What do you book?', '', ['ein Doppelzimmer', 'ein Einzelzimmer', 'ein Zelt']),
        mc('', 'Where do trains arrive?', '', ['am Gleis', 'an der Rezeption', 'am Strand']),
        cl('', 'Complete (das Essen)', 'Vor ___ Essen waschen wir die Hände.', 'dem'),
        cl('', 'Complete (die Reise)', 'Nach ___ Reise war ich müde.', 'der'),
        cl('', 'Complete (aussteigen)', 'Steigen Sie an der nächsten Haltestelle ___.', 'aus'),
        cl('', 'Complete (verpassen, Perfekt)', 'Wir ___ den Zug ___.', 'haben, verpasst'),
        ty('', 'What is the weather like?', 'der Schnee →', 'Es schneit.'),
        ty('', 'Join with denn', 'Ich lerne viel. Ich habe morgen eine Prüfung.', 'Ich lerne viel, denn ich habe morgen eine Prüfung.'),
        ty('', 'Article and plural', 'beach', 'der Strand, die Strände'),
        ty('', 'Article and plural', 'island', 'die Insel, die Inseln'),
        ty('', 'Translate', 'The weather was bad.', 'Das Wetter war schlecht.'),
        or('', 'Build the sentence', 'After work I go for a walk.', 'Nach der Arbeit|gehe|ich|spazieren.', { extra: ['die Arbeit'] }),
        or('', 'Build the question', 'What can you see in Berlin?', 'Was|kann|man|in Berlin|sehen?', { extra: ['können'] }),
        di('', 'Es regnet und es ist sehr windig.'),
        di('', 'Mit wem bist du in Urlaub gefahren?'),
      ],
    },
  ],
};
