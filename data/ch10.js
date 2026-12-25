// Kapitel 10 — Studium und Beruf
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, at, di, sp, vocab, ids, range } from './kit.js';

const W = (a, b) => ids('c10', a, b);

const CHAT = 'Lena: Na, wie war dein Tag?\nOmar: Lang! Um neun war ich im Deutschkurs. Die Lehrerin hat viel gefragt.\nLena: Und dann?\nOmar: Dann habe ich mit Pia ein Plakat gemacht. Am Nachmittag habe ich vier Stunden im Café gearbeitet.\nLena: Oh je. Und jetzt?\nOmar: Ich habe gerade eine Suppe gekocht. Jetzt mache ich nichts mehr!';

const JOBS = 'Samira, 27: Ich habe im Supermarkt einen Zettel gesehen: „Bäckerei sucht Verkäuferin“. Ich bin sofort in die Bäckerei gegangen und habe mit der Chefin gesprochen. Am nächsten Tag habe ich angefangen!\n\nPaul, 35: Ich bin Informatiker. Früher habe ich in Hamburg gearbeitet und bin jeden Tag drei Stunden Zug gefahren. Dann hat mich eine Firma im Internet gefunden und mir geschrieben. Jetzt arbeite ich zu Hause.\n\nIrina, 44: Vor zwei Jahren bin ich nach Österreich gekommen. Zuerst bin ich ein Jahr zu Hause geblieben und habe Deutsch gelernt. Meine Nachbarin arbeitet in einem Kindergarten und hat mir geholfen. Jetzt bin ich dort Erzieherin.';

const STELLEN = 'A · Eiscafé Venezia sucht Kellner/in. Samstag und Sonntag, 12–18 Uhr. 13 € pro Stunde und Trinkgeld.\nB · Nachhilfe gesucht! Wer lernt mit Emil (10) Mathe? Montag und Mittwoch, 15–16 Uhr. 15 € pro Stunde.\nC · Hotel Seeblick: Hilfe an der Rezeption gesucht, Juni bis August, Vollzeit. 2.100 € im Monat.';

const FESTE = 'A · Der Hafengeburtstag in Hamburg ist jedes Jahr im Mai und dauert drei Tage. Über eine Million Menschen kommen. Man kann große Schiffe sehen, Musik hören und Fischbrötchen essen.\nB · Die Berlinale ist ein Filmfestival in Berlin. Es gibt sie seit 1951, immer im Februar. Man kann viele neue Filme sehen, und Stars aus der ganzen Welt kommen.\nC · Der Christkindlesmarkt in Nürnberg beginnt Ende November und geht bis zum 24. Dezember. Man kann Lebkuchen essen, Glühwein trinken und Geschenke kaufen.';

export const ch10 = {
  n: 10,
  title: 'Studium und Beruf',
  goals: 'talk about jobs · describe your day · talk about the past (Perfekt) · understand how people found their job · read job adverts · make a phone call and ask again · talk about seasonal jobs',
  tracks: [...range('kb', 38, 45), ...range('ub', 29, 36)],

  words: vocab('c10', `
der Arbeitsplatz ; die Arbeitsplätze ; workplace, job
die Baustelle ; die Baustellen ; building site
die Computerfirma ; die Computerfirmen ; computer company
das Kaufhaus ; die Kaufhäuser ; department store
die Werkstatt ; die Werkstätten ; workshop, garage
der Künstler / die Künstlerin ; die Künstler / die Künstlerinnen ; artist
malen ; to paint
der Segellehrer / die Segellehrerin ; die Segellehrer / die Segellehrerinnen ; sailing instructor
segeln ; to sail
der Reiseführer / die Reiseführerin ; die Reiseführer / die Reiseführerinnen ; tour guide
der Erzieher / die Erzieherin ; die Erzieher / die Erzieherinnen ; nursery teacher
betreuen ; to look after
der Sekretär / die Sekretärin ; die Sekretäre / die Sekretärinnen ; secretary
der Professor / die Professorin ; die Professoren / die Professorinnen ; professor
die Karriere ; die Karrieren ; career
Karriere machen ; to have a career
verdienen ; to earn
anstrengend ; tiring, hard
der Spaß (Das macht Spaß.) ; fun
der Unterricht (Sg.) ; lessons, teaching
das Studium ; die Studien ; studies (university)
das Semester ; die Semester ; semester
das Seminar ; die Seminare ; seminar
die Prüfung ; die Prüfungen ; exam
die Statistik ; die Statistiken ; statistics
die Liste ; die Listen ; list
fleißig ; hard-working
vorbei sein (Der Kurs ist vorbei.) ; to be over
das Projekt ; die Projekte ; project
die Aufgabe ; die Aufgaben ; task
der Feierabend ; die Feierabende ; end of the working day
holen ; to fetch, get
trainieren ; to train, work out
leer ; empty
normal ; normal
wirklich ; really
mal (Planen wir mal!) ; just, once (softens)
die Stelle ; die Stellen ; job, position
der Job ; die Jobs ; job
arbeitslos ; unemployed
die Bewerbung ; die Bewerbungen ; application
das Profil ; die Profile ; profile
das Internet (Sg.) ; internet
durch (Ich habe den Job durch einen Freund gefunden.) ; through
der Hotelchef / die Hotelchefin ; die Hotelchefs / die Hotelchefinnen ; hotel manager
Urlaub nehmen ; to take holiday
der Ehemann / die Ehefrau ; die Ehemänner / die Ehefrauen ; husband / wife
die Heimat (Sg.) ; home (country)
früher ; in the past, earlier
kaum ; hardly
letzte, letzter, letztes (letzte Woche) ; last
eilig (Ich habe es eilig.) ; in a hurry
freundlich ; friendly
beide ; both
fliegen (er fliegt, ist geflogen) ; to fly
laufen (es läuft, ist gelaufen: Es läuft gut.) ; to run, go
die Nachrichten (Pl.) ; the news
die Radiosendung ; die Radiosendungen ; radio programme
der Spaziergang ; die Spaziergänge ; walk
der Tennisplatz ; die Tennisplätze ; tennis court
der Anruf ; die Anrufe ; phone call
der Anschluss ; die Anschlüsse ; (telephone) line
besetzt ; engaged, busy
melden (sich melden) ; to answer the phone, get in touch
nach·fragen ; to ask again
verbinden (er verbindet, hat verbunden) ; to connect, put through
die Durchwahl ; die Durchwahlen ; extension, direct number
Wie bitte? ; Pardon?
Auf Wiederhören. ; Goodbye. (on the phone)
der Saison-Job ; die Saison-Jobs ; seasonal job
der Händler / die Händlerin ; die Händler / die Händlerinnen ; trader, seller
verkaufen ; to sell
die Ware ; die Waren ; goods
der Statist / die Statistin ; die Statisten / die Statistinnen ; extra (theatre, film)
die Veranstaltung ; die Veranstaltungen ; event
statt·finden (es findet statt, hat stattgefunden) ; to take place
der Weihnachtsmarkt ; die Weihnachtsmärkte ; Christmas market
das Karussell ; die Karussells ; merry-go-round
die Attraktion ; die Attraktionen ; attraction
die Bühne ; die Bühnen ; stage
die Oper ; die Opern ; opera
der Zuschauer / die Zuschauerin ; die Zuschauer / die Zuschauerinnen ; spectator
der Anfang ; die Anfänge ; beginning
das Ende ; die Enden ; end
das Ausland (Sg.) ; foreign countries, abroad
berühmt ; famous
insgesamt ; altogether, in total
rund ums Jahr ; all year round
`),

  grammar: [
    { title: 'Perfekt: haben + Partizip II', html: `
      You use the <b>Perfekt</b> to talk about the past.<br>
      <table><tr><th></th><th>2</th><th></th><th>end</th></tr>
      <tr><td>Omar</td><td><b>hat</b></td><td>vier Stunden</td><td><b>gearbeitet</b>.</td></tr>
      <tr><td>Gestern</td><td><b>habe</b></td><td>ich eine Suppe</td><td><b>gekocht</b>.</td></tr>
      <tr><td>Was</td><td><b>hast</b></td><td>du heute</td><td><b>gemacht</b>?</td></tr></table>
      The form of <i>haben</i> is in position 2, the participle is at the <b>end</b>.` },
    { title: 'Partizip II: regular verbs', html: `
      <table><tr><td><b>ge</b>…<b>t</b></td><td>machen → <b>ge</b>mach<b>t</b>, lernen → <b>ge</b>lern<b>t</b>, holen → <b>ge</b>hol<b>t</b></td></tr>
      <tr><td><b>ge</b>…<b>et</b> (after t, d)</td><td>arbeiten → <b>ge</b>arbeit<b>et</b>, reden → <b>ge</b>red<b>et</b>, warten → <b>ge</b>wart<b>et</b></td></tr>
      <tr><td>-ieren: no ge-</td><td>telefonieren → telefonier<b>t</b>, studieren → studier<b>t</b>, trainieren → trainier<b>t</b></td></tr></table>` },
    { title: 'Partizip II: irregular verbs (ge…en)', html: `
      Always learn the infinitive and the participle together.<br>
      <table><tr><td>finden – hat gef<b>u</b>nden</td><td>treffen – hat getr<b>o</b>ffen</td></tr>
      <tr><td>nehmen – hat gen<b>omm</b>en</td><td>sprechen – hat gespr<b>o</b>chen</td></tr>
      <tr><td>schreiben – hat geschr<b>ie</b>ben</td><td>trinken – hat getr<b>u</b>nken</td></tr>
      <tr><td>essen – hat ge<b>g</b>essen</td><td>lesen – hat gelesen</td></tr>
      <tr><td>sehen – hat gesehen</td><td>geben – hat gegeben</td></tr>
      <tr><td>schlafen – hat geschlafen</td><td>! denken – hat ged<b>ach</b>t, wissen – hat gew<b>u</b>sst</td></tr></table>` },
    { title: 'Perfekt with sein', html: `
      Verbs of movement from A to B use <b>sein</b>:<br>
      fahren – <b>ist</b> gefahren · gehen – <b>ist</b> gegangen · kommen – <b>ist</b> gekommen · fliegen – <b>ist</b> geflogen<br>
      <b>Also:</b> bleiben – <b>ist</b> geblieben · passieren – <b>ist</b> passiert<br><br>
      <i>Ich <b>bin</b> nach Wien <b>gefahren</b> und <b>bin</b> dort drei Tage <b>geblieben</b>.</i>` },
    { title: 'sein and haben in the past', html: `
      With <i>sein</i> and <i>haben</i> you normally say <b>war</b> and <b>hatte</b>:<br>
      <i>Ich <b>war</b> gestern krank. Ich <b>hatte</b> Fieber.</i>` },
    { title: 'On the phone', html: `
      <table><tr><td>say who you are</td><td>Guten Tag, mein Name ist … / hier ist …</td></tr>
      <tr><td>ask for a person</td><td>Kann ich bitte mit Frau … sprechen? / Können Sie mich mit Herrn … verbinden?</td></tr>
      <tr><td>ask something</td><td>Ich habe eine Frage. / Können Sie mir die Durchwahl von … geben?</td></tr>
      <tr><td>ask again</td><td>Entschuldigung, das habe ich nicht verstanden. / Können Sie das bitte wiederholen/buchstabieren?</td></tr>
      <tr><td>say goodbye</td><td>Vielen Dank. Auf Wiederhören.</td></tr></table>` },
  ],

  lessons: [
    {
      id: 'c10-l1', title: 'Berufe', sub: 'Jobs, places of work, what is important', book: 'KB S. 116–117 · ÜB S. 126', words: W(1, 20),
      items: [
        ma('KB 1a', 'Who does what?', [['Bilder malen', 'die Künstlerin'], ['Kinder betreuen', 'der Erzieher'], ['eine Stadt zeigen', 'die Reiseführerin'], ['im Café Getränke bringen', 'der Kellner'], ['Häuser planen', 'die Architektin']]),
        au('kb/2-38', 'KB 1b', 'Julia Wimmer: what is her job?', ['Segellehrerin', 'Architektin', 'Künstlerin']),
        au('kb/2-38', 'KB 1b', 'Beatrix Hattich: what does she like about her job?', ['Das Team ist super.', 'Sie arbeitet im Freien.', 'Sie verdient viel.']),
        au('kb/2-38', 'KB 1b', 'Stefan Schmiedinger is a tour guide. What is not so good?', ['wenig Zeit für Freunde', 'keine netten Leute', 'wenig Geld']),
        au('kb/2-38', 'KB 1b', 'Sven Kolb works in a kindergarten. What is not so good?', ['Er verdient nicht so gut.', 'Die Arbeit ist langweilig.', 'Er mag keine Kinder.']),
        mc('KB 2a', 'What is important for this person?', '„Ich möchte bald Chefin sein und eine große Abteilung haben.“', ['Karriere machen', 'im Team arbeiten', 'viel reisen']),
        mc('KB 2a', 'What is important for this person?', '„Ich mag meine Kollegen, wir machen alles zusammen.“', ['im Team arbeiten', 'viel Geld verdienen', 'viel reisen']),
        ty('KB 2b', 'Compare in the course (example)', 'Write: For me, money is not so important.', ['Für mich ist Geld nicht so wichtig.', 'Geld ist für mich nicht so wichtig.', 'Geld ist mir nicht so wichtig.']),
        ma('ÜB 1', 'Who works where?', [['die Schule', 'der Lehrer'], ['die Praxis', 'die Ärztin'], ['die Werkstatt', 'der Mechaniker'], ['das Kaufhaus', 'die Verkäuferin'], ['der Kindergarten', 'der Erzieher']]),
        cl('ÜB 2', 'verdiene, Kollegen, Spaß', 'Ich arbeite mit vier ___ im Büro. Ich ___ gut, und die Arbeit macht mir ___.', 'Kollegen, verdiene, Spaß'),
        cl('ÜB 2', 'anstrengend, Karriere, nett', 'Mein Chef ist sehr ___. Aber der Job ist ___, ich arbeite oft zehn Stunden. Ich will ___ machen.', 'nett, anstrengend, Karriere'),
      ],
    },
    {
      id: 'c10-l2', title: 'Mein Tag', sub: 'Perfekt with haben: gemacht, gearbeitet', book: 'KB S. 118 · ÜB S. 126–127', words: W(21, 37),
      items: [
        T('Das Perfekt', '<b>haben</b> (position 2) + <b>Partizip II</b> (end)<br><i>Ich <b>habe</b> gestern Deutsch <b>gelernt</b>.</i><br><br><b>ge</b>…<b>t</b>: machen → gemacht, planen → geplant, holen → geholt<br><b>ge</b>…<b>et</b>: arbeiten → gearbeitet, reden → geredet, warten → gewartet'),
        mc('KB 3a', 'Read the chat. What did Omar do first?', CHAT, ['Er war im Deutschkurs.', 'Er hat im Café gearbeitet.', 'Er hat Suppe gekocht.']),
        or('KB 3a', 'Put Omar\'s day in order', CHAT, 'Deutschkurs|Plakat|Arbeit im Café|Suppe'),
        cl('KB 3b', 'What happened? (fragen)', 'Die Lehrerin ___ viel ___.', 'hat, gefragt'),
        cl('KB 3b', 'What happened? (machen)', 'Omar und Pia ___ ein Plakat ___.', 'haben, gemacht'),
        cl('KB 3b', 'What happened? (arbeiten)', 'Am Nachmittag ___ er im Café ___.', 'hat, gearbeitet'),
        cl('KB 3b', 'What happened? (kochen)', 'Am Abend ___ er eine Suppe ___.', 'hat, gekocht'),
        mc('ÜB 3a', 'Find the Perfekt in the text', '„Am Samstag war ich müde. Ich habe lange gefrühstückt. Jetzt lese ich.“', ['habe … gefrühstückt', 'war', 'lese']),
        ty('ÜB 3b', 'Which infinitive?', 'geschmeckt', 'schmecken'),
        ty('ÜB 3b', 'Which infinitive?', 'gefeiert', 'feiern'),
        cl('ÜB 3c', 'Partizip II', 'holen: er hat ___ · fragen: du hast ___', 'geholt, gefragt'),
        cl('ÜB 3c', 'Partizip II', 'warten: wir haben ___ · kosten: es hat ___', 'gewartet, gekostet'),
        cl('ÜB 3c', 'Partizip II', 'wohnen: sie hat ___ · antworten: ihr habt ___', 'gewohnt, geantwortet'),
        ty('ÜB 3d', 'Write in the Perfekt', 'Daniel – mit Tina reden', 'Daniel hat mit Tina geredet.'),
        ty('ÜB 3d', 'Write in the Perfekt', 'wir – den ganzen Tag Musik hören', 'Wir haben den ganzen Tag Musik gehört.'),
        ty('ÜB 3d', 'Write in the Perfekt', 'du – ein Fahrrad kaufen', 'Du hast ein Fahrrad gekauft.'),
      ],
    },
    {
      id: 'c10-l3', title: 'So war das', sub: 'telefoniert, gefunden, getroffen', book: 'KB S. 119 · ÜB S. 127–129',
      items: [
        T('Two more groups', '<b>-ieren</b>: no ge-! telefonieren → telefoniert, trainieren → trainiert, studieren → studiert<br><b>irregular</b>: ge…<b>en</b>, often with a new vowel: finden → gefunden, treffen → getroffen, nehmen → genommen, sehen → gesehen'),
        au('kb/2-39', 'KB 4a', 'Who worked in a bakery today?', ['Tina', 'Daniel', 'both']),
        au('kb/2-39', 'KB 4a', 'Who made a presentation today?', ['Daniel', 'Tina', 'nobody']),
        au('kb/2-39', 'KB 4a', 'When did Daniel train in the gym?', ['gestern', 'heute', 'nie']),
        cl('KB 4b', 'What did they do? (recherchieren)', 'Tina ___ für ein Seminar ___.', 'hat, recherchiert'),
        cl('KB 4b', 'What did they do? (spielen)', 'Daniel ___ Fußball ___.', 'hat, gespielt'),
        au('kb/2-40', 'KB 5a', 'Where did Daniel work before his studies?', ['bei einer Bank', 'in einer Bäckerei', 'im Fitness-Studio']),
        au('kb/2-40', 'KB 5a', 'What was the problem?', ['Er hatte zu viel Arbeit und Stress.', 'Er hat zu wenig verdient.', 'Er hatte keine Kollegen.']),
        at('kb/2-40', 'KB 5a', 'How many weeks of holiday did he take?', ['vier', '4', '[vier|4] Wochen'], 'Zahl'),
        ma('KB 5b', 'Infinitive and participle', [['finden', 'gefunden'], ['treffen', 'getroffen'], ['nehmen', 'genommen'], ['geben', 'gegeben'], ['sehen', 'gesehen']]),
        ty('KB 6', 'Make a sentence in the Perfekt', 'finden: ich – heute – Geld', ['Ich habe heute Geld gefunden.', 'Heute habe ich Geld gefunden.']),
        ty('KB 6', 'Make a sentence in the Perfekt', 'treffen: wir – unsere Freunde', 'Wir haben unsere Freunde getroffen.'),
        cl('ÜB 4a', 'telefonieren, kaufen, trainieren', 'Tut mir leid, ich bin spät! Ich habe noch im Studio ___, dann habe ich Brot ___ und mit Oma ___.', 'trainiert, gekauft, telefoniert'),
        or('ÜB 4b', 'Build the sentence', 'My brother photographed the city.', 'Mein Bruder|hat|die Stadt|fotografiert.', { extra: ['gefotografiert.'] }),
        ty('ÜB 4b', 'Write in the Perfekt', 'Maria – im Fitness-Studio trainieren', 'Maria hat im Fitness-Studio trainiert.'),
        ty('ÜB 5a', 'Partizip II', 'schreiben', 'geschrieben'),
        ty('ÜB 5a', 'Partizip II', 'essen', 'gegessen'),
        ty('ÜB 5a', 'Partizip II', 'trinken', 'getrunken'),
        ty('ÜB 5a', 'Partizip II', 'sprechen', 'gesprochen'),
        ty('ÜB 5a', 'Partizip II', 'schlafen', 'geschlafen'),
        cl('ÜB 5b', 'nehmen or finden?', '○ Wo ist mein Handy? Hast du es ___? ● Nein, aber ich habe es gerade ___. Es liegt unter dem Sofa.', 'genommen, gefunden'),
        cl('ÜB 5b', 'sehen or wissen?', '○ Hast du Mehmet ___? ● Nein, er ist krank. Hast du das nicht ___?', 'gesehen, gewusst'),
        ty('ÜB 6', 'What did Tina do on Sunday?', 'sie – im Park Zeitung lesen', '[Sie|Tina] hat im Park Zeitung gelesen.'),
        ty('ÜB 6', 'What did Tina do on Sunday?', 'Am Abend – sie – Spaghetti essen', 'Am Abend hat [sie|Tina] Spaghetti gegessen.'),
      ],
    },
    {
      id: 'c10-l4', title: 'Der Weg zum Job', sub: 'How people found their job', book: 'KB S. 120–121 · ÜB S. 129–130', words: W(38, 55),
      items: [
        mc('KB 7a', 'How did Samira find her job?', JOBS, ['Sie hat einen Zettel gesehen.', 'Sie hat im Internet gesucht.', 'Eine Freundin hat ihr geholfen.']),
        mc('KB 7a', 'What is Irina\'s job now?', JOBS, ['Erzieherin', 'Verkäuferin', 'Informatikerin']),
        rf('KB 7b', `${JOBS}\n\nPaul fährt heute drei Stunden zur Arbeit.`, false, 'That was früher. Now he works at home.'),
        rf('KB 7b', `${JOBS}\n\nSamira hat mit der Chefin gesprochen.`, true),
        rf('KB 7b', `${JOBS}\n\nIrina hat gleich in Österreich gearbeitet.`, false, 'First she stayed at home for a year.'),
        ty('ÜB 7a', 'Sort the letters and add the plural', 'die  E L L T S E', 'die Stelle, die Stellen'),
        ty('ÜB 7a', 'Sort the letters and add the plural', 'die  M A F R I', 'die Firma, die Firmen'),
        ty('ÜB 7a', 'Sort the letters and add the plural', 'das  F I L P O R', 'das Profil, die Profile'),
        au('ub/2-29', 'ÜB 7b', 'How did Yasin find his job?', ['He wrote directly to companies.', 'He read an advert in the newspaper.', 'A friend helped him.']),
        au('ub/2-29', 'ÜB 7b', 'Who was unemployed for a year?', ['Lukas', 'Maria', 'Francesco']),
        au('ub/2-29', 'ÜB 7b', 'Who worked in Italy for three years?', ['Maria', 'Esra', 'Yasin']),
        au('ub/2-29', 'ÜB 7b', 'How did Esra find her job?', ['through a friend', 'on the internet', 'at the Agentur für Arbeit']),
        mc('ÜB 7c', 'Which advert fits? "Ich habe nur am Wochenende Zeit."', STELLEN, ['A', 'B', 'C']),
        mc('ÜB 7c', 'Which advert fits? "Ich suche für den ganzen Sommer eine Arbeit."', STELLEN, ['C', 'A', 'B']),
        cl('ÜB 7c', 'Complete the table for advert B', `${STELLEN}\n\nTage: ___ und Mittwoch · Bezahlung: ___ € pro Stunde`, 'Montag, 15'),
      ],
    },
    {
      id: 'c10-l5', title: 'Ich bin gefahren', sub: 'Perfekt with sein', book: 'KB S. 120–121 · ÜB S. 130–132',
      items: [
        T('Perfekt mit sein', 'Movement from A to B: <b>sein</b>!<br>fahren – <b>ist</b> gefahren · gehen – <b>ist</b> gegangen · kommen – <b>ist</b> gekommen · fliegen – <b>ist</b> geflogen<br>And also: bleiben – <b>ist</b> geblieben · passieren – <b>ist</b> passiert'),
        cl('KB 8a', 'Complete (gehen)', 'Samira ___ sofort in die Bäckerei ___.', 'ist, gegangen'),
        cl('KB 8a', 'Complete (kommen)', 'Irina ___ nach Österreich ___.', 'ist, gekommen'),
        cl('KB 8a', 'Complete (bleiben)', 'Sie ___ ein Jahr zu Hause ___.', 'ist, geblieben'),
        mc('KB 8b', 'Which verb needs sein?', '', ['fliegen', 'lesen', 'schreiben', 'sprechen']),
        ma('KB 8b', 'Infinitive and Perfekt', [['lesen', 'hat gelesen'], ['kommen', 'ist gekommen'], ['schreiben', 'hat geschrieben'], ['gehen', 'ist gegangen'], ['fliegen', 'ist geflogen']]),
        ty('KB 8c', 'Ask a question (du)', 'wo – zur Schule gehen', 'Wo bist du zur Schule gegangen?'),
        ty('KB 8c', 'Ask a question (du)', 'wo – letztes Jahr – arbeiten', ['Wo hast du letztes Jahr gearbeitet?', 'Wo hast du im letzten Jahr gearbeitet?']),
        ty('KB 8d', 'Report about a person', 'Elio – in Verona – zur Schule gehen', 'Elio ist in Verona zur Schule gegangen.'),
        cl('ÜB 8a', 'Partizip II', 'Der Bus war weg, da bin ich mit dem Taxi ___ (fahren). Ich bin leider zu spät ___ (kommen).', 'gefahren, gekommen'),
        cl('ÜB 8a', 'Partizip II', 'Die Chefin ist nach Rom ___ (fliegen) und bis Freitag dort ___ (bleiben).', 'geflogen, geblieben'),
        mc('ÜB 8b', 'haben or sein?', 'Klara ___ fünf Jahre in Bern gewohnt.', ['hat', 'ist']),
        mc('ÜB 8b', 'haben or sein?', 'Dann ___ sie nach Zürich gegangen.', ['ist', 'hat']),
        mc('ÜB 8b', 'haben or sein?', 'Was ___ passiert?', ['ist', 'hat']),
        cl('ÜB 8c', 'haben or sein in the right form', 'Wo wart ihr gestern? ___ ihr ins Kino gegangen? – Nein, wir ___ zu Hause Pizza gegessen.', 'Seid, haben'),
        cl('ÜB 8c', 'haben or sein in the right form', 'Warum ___ du nicht gekommen? – Ich ___ bis neun gearbeitet.', 'bist, habe'),
        mc('ÜB 8d', 'Compare with English: "Tina ist zur Uni gegangen."', '', ['English uses "has", German uses sein.', 'Both languages use "is".', 'German uses haben here.']),
        ty('ÜB 8e', 'Write in the Perfekt. Start with the first word', 'letzte Woche / fliegen / wir / nach Spanien', 'Letzte Woche sind wir nach Spanien geflogen.'),
        ty('ÜB 8e', 'Write in the Perfekt. Start with the first word', 'wir / drei Tage / bleiben', 'Wir sind drei Tage geblieben.'),
        au('ub/2-30', 'ÜB 8f', 'What did Martin do right after school?', ['He went to Spain.', 'He studied in Stuttgart.', 'He drove a taxi.']),
        au('ub/2-30', 'ÜB 8f', 'What did he do after his studies?', ['He travelled through Asia.', 'He went back to Augsburg.', 'He worked in a café.']),
        or('ÜB 8f', 'Listen again if you like. Put Martin\'s life in order', '', 'Schule in Augsburg|ein Jahr in Spanien|Taxifahrer|Studium in Stuttgart|Reise durch Asien'),
        ty('ÜB 8g', 'What did Eva do?', 'Eva – in Köln – eine Ausbildung machen', 'Eva hat in Köln eine Ausbildung gemacht.'),
        ty('ÜB 8g', 'What did Eva do?', 'dann – sie – nach Südamerika fahren', 'Dann ist sie nach Südamerika gefahren.'),
      ],
    },
    {
      id: 'c10-l6', title: 'Ein ganz normaler Tag?', sub: 'Reporting on a day · the sound h', book: 'KB S. 121 · ÜB S. 132–133', words: W(56, 60),
      items: [
        mc('KB 9a', 'Jan tells his wife: "Ich habe den ganzen Tag gearbeitet." The picture shows him on a tennis court. What is true?', '', ['Er hat Tennis gespielt.', 'Er hat eine Präsentation gemacht.', 'Er hat mit Kunden gegessen.']),
        ty('KB 9a', 'What did Jan really do?', 'er – einen Spaziergang machen', '[Er|Jan] hat einen Spaziergang gemacht.'),
        ty('KB 9b', 'What did you do yesterday? (example)', 'Write: Yesterday I worked and then I met friends.', ['Gestern habe ich gearbeitet und dann [habe ich |]Freunde getroffen.', 'Ich habe gestern gearbeitet und dann [habe ich |]Freunde getroffen.']),
        ty('KB 9b', 'What did you do yesterday? (example)', 'Write: In the evening I stayed at home.', ['Am Abend bin ich zu Hause geblieben.', 'Ich bin am Abend zu Hause geblieben.']),
        au('kb/2-41', 'KB 10a', 'Number 1: which word do you hear?', ['heiß', 'Eis']),
        au('kb/2-41', 'KB 10a', 'Number 4: which word do you hear?', ['Hund', 'und']),
        at('kb/2-42', 'KB 10b', 'Sentence 2: write what you hear', 'Hans hat heute zu Hause gearbeitet.', 'Hans …'),
        sp('KB 10b', 'Say the sentence', 'Hallo Hanna, hast du heute Abend Zeit?'),
        cl('ÜB 9a', 'What did Jan do? (fahren)', 'Jan ___ um zehn zum Tennisplatz ___.', 'ist, gefahren'),
        cl('ÜB 9a', 'What did Jan do? (essen)', 'Mittags ___ er mit einem Freund Pizza ___.', 'hat, gegessen'),
        ty('ÜB 9b', 'Correct the mistake: write the sentence again', 'Ich habe jeden Tag ins Schwimmbad gegangen.', 'Ich bin jeden Tag ins Schwimmbad gegangen.'),
        ty('ÜB 9b', 'Correct the mistake: write the sentence again', 'Hast du mit Tina getelefoniert?', 'Hast du mit Tina telefoniert?'),
        ty('ÜB 9b', 'Correct the mistake: write the sentence again', 'Wir haben gesehen einen Film.', 'Wir haben einen Film gesehen.'),
        ty('ÜB 9c', 'Ask a question (du, gestern)', 'Kaffee trinken', ['Hast du gestern Kaffee getrunken?']),
        ty('ÜB 9c', 'Ask a question (du, gestern)', 'pünktlich kommen', ['Bist du gestern pünktlich gekommen?']),
        au('ub/2-31', 'ÜB 10a', 'Word 5 (Fahrrad): do you hear an h?', ['no', 'yes']),
        au('ub/2-31', 'ÜB 10a', 'Word 7 (Krankenhaus): do you hear an h?', ['yes', 'no']),
        au('ub/2-31', 'ÜB 10a', 'Word 9 (Frühstück): do you hear an h?', ['no', 'yes']),
        at('ub/2-32', 'ÜB 10b', 'Sentence 4: write what you hear', 'Hey, ich habe Hunger.', 'Hey, ich …'),
      ],
    },
    {
      id: 'c10-l7', title: 'Ein Anruf bei …', sub: 'Phone calls and asking again', book: 'KB S. 122 · ÜB S. 133–134', words: W(61, 69),
      items: [
        ma('KB 11a', 'What fits?', [['Firma Hölke, guten Tag.', 'Guten Tag, hier ist Claudia Lange.'], ['Selmicz. S-E-L-M-I-C-Z.', 'Danke. Können Sie mich verbinden?'], ['Das ist die 4319.', 'Vielen Dank.'], ['Bitte. Auf Wiederhören.', 'Auf Wiederhören.']]),
        au('kb/2-43', 'KB 11b', 'Why is Claudia Lange phoning?', ['She has a question about a job advert.', 'She wants to cancel an appointment.', 'She wants to buy something.']),
        at('kb/2-43', 'KB 11b', 'What is the extension (Durchwahl)?', ['4319', '43 19'], 'Nummer'),
        au('kb/2-43', 'KB 11b', 'When should she phone again?', ['morgen', 'heute Abend', 'am Montag']),
        au('kb/2-44', 'Gut gesagt', 'On the phone: what do you say at the end when you say Sie?', ['Auf Wiederhören!', 'Auf Wiedersehen!', 'Hallo!']),
        mc('KB 11c', 'You want to speak to Herr Novak. What do you say?', '', ['Kann ich bitte mit Herrn Novak sprechen?', 'Sprechen Sie Herr Novak?', 'Wie heißen Sie bitte?']),
        mc('KB 11c', 'You didn\'t understand something. What do you say?', '', ['Können Sie das bitte wiederholen?', 'Auf Wiederhören.', 'Können Sie mich verbinden?']),
        ty('KB 12', 'Role play: call the computer company', 'Write: Can I speak to Frau Stadler, please?', ['Kann ich bitte mit Frau Stadler sprechen?', 'Kann ich mit Frau Stadler sprechen[, bitte|]?', 'Können Sie mich [bitte |]mit Frau Stadler verbinden?']),
        ty('KB 12', 'Role play: you work there', 'Write: I\'m sorry, the line is busy. (der Anschluss, besetzt)', 'Tut mir leid, der Anschluss ist [leider |]besetzt.'),
        mc('KB 12', 'Gut gesagt: how do most people answer the phone formally?', '', ['mit dem Familiennamen: „Müller.“', 'mit „Auf Wiederhören“', 'mit „Bis bald“']),
        au('ub/2-33', 'ÜB 11', 'Call 1: what is Frau Weiss\'s extension?', ['791', '719', '971']),
        or('ÜB 11', 'Put a similar call in order', '', 'Pension Alpenblick, guten Tag.|Guten Tag, mein Name ist Roth. Ist Herr Lang da?|Nein, tut mir leid. Er ist heute nicht da.|Können Sie mir seine Durchwahl geben?|Ja, das ist die 305.|Vielen Dank. Auf Wiederhören.'),
        au('ub/2-34', 'ÜB 11', 'Call 2: who does Laura Esposito speak to in the end?', ['Herr Kowalczyk', 'Frau Florin', 'nobody']),
        ma('ÜB 12a', 'What belongs together?', [['Können Sie das bitte noch', 'einmal wiederholen?'], ['Entschuldigung, das habe ich', 'nicht verstanden.'], ['Können Sie mir die Durchwahl', 'geben?'], ['Kann ich bitte mit Frau Rau', 'sprechen?']]),
        ty('ÜB 12b', 'Complete the dialogue', '○ Reisebüro Sonne, guten Tag. ● (Write: Hello, my name is Schneevogt.)', 'Guten Tag, [mein Name ist|hier ist|ich heiße] Schneevogt.'),
        ty('ÜB 12b', 'Complete the dialogue', '○ (Write: Can you spell that, please?) ● Ja. S-C-H-N-E-E-V-O-G-T.', ['Können Sie das [bitte |]buchstabieren[, bitte|]?']),
      ],
    },
    {
      id: 'c10-l8', title: 'Jobs rund ums Jahr', sub: 'Events and seasonal jobs', book: 'KB S. 123 · ÜB S. 134', words: W(70, 88),
      items: [
        mc('KB 13a', 'Which text fits a photo with a big ship and a lot of people?', FESTE, ['A', 'B', 'C']),
        mc('KB 13b', 'Seit wann gibt es die Berlinale?', FESTE, ['seit 1951', 'seit 1945', 'seit 2001']),
        mc('KB 13b', 'What can you do in Nürnberg?', FESTE, ['Geschenke kaufen', 'Filme sehen', 'Schiffe sehen']),
        ty('KB 13c', 'Present an event', 'Write: The festival takes place in February. (das Festival, stattfinden)', 'Das Festival findet im Februar statt.'),
        au('kb/2-45', 'KB 13d', 'Person 1: what does he do every summer?', ['He is an extra (Statist) at an opera festival.', 'He sings in the opera.', 'He sells tickets.']),
        au('kb/2-45', 'KB 13e', 'Person 2: what does he sell at the Christmas market?', ['Stollen', 'Bier', 'Bücher']),
        au('kb/2-45', 'KB 13e', 'Person 3: how is the work at the Oktoberfest?', ['anstrengend, aber lustig', 'langweilig und schlecht bezahlt', 'leicht und ruhig']),
        ty('KB 13f', 'Interesting jobs (example)', 'Write: In summer many people work as sailing instructors. (Segellehrer)', ['Im Sommer arbeiten viele [Leute|Menschen] als Segellehrer.', 'Viele [Leute|Menschen] arbeiten im Sommer als Segellehrer.']),
        ty('ÜB 13a', 'Which word?', 'Die Arbeit ist nicht leicht, sie ist …', 'anstrengend'),
        ty('ÜB 13a', 'Which word?', 'Dort spielen Schauspieler im Theater: auf der …', ['Bühne', 'auf der Bühne', 'die Bühne']),
        ty('ÜB 13a', 'Which verb?', 'Die Händler … auf dem Markt ihre Waren.', 'verkaufen'),
        au('ub/2-35', 'ÜB 13b', 'Where does the person work every summer?', ['in a hotel by the North Sea', 'in a restaurant in the Alps', 'at a Christmas market']),
        at('ub/2-35', 'ÜB 13b', 'Complete: Die Arbeit ist …, aber sie macht Spaß.', 'anstrengend', 'ein Wort'),
        at('ub/2-35', 'ÜB 13b', 'How many hours of break are there at midday?', ['drei', '3', '[drei|3] Stunden'], 'Zahl'),
      ],
    },
    {
      id: 'c10-l9', title: 'Das kann ich', sub: 'Self-check (ÜB p. 135)', book: 'ÜB S. 135',
      items: [
        ty('ÜB R1', 'What did Silke do?', 'sie – in Bremen – zur Schule gehen', '[Sie|Silke] ist in Bremen zur Schule gegangen.'),
        ty('ÜB R1', 'What did Silke do?', 'dann – sie – in Köln – Informatik studieren', 'Dann hat [sie|Silke] in Köln Informatik studiert.'),
        ty('ÜB R1', 'What did Urs do?', 'er – nach Amerika fahren', '[Er|Urs] ist nach Amerika gefahren.'),
        au('ub/2-36', 'ÜB R2', 'What is the man calling about?', ['a job as a cook', 'a table for tonight', 'his bill']),
        au('ub/2-36', 'ÜB R2', 'What should he do?', ['call again tomorrow', 'come in today', 'write an e-mail']),
        ty('ÜB R3', 'Call the language school', 'Write: Can you connect me with Frau Schmidt, please?', ['Können Sie mich [bitte |]mit Frau Schmidt verbinden[, bitte|]?', 'Können Sie mich mit Frau Schmidt bitte verbinden?']),
        ty('ÜB R3', 'You work at the school', 'Write: Frau Schmidt is not here today. Can you call tomorrow? (anrufen)', 'Frau Schmidt ist heute [leider |]nicht da. Können Sie morgen [noch einmal |wieder |]anrufen?'),
      ],
    },
    {
      id: 'c10-test', kind: 'test', title: 'Kapiteltest 10', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Partizip II: machen', '', ['gemacht', 'gemachen', 'gemachet']),
        mc('', 'Partizip II: arbeiten', '', ['gearbeitet', 'gearbeit', 'gearbeiten']),
        mc('', 'Partizip II: telefonieren', '', ['telefoniert', 'getelefoniert', 'getelefonieren']),
        mc('', 'Partizip II: treffen', '', ['getroffen', 'getrefft', 'getreffen']),
        mc('', 'haben or sein?', 'Wir ___ nach Berlin gefahren.', ['sind', 'haben']),
        mc('', 'haben or sein?', 'Ich ___ gestern lange geschlafen.', ['habe', 'bin']),
        mc('', 'haben or sein?', 'Sie ___ nur zwei Tage geblieben.', ['ist', 'hat']),
        mc('', 'Who looks after children in a Kindergarten?', '', ['der Erzieher', 'der Händler', 'der Sekretär']),
        mc('', 'You have no work. You are …', '', ['arbeitslos', 'anstrengend', 'fleißig']),
        mc('', 'What do you say at the end of a phone call?', '', ['Auf Wiederhören.', 'Auf Wiedersehen, bis gleich im Café.', 'Wie bitte?']),
        mc('', 'You want a direct number. You ask for …', '', ['die Durchwahl', 'die Bewerbung', 'die Ware']),
        cl('', 'Complete (essen)', 'Was ___ du gestern Abend ___?', 'hast, gegessen'),
        cl('', 'Complete (gehen)', 'Mia ___ um acht Uhr nach Hause ___.', 'ist, gegangen'),
        cl('', 'Complete (schreiben)', 'Ich ___ fünf Bewerbungen ___.', 'habe, geschrieben'),
        cl('', 'Complete (lernen)', 'Wir ___ zusammen für die Prüfung ___.', 'haben, gelernt'),
        ty('', 'Partizip II', 'nehmen', 'genommen'),
        ty('', 'Partizip II', 'fliegen', 'geflogen'),
        ty('', 'Write in the Perfekt', 'Ich lese ein Buch.', 'Ich habe ein Buch gelesen.'),
        ty('', 'Write in the Perfekt', 'Er kommt zu spät.', 'Er ist zu spät gekommen.'),
        ty('', 'Translate', 'I found a job.', 'Ich habe [einen Job|eine Arbeit|eine Stelle] gefunden.'),
        or('', 'Build the sentence', 'Yesterday she talked to the boss.', 'Gestern|hat|sie|mit dem Chef|gesprochen.', { extra: ['ist'] }),
        or('', 'Build the question', 'How long did you stay?', 'Wie lange|bist|du|geblieben?', { extra: ['hast'] }),
        di('', 'Entschuldigung, das habe ich nicht verstanden.'),
        di('', 'Ich habe die Stelle im Internet gefunden.'),
      ],
    },
  ],
};
