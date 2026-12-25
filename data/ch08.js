// Kapitel 8 — Fit und gesund
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.
import { T, mc, rf, ty, cl, or, ma, au, arf, at, di, sp, vocab, ids, range } from './kit.js';

const W = (a, b) => ids('c8', a, b);

const FORUM = 'Leonie88: Mein Tag im Büro ist lang und ich sitze zu viel. Deshalb jogge ich dienstags und donnerstags, und am Sonntag gehe ich ins Schwimmbad. Abends treffe ich gern Freunde. Wir kochen zusammen und essen auch mal ein Eis!\n\nBergpaul: Sport im Studio? Nein, danke! Ich bin lieber draußen: Ich arbeite im Garten und gehe jeden Tag mit dem Hund in den Wald. Ich esse viel Gemüse und fast keine Süßigkeiten. Ich bin sehr fit!';

const JOBS = 'Karim: Bei einem Unfall muss es schnell gehen. Ich bin Notarzt. Ich helfe den Verletzten sofort und bringe sie ins Krankenhaus.\n\nMarta: Ich bin Krankenpflegerin. Ich gebe den Patienten Medikamente, wechsle Verbände und helfe beim Aufstehen.\n\nTil: Ich bin Physiotherapeut. Ich mache mit den Patienten Übungen für den Rücken oder die Knie.\n\nSelin: Ich arbeite als Laborantin. Ich untersuche das Blut und schicke den Ärzten die Ergebnisse.';

export const ch08 = {
  n: 8,
  title: 'Fit und gesund',
  goals: 'give and understand instructions (imperative) · say your age, height and weight · name parts of the body · talk to a doctor · say what you should, must and may do · understand health tips · work out new words',
  tracks: [...range('kb', 12, 22), ...range('ub', 12, 18)],

  words: vocab('c8', `
fit ; fit
sportlich ; sporty
der Sportler / die Sportlerin ; die Sportler / die Sportlerinnen ; athlete, sportsperson
gesund leben ; to live healthily
an·ziehen (er zieht an) ; to put on (clothes)
weiter·machen (er macht weiter) ; to carry on, continue
schaffen (Ich schaffe das.) ; to manage, to make it
egal ; it doesn't matter
regelmäßig ; regularly
täglich ; daily, every day
faul ; lazy
aktiv ; active
gefährlich ; dangerous
müde ; tired
hungrig ; hungry
vergessen (er vergisst) ; to forget
vermissen ; to miss (a person)
die Süßigkeit ; die Süßigkeiten ; sweet
mindestens ; at least
das Experiment ; die Experimente ; experiment
die Freizeit (Sg.) ; free time
die App ; die Apps ; app
Hurra! ; Hooray!
das Alter (Sg.) ; age
die Größe ; die Größen ; height, size
das Gewicht (Sg.) ; weight
wiegen (Ich wiege 70 Kilo.) ; to weigh
schwer (Wie schwer ist er?) ; heavy
der Körper ; die Körper ; body
der Kopf ; die Köpfe ; head
der Hals ; die Hälse ; neck, throat
der Bauch ; die Bäuche ; stomach, belly
der Rücken ; die Rücken ; back
der Arm ; die Arme ; arm
die Hand ; die Hände ; hand
der Finger ; die Finger ; finger
das Bein ; die Beine ; leg
das Knie ; die Knie ; knee
der Fuß ; die Füße ; foot
das Gesicht ; die Gesichter ; face
der Mund ; die Münder ; mouth
der Zahn ; die Zähne ; tooth
das Auge ; die Augen ; eye
das Ohr ; die Ohren ; ear
die Nase ; die Nasen ; nose
riechen ; to smell
das Haar ; die Haare ; hair
der Unfall ; die Unfälle ; accident
der/die Verletzte ; die Verletzten ; injured person
verletzt ; injured
weh·tun (Das tut weh.) ; to hurt
der Schmerz ; die Schmerzen ; pain
die Wunde ; die Wunden ; wound
sauber machen ; to clean
der Verband ; die Verbände ; bandage
das Pflaster ; die Pflaster ; plaster
die Salbe ; die Salben ; ointment
das Rezept ; die Rezepte ; prescription; recipe
bekommen ; to get, receive
die Apotheke ; die Apotheken ; pharmacy
bewegen ; to move (a part of the body)
sollen (ich soll) ; should, to be supposed to
Gute Besserung! ; Get well soon!
der Doktor / die Doktorin ; die Doktoren / die Doktorinnen ; doctor
die Krankheit ; die Krankheiten ; illness
der Schnupfen ; cold, runny nose
das Fieber (Sg.) ; fever
husten ; to cough
erkältet sein ; to have a cold
total (Ich bin total müde.) ; totally
Mir ist schlecht. ; I feel sick.
die Kopfschmerzen (Pl.) ; headache
dürfen (ich darf) ; may, to be allowed to
erlaubt ; allowed
verboten ; forbidden
rauchen ; to smoke
ein Medikament nehmen ; to take medicine
die Tablette ; die Tabletten ; tablet, pill
der Saft ; die Säfte ; juice; (cough) syrup
gegen (ein Saft gegen Husten) ; against, for (an illness)
der Tropfen ; die Tropfen ; drop
die Spritze ; die Spritzen ; injection
die Kontrolle ; die Kontrollen ; check-up
Danke für Ihre Hilfe! ; Thank you for your help!
das Hausmittel ; die Hausmittel ; home remedy
der Notarzt / die Notärztin ; die Notärzte / die Notärztinnen ; emergency doctor
der Physiotherapeut / die Physiotherapeutin ; die Physiotherapeuten / die Physiotherapeutinnen ; physiotherapist
die Übung ; die Übungen ; exercise
der Krankenpfleger / die Krankenpflegerin ; die Krankenpfleger / die Krankenpflegerinnen ; nurse
der Laborant / die Laborantin ; die Laboranten / die Laborantinnen ; laboratory technician
untersuchen ; to examine
das Blut (Sg.) ; blood
das Ergebnis ; die Ergebnisse ; result
anstrengend ; tiring, hard
wiederholen ; to repeat, revise
auf·schreiben (er schreibt auf) ; to write down
vor·lesen (er liest vor) ; to read aloud
auf·machen (er macht auf) ; to open
die Tafel ; die Tafeln ; board (in class)
das Fenster ; die Fenster ; window
leise ; quiet (not loud)
ruhig ; calm, quiet
der Tipp ; die Tipps ; tip
jemand ; somebody
ein·schlafen (er schläft ein) ; to fall asleep
versuchen ; to try
baden ; to have a bath
glücklich ; happy
perfekt ; perfect
sofort ; immediately
sicher ; surely, certain
`),

  grammar: [
    { title: 'Imperative with du', html: `
      Take the <b>du</b> form and drop <b>du</b> and <b>-st</b>:<br>
      <table><tr><th>du form</th><th>imperative</th></tr>
      <tr><td>du mach<s>st</s></td><td><b>Mach</b> Sport!</td></tr>
      <tr><td>du steh<s>st</s> auf</td><td><b>Steh</b> bitte <b>auf</b>!</td></tr>
      <tr><td>du nimm<s>st</s></td><td><b>Nimm</b> eine Tablette!</td></tr>
      <tr><td>du läuf<s>st</s></td><td><b>Lauf</b>! (no umlaut: Schlaf! Fahr!)</td></tr>
      <tr><td>du bist</td><td><b>Sei</b> aktiv!</td></tr></table>
      Verbs ending in <b>-ten / -den</b> add -e: Wart<b>e</b>! Arbeit<b>e</b> nicht so viel!<br>
      Verbs in -s, -ß, -ss keep it: du isst → <b>Iss</b>!` },
    { title: 'Imperative with ihr and Sie', html: `
      <table><tr><th></th><th>machen</th><th>aufstehen</th><th>laufen</th><th>sein</th></tr>
      <tr><td>du</td><td>Mach!</td><td>Steh auf!</td><td>Lauf!</td><td><b>Sei</b> ruhig!</td></tr>
      <tr><td>ihr</td><td>Macht!</td><td>Steht auf!</td><td>Lauft!</td><td><b>Seid</b> ruhig!</td></tr>
      <tr><td>Sie</td><td>Machen Sie!</td><td>Stehen Sie auf!</td><td>Laufen Sie!</td><td><b>Seien Sie</b> ruhig!</td></tr></table>
      ihr: the normal verb form without <i>ihr</i>. Sie: verb first, and <b>Sie stays</b>.<br>
      <b>bitte</b> makes it friendlier: <i>Mach bitte das Fenster zu.</i>` },
    { title: 'sollen: passing on what somebody said', html: `
      The doctor says: <i>„Trinken Sie viel!“</i> → You tell a friend: <i>Ich <b>soll</b> viel <b>trinken</b>.</i><br>
      <table><tr><td>ich</td><td><b>soll</b></td><td>wir</td><td>sollen</td></tr>
      <tr><td>du</td><td>sollst</td><td>ihr</td><td>sollt</td></tr>
      <tr><td>er/es/sie</td><td><b>soll</b></td><td>sie/Sie</td><td>sollen</td></tr></table>
      The second verb goes to the end in the infinitive.` },
    { title: 'müssen, dürfen, nicht dürfen', html: `
      <table><tr><td>Sie <b>müssen</b> im Bett bleiben.</td><td>necessary</td></tr>
      <tr><td>Sie <b>dürfen</b> duschen.</td><td>allowed (erlaubt)</td></tr>
      <tr><td>Sie <b>dürfen nicht</b> baden.</td><td>forbidden (verboten)</td></tr></table>
      Careful: English "must not" = <b>nicht dürfen</b>. <i>Du musst nicht</i> means "you don't have to".<br><br>
      <table><tr><td>ich</td><td><b>darf</b></td><td>wir</td><td>dürfen</td></tr>
      <tr><td>du</td><td><b>darfst</b></td><td>ihr</td><td>dürft</td></tr>
      <tr><td>er/es/sie</td><td><b>darf</b></td><td>sie/Sie</td><td>dürfen</td></tr></table>` },
    { title: 'At the doctor\'s: useful phrases', html: `
      <table><tr><th>doctor</th><th>patient</th></tr>
      <tr><td>Was fehlt Ihnen? / Was tut Ihnen weh?</td><td>Mein Kopf tut weh. / Meine Ohren tun weh.</td></tr>
      <tr><td>Haben Sie Fieber?</td><td>Ja, 38,5 Grad. / Nein, aber ich habe Husten.</td></tr>
      <tr><td>Seit wann haben Sie die Schmerzen?</td><td>Seit drei Tagen.</td></tr>
      <tr><td>Ich gebe Ihnen ein Rezept.</td><td>Wie lange muss ich zu Hause bleiben?</td></tr>
      <tr><td>Gute Besserung!</td><td>Vielen Dank. Auf Wiedersehen.</td></tr></table>
      One thing hurts: <b>tut</b> weh. Several things hurt: <b>tun</b> weh.` },
    { title: 'Understanding new words', html: `
      <b>Take compounds apart:</b> der Husten + der Saft = <b>der</b> Hustensaft. The last word gives the article.<br>
      <b>Context:</b> What is the situation? Which words are nearby?<br>
      <b>International words:</b> Do you know a similar word in another language? (Therapie, Labor, Medikament)<br>
      <b>Pictures:</b> Is there a photo or a drawing?` },
  ],

  lessons: [
    {
      id: 'c8-l1', title: 'Gesund leben', sub: 'Habits and opinions about fitness', book: 'KB S. 90–91 · ÜB S. 98–99', words: W(1, 23),
      items: [
        ma('KB 1a', 'Living healthily: what can you do?', [['viel Wasser', 'trinken'], ['Obst und Gemüse', 'essen'], ['regelmäßig Sport', 'machen'], ['früh ins Bett', 'gehen']]),
        mc('KB 1b', 'Describe the picture: a woman puts chocolate and crisps in a bag for her neighbour.', '', ['Sie räumt die Süßigkeiten weg.', 'Sie isst die Süßigkeiten.', 'Sie kauft Süßigkeiten.']),
        mc('KB 1b', 'Describe the picture: a woman stands in the bathroom with a toothbrush. It is 9.45 pm.', '', ['Sie geht früh schlafen.', 'Sie steht früh auf.', 'Sie duscht nach dem Sport.']),
        mc('KB 1c', 'Read the message. Which photo fits?', '„Uff, schon um sechs bin ich im Park. Vier Mal pro Woche! Danach bin ich richtig wach.“', ['a woman out jogging', 'a woman at breakfast', 'a woman on a bicycle in the city']),
        mc('KB 1c', 'Read the message. Which photo fits?', '„Endlich vorbei! Heute mache ich nichts, liege auf dem Sofa und esse ein Stück Kuchen.“', ['a woman relaxing with something sweet', 'a woman in the gym', 'a woman with a salad']),
        au('kb/2-12', 'KB 2a', 'Thomas: what does he think of the experiment?', ['It is healthy.', 'It is interesting.', 'It is dangerous.']),
        au('kb/2-12', 'KB 2a', 'Thomas: what about her friends?', ['They miss Annika.', 'They have forgotten Annika.', 'They live healthily too.']),
        au('kb/2-13', 'KB 2a', 'Claire: what does she think of the experiment?', ['She finds it really good.', 'She doesn\'t like it.', 'She finds it boring.']),
        au('kb/2-13', 'KB 2a', 'Claire: what does she think of sport?', ['It is important.', 'It is boring together with friends.', 'It is too tiring.']),
        au('kb/2-14', 'KB 2a', 'Mother: what does she say about Annika\'s food?', ['Annika eats too little.', 'Annika eats too much.', 'Annika eats too many sweets.']),
        au('kb/2-14', 'KB 2a', 'Mother: what does she think of the experiment?', ['She finds it dangerous.', 'She finds it very good.', 'She wants to try it too.']),
        ty('KB 2b', 'Your opinion (example)', 'Write: I find the experiment interesting.', 'Ich finde das Experiment interessant.'),
        ty('ÜB 1a', 'Find the tip in the word snake', 'MOVIELWASSERTRINKENLU', 'viel Wasser trinken'),
        ty('ÜB 1a', 'Find the tip in the word snake', 'TEFRÜHAUFSTEHENRI', 'früh aufstehen'),
        ty('ÜB 1b', 'What are they doing?', 'Jonas und Mira: two people jogging in the park (joggen)', ['[Jonas und Mira|Sie] joggen im Park.', '[Jonas und Mira|Sie] joggen[ zusammen|].']),
        ty('ÜB 1b', 'What does he want to do? (möchte)', 'Emil: a man in front of a big healthy breakfast (gesund frühstücken)', '[Emil|Er] möchte gesund frühstücken.'),
        mc('ÜB 1c', 'Who writes this: "Ich gehe jede Woche schwimmen"?', FORUM, ['Leonie', 'Paul', 'beide']),
        mc('ÜB 1c', 'Who writes this: "Ins Fitness-Studio gehe ich nicht"?', FORUM, ['Paul', 'Leonie', 'beide']),
        mc('ÜB 1c', 'Who writes this: "Ich bin nicht gern allein. Ich koche mit Freunden"?', FORUM, ['Leonie', 'Paul', 'beide']),
        ma('ÜB 2a', 'What do the friends say? Match the sentences', [['Morgen gehen wir ins Kino.', 'Komm doch mit! Wir vermissen dich.'], ['Du isst nur noch Salat.', 'Geht es dir wirklich gut?'], ['Dein Experiment ist super.', 'Das will ich auch machen!'], ['Du gehst jeden Tag um neun ins Bett.', 'Ist das nicht langweilig?']]),
        or('ÜB 2b', 'Ask in the course (du)', 'Do you do sport at the weekend?', 'Machst|du|am Wochenende|Sport?', { extra: ['Machen'], alt: ['Machst du Sport? am Wochenende'] }),
        ty('ÜB 2b', 'Ask in the course (du)', 'Write: Do you eat fruit every day?', ['Isst du [jeden Tag|täglich] Obst?', 'Isst du Obst [jeden Tag|täglich]?'], 'essen: du isst, er isst'),
      ],
    },
    {
      id: 'c8-l2', title: 'Die Fitness-App', sub: 'Imperative: Mach mit!', book: 'KB S. 92 · ÜB S. 99–100', words: W(95, 102),
      items: [
        T('Imperativ', `<table><tr><th>du</th><th>ihr</th><th>Sie</th></tr>
          <tr><td>du mach<s>st</s> → <b>Mach</b> Sport!</td><td><b>Macht</b> Sport!</td><td><b>Machen Sie</b> Sport!</td></tr>
          <tr><td><b>Steh</b> auf!</td><td><b>Steht</b> auf!</td><td><b>Stehen Sie</b> auf!</td></tr>
          <tr><td><b>Iss</b> Obst!</td><td><b>Esst</b> Obst!</td><td><b>Essen Sie</b> Obst!</td></tr>
          <tr><td><b>Sei</b> aktiv!</td><td><b>Seid</b> aktiv!</td><td><b>Seien Sie</b> aktiv!</td></tr></table>
          No umlaut with du: du läufst → <b>Lauf!</b> · du schläfst → <b>Schlaf!</b>`),
        mc('KB 3a', 'Read. What does the app want from Leo?', 'Guten Morgen, Leo! Steh auf! Zieh deine Sportschuhe an und lauf zehn Minuten. Trink danach zwei Gläser Wasser.', ['He should get up, run and drink water.', 'He should buy sports shoes.', 'He should have a big breakfast.']),
        ty('KB 3b', 'How do you form the imperative? (du)', 'du trinkst viel Wasser → ', 'Trink viel Wasser!', 'Drop du and the ending -st.'),
        ty('KB 3b', 'How do you form the imperative? (du)', 'du läufst schnell → ', 'Lauf schnell!', 'du läufst → Lauf! The umlaut goes away.'),
        ty('KB 3c', 'Play the fitness app (du)', 'Wasser holen', 'Hol [bitte |][ein Glas |]Wasser[, bitte|]!'),
        ty('KB 3c', 'Play the fitness app (du)', 'aktiv sein', 'Sei [bitte |]aktiv!'),
        ty('KB 3c', 'Play the fitness app (du)', 'einen Salat essen', 'Iss [bitte |]einen Salat!'),
        mc('KB 3d', 'Read. What is Leo\'s problem?', 'Leo mag die App nicht mehr. Er geht ins Fitness-Studio. Aber dort ruft die Trainerin: „Los, steht auf! Seid aktiv! Macht weiter!“ Leo denkt: „Oh nein! Seien Sie bitte leise!“', ['In the gym he gets even more instructions.', 'The gym is closed.', 'The trainer is too quiet.']),
        cl('KB 3e', 'Complete the rule', 'ihr macht weiter → ___ weiter!', 'Macht', 'ihr: the verb form stays, only ihr goes away.'),
        cl('KB 3e', 'Complete the rule', 'Sie stehen auf → ___ ___ auf!', 'Stehen, Sie', 'With Sie the pronoun stays, after the verb.'),
        cl('KB 3e', 'Complete the rule', 'Sie sind ruhig → ___ Sie ruhig!', 'Seien'),
        ty('KB 4', 'Instructions for your course (ihr)', 'das Fenster aufmachen', 'Macht [bitte |]das Fenster [bitte |]auf[, bitte|]!'),
        ty('KB 4', 'Instructions for your course (ihr)', 'pünktlich sein', 'Seid [bitte |]pünktlich!'),
        ty('KB 4', 'Instructions for your course (ihr)', 'den Text vorlesen', 'Lest [bitte |]den Text [bitte |]vor[, bitte|]!'),
        mc('ÜB 3a', 'Which word is the verb in the imperative?', 'Nehmt bitte alle einen Ball!', ['Nehmt', 'bitte', 'alle']),
        cl('ÜB 3b', 'Complete the table', 'du: ___ Obst! · ihr: Esst Obst! · Sie: ___ ___ Obst!', 'Iss, Essen, Sie'),
        cl('ÜB 3b', 'Complete the table', 'du: Komm mit! · ihr: ___ mit! · Sie: ___ ___ mit!', 'Kommt, Kommen, Sie'),
        cl('ÜB 3b', 'Complete the table', 'du: ___ aktiv! · ihr: ___ aktiv! · Sie: Seien Sie aktiv!', 'Sei, Seid'),
        cl('ÜB 3c', 'What do the people say? (du)', '„Es ist so warm hier. ___ bitte das Fenster ___!“', 'Mach, auf'),
        cl('ÜB 3c', 'What do the people say? (du)', '„Oma, ___ nicht so schnell! Ich kann nicht mehr.“ (laufen)', 'lauf'),
        ty('ÜB 4', 'Give a tip in the imperative (du)', '„Ich bin immer müde.“ (nicht so viel arbeiten)', 'Arbeite nicht so viel!', 'Verbs in -ten add -e: Arbeite!'),
        ty('ÜB 4', 'Give a tip in the imperative (du)', '„Ich habe viel Stress.“ (mit der Chefin sprechen)', 'Sprich mit [der|deiner] Chefin!', 'du sprichst → Sprich!'),
        ty('ÜB 4', 'Give a tip in the imperative (ihr)', '„Wir sind so faul.“ (den Fernseher ausmachen)', 'Macht [doch |]den Fernseher aus!'),
        sp('', 'Say it out loud', 'Los geht\'s! Steht auf und macht alle mit!'),
      ],
    },
    {
      id: 'c8-l3', title: 'Im Fitness-Studio', sub: 'Age, height, weight · parts of the body', book: 'KB S. 93 · ÜB S. 100–101', words: W(24, 47),
      items: [
        T('Wie groß? Wie schwer?', `<b>Wie alt bist du?</b> – Ich bin 27 (Jahre alt).<br>
          <b>Wie groß bist du?</b> – 1,75 m: <i>eins fünfundsiebzig</i> or <i>ein Meter fünfundsiebzig</i>.<br>
          <b>Wie viel wiegst du?</b> – 73 Kilo. (<i>Kilo</i> has no plural -s here.)`),
        au('kb/2-15', 'KB 5a', 'How old is Svenja?', ['27', '17', '37']),
        at('kb/2-15', 'KB 5a', 'How tall is she? (e.g. 1,68)', ['1,75[ m| Meter|]', '1.75'], '0,00'),
        at('kb/2-15', 'KB 5a', 'How much does she weigh? (kilos, digits)', ['73[ Kilo| kg|]'], 'Zahl …'),
        or('KB 5b', 'What do you think?', 'I think the woman is about 40 years old.', 'Ich glaube,|die Frau|ist|ungefähr|40|Jahre alt.'),
        ty('KB 5b', 'What do you think?', 'Write: I think he weighs 80 kilos.', 'Ich glaube, er wiegt [80|achtzig] Kilo.'),
        ma('KB 6a', 'The body', [['head', 'der Kopf'], ['back', 'der Rücken'], ['stomach', 'der Bauch'], ['neck', 'der Hals'], ['leg', 'das Bein']]),
        ma('KB 6a', 'The body', [['hand', 'die Hand'], ['knee', 'das Knie'], ['foot', 'der Fuß'], ['finger', 'der Finger'], ['arm', 'der Arm']]),
        mc('KB 6b', 'Your partner points to the part between head and shoulders.', '', ['der Hals', 'der Bauch', 'das Knie']),
        mc('KB 6b', 'Your partner points to the middle of the leg.', '', ['das Knie', 'der Fuß', 'der Rücken']),
        au('ub/2-12', 'ÜB 5', 'Person 1: how old?', ['44', '45', '54']),
        at('ub/2-12', 'ÜB 5', 'Person 2: how much does he or she weigh? (kilos)', '85[ Kilo| kg|]', 'Zahl …'),
        at('ub/2-12', 'ÜB 5', 'Person 3: how tall? (e.g. 1,60)', ['1,78[ m| Meter|]', '1.78'], '0,00'),
        at('ub/2-12', 'ÜB 5', 'Person 4: how much does he or she weigh? (kilos)', '64[ Kilo| kg|]', 'Zahl …'),
        at('ub/2-12', 'ÜB 5', 'Person 5: how old?', '48[ Jahre|][ alt|]', 'Zahl …'),
        ty('ÜB 6a', 'Write article + word, then plural', 'hand', 'die Hand, die Hände'),
        ty('ÜB 6a', 'Write article + word, then plural', 'head', 'der Kopf, die Köpfe'),
        ty('ÜB 6a', 'Write article + word, then plural', 'leg', 'das Bein, die Beine'),
        ma('ÜB 6b', 'The face', [['eye', 'das Auge'], ['ear', 'das Ohr'], ['nose', 'die Nase'], ['mouth', 'der Mund'], ['tooth', 'der Zahn']]),
        ma('ÜB 6c', 'What fits?', [['riechen', 'die Nase'], ['hören', 'das Ohr'], ['sehen', 'das Auge'], ['schmecken', 'der Mund']]),
        sp('', 'Say it out loud', 'Ich bin eins fünfundsiebzig groß und wiege siebzig Kilo.'),
      ],
    },
    {
      id: 'c8-l4', title: 'p oder b, t oder d, k oder g?', sub: 'Pronunciation', book: 'KB S. 93 · ÜB S. 101',
      items: [
        T('Hard or soft?', `<b>p, t, k</b> are hard: you feel a puff of air on your hand (<i>Pause, Tee, Kaffee</i>).<br>
          <b>b, d, g</b> are soft at the start of a word (<i>Bauch, danke, gut</i>).<br>
          At the <b>end</b> of a word b, d, g sound hard: <i>Verban<b>d</b></i> → [t], <i>Ta<b>g</b></i> → [k].`),
        au('kb/2-16', 'KB 7a', 'Advert 1: which name do you hear?', ['Bause in Buchheim', 'Pause in Puchheim']),
        au('kb/2-16', 'KB 7a', 'Advert 2: which name do you hear?', ['Tegel in Dorfen', 'Degel in Torfen']),
        au('kb/2-16', 'KB 7a', 'Advert 3: which name do you hear?', ['Karo in Kösnitz', 'Garo in Gösnitz']),
        au('kb/2-17', 'KB 7b', 'Listen and repeat. Which sound do the words in line 1 have?', ['p', 'b', 't']),
        sp('KB 7b', 'Say the names', 'Pause in Puchheim, Bause in Buchheim'),
        au('ub/2-13', 'ÜB 7a', 'Word 2: t or d?', ['t', 'd'], 'Test'),
        au('ub/2-13', 'ÜB 7a', 'Word 3: k or g?', ['g', 'k'], 'Größe'),
        au('ub/2-13', 'ÜB 7a', 'Word 4: p or b?', ['b', 'p'], 'bleiben'),
        au('ub/2-13', 'ÜB 7a', 'Word 12: k or g?', ['k', 'g'], 'Knie'),
        au('ub/2-14', 'ÜB 7b', 'Listen. What does the speaker say about joggen?', ['Come along, we\'re jogging today.', 'Don\'t jog, you are ill.', 'I can\'t jog today.']),
        di('ÜB 7b', 'Du brauchst Tabletten.'),
        sp('ÜB 7b', 'Repeat the sentence', 'Trink viel Tee und bleib im Bett.'),
        sp('ÜB 7b', 'Repeat the sentence', 'Komm bitte pünktlich, der Doktor wartet.'),
      ],
    },
    {
      id: 'c8-l5', title: 'Der Unfall', sub: 'sollen: what the doctor said', book: 'KB S. 94 · ÜB S. 102–103', words: W(48, 63),
      items: [
        T('sollen', `The doctor: <i>„<b>Wechseln Sie</b> den Verband!“</i><br>You tell someone: <i>Ich <b>soll</b> den Verband <b>wechseln</b>.</i><br><br>
          ich soll · du sollst · er/es/sie soll · wir sollen · ihr sollt · sie/Sie sollen`),
        ma('KB 8a', 'What happens in the photo?', [['a woman next to a broken bike', 'Sie hatte einen Unfall.'], ['a doctor with a bandage', 'Die Ärztin macht einen Verband.'], ['a piece of paper at reception', 'Die Patientin bekommt ein Rezept.']]),
        or('KB 8b', 'At the doctor\'s: put the conversation in order', 'The doctor speaks first.', 'Was ist passiert, Herr Lang?|Ich hatte einen Unfall. Meine Hand tut weh.|Ich mache jetzt einen Verband.|Wie oft muss ich den Verband wechseln?|Einmal am Tag. Und gute Besserung!'),
        au('kb/2-18', 'KB 8b', 'What happened to Frau Pohn?', ['She had an accident on her bike.', 'She had a car accident.', 'She fell on the stairs.']),
        au('kb/2-18', 'KB 8b', 'When does she have to change the bandage?', ['in the morning and in the evening', 'only in the evening', 'once a week']),
        au('kb/2-19', 'KB 8', 'Gut gesagt: when do you say this?', ['Something hurts.', 'You are happy.', 'You are tired.']),
        rf('KB 8c', 'Die Ärztin sagt: „Bewegen Sie das Bein nur wenig.“\n\nFrau Pohn erzählt: „Ich soll das Bein nur wenig bewegen.“', true),
        rf('KB 8c', 'Die Ärztin sagt: „Kommen Sie bei Problemen gleich in die Praxis.“\n\nFrau Pohn erzählt: „Ich soll jeden Tag in die Praxis kommen.“', false, 'Only if there are problems (bei Problemen).'),
        ty('KB 9', 'The woman gives instructions (du)', 'die Kinder abholen', 'Hol [bitte |]die Kinder [bitte |]ab[, bitte|]!'),
        ty('KB 9', 'He is ill and says what the doctor told him (ich)', 'viel schlafen', 'Ich soll viel schlafen.'),
        ty('KB 9', 'He is ill and says what the doctor told him (ich)', 'nicht Auto fahren', ['Ich soll nicht Auto fahren.', 'Ich soll kein Auto fahren.']),
        cl('ÜB 8a', 'Complete the dialogue', '○ Was ist das ___? ● Ich hatte einen ___. Mein Fuß ist verletzt.', 'Problem, Unfall'),
        cl('ÜB 8a', 'Complete the dialogue', '○ Ich mache jetzt einen ___. ● Wie oft muss ich ihn ___?', 'Verband, wechseln'),
        cl('ÜB 8a', 'Complete the dialogue', '○ Hier ist ein ___ für eine Salbe. ● Vielen Dank und auf ___!', 'Rezept, Wiedersehen'),
        mc('ÜB 8b', 'Who has to phone the customer?', 'Ben ist krank und kommt erst am Montag wieder. Frau Yilmaz, Sie sollen bitte den Kunden aus Bonn anrufen. Tim, du sollst seine Mails beantworten. Und Ida und Paul, ihr sollt die Präsentation fertig machen.', ['Frau Yilmaz', 'Tim', 'Ida und Paul']),
        cl('ÜB 8c', 'Complete the table: sollen', 'ich ___ · du ___ · ihr ___', 'soll, sollst, sollt'),
        cl('ÜB 8d', 'sollen + verb', 'Der Arzt sagt, ich ___ zwei Tage im Bett ___. (bleiben)', 'soll, bleiben'),
        cl('ÜB 8d', 'sollen + verb', 'Die Lehrerin schreibt, wir ___ morgen pünktlich ___. (sein)', 'sollen, sein'),
        cl('ÜB 8d', 'sollen + verb', 'Frau Kern, Sie ___ bitte noch heute die Bank ___. (anrufen)', 'sollen, anrufen'),
        or('ÜB 8e', 'Write the sentence', 'BEN / das Bein / nicht / bewegen / sollen', 'Ben|soll|das Bein|nicht|bewegen.', { extra: ['sollt'] }),
        ty('ÜB 8e', 'Write the sentence. Start with the marked word', 'ER / mit dem Bus / fahren / sollen', 'Er soll mit dem Bus fahren.'),
        ty('ÜB 9', 'Dice: write the sentence', 'ihr + viel Tee trinken', 'Ihr sollt viel Tee trinken.'),
        ty('ÜB 9', 'Dice: write the sentence', 'du + früh aufstehen', 'Du sollst früh aufstehen.'),
      ],
    },
    {
      id: 'c8-l6', title: 'Beim Arzt', sub: 'müssen, dürfen, nicht dürfen', book: 'KB S. 95 · ÜB S. 103–105', words: W(64, 84),
      items: [
        T('müssen – dürfen – nicht dürfen', `<b>!</b> Sie <b>müssen</b> im Bett bleiben. (necessary)<br><b>✓</b> Sie <b>dürfen</b> duschen. (allowed)<br><b>✗</b> Sie <b>dürfen nicht</b> baden. (forbidden)<br><br>
          ich darf · du darfst · er/es/sie darf · wir dürfen · ihr dürft · sie/Sie dürfen`),
        ma('KB 10a', 'Who says it?', [['a man holding his stomach', 'Mir ist so schlecht.'], ['a woman with scarf and tissue', 'Ich bin total erkältet.'], ['a man holding his arm', 'Ich kann den Arm nicht bewegen.']]),
        au('kb/2-20', 'KB 10b', 'Patient 1: what must he not do today?', ['eat', 'drink tea', 'sleep']),
        au('kb/2-21', 'KB 10b', 'Patient 2: what is she not allowed to do?', ['have a bath or wash her hair', 'have a short shower', 'drink tea']),
        au('kb/2-22', 'KB 10b', 'Patient 3: where does he have to go?', ['to the hospital', 'to work', 'to the pharmacy']),
        ty('KB 10c', 'What does the doctor say? (Sie, nicht dürfen)', 'Herr Kaya hat Rückenschmerzen: lange sitzen', '[Sie|Herr Kaya, Sie] dürfen nicht lange sitzen.'),
        ty('KB 10c', 'What does the doctor say? (du, müssen)', 'Pia, 8 Jahre, hat Husten: im Bett bleiben', '[Du|Pia, du] musst im Bett bleiben.'),
        ty('KB 10c', 'What does the doctor say? (du, nicht dürfen)', 'Pia, 8 Jahre, hat Fieber: Fußball spielen', ['[Du|Pia, du] darfst nicht Fußball spielen.', '[Du|Pia, du] darfst keinen Fußball spielen.']),
        or('KB 11', 'Role play: put the dialogue in order', 'The doctor speaks first.', 'Guten Tag. Was tut Ihnen weh?|Mein Hals. Und ich habe Kopfschmerzen.|Seit wann haben Sie die Schmerzen?|Seit drei Tagen.|Ich gebe Ihnen ein Rezept für Tabletten.|Darf ich zur Arbeit gehen?|Nein, Sie müssen bis Freitag zu Hause bleiben.'),
        sp('KB 11', 'Play the patient', 'Ich habe seit drei Tagen Bauchschmerzen. Was darf ich essen?'),
        mc('ÜB 10a', 'Doctor or patient?', '„Seit wann haben Sie Fieber?“', ['Arzt', 'Patientin']),
        mc('ÜB 10a', 'Doctor or patient?', '„Meine Ohren tun so weh.“', ['Patientin', 'Arzt']),
        mc('ÜB 10a', 'Doctor or patient?', '„Machen Sie bitte den Mund auf.“', ['Arzt', 'Patientin']),
        au('ub/2-15', 'ÜB 10b', 'How long has the patient had a fever?', ['for two days', 'for a week', 'since this morning']),
        au('ub/2-15', 'ÜB 10b', 'Can he or she go to work?', ['No, the patient has to stay in bed.', 'Yes, from tomorrow.', 'Yes, but not for long.']),
        mc('ÜB 10c', 'What does NOT fit?', '', ['der Verband', 'der Husten', 'der Schnupfen', 'das Fieber']),
        mc('ÜB 10c', 'What does NOT fit?', '', ['rauchen', 'viel schlafen', 'Tee trinken', 'Medikamente nehmen']),
        mc('ÜB 10d', 'What does it mean?', 'Sie dürfen hier nicht rauchen.', ['You must not smoke here.', 'You don\'t have to smoke here.', 'You may smoke here.']),
        cl('ÜB 10e', 'dürfen', 'Ich habe Fieber. Ich ___ nicht baden.', 'darf'),
        cl('ÜB 10e', 'dürfen', 'Das Baby schläft. Ihr ___ nicht so laut sein.', 'dürft'),
        cl('ÜB 10e', 'dürfen', 'Der Test ist fertig, du ___ jetzt nach Hause gehen.', 'darfst'),
        cl('ÜB 10f', '(nicht) dürfen or müssen?', 'Mein Rücken tut weh. Die Ärztin sagt, ich ___ nichts Schweres tragen, aber ich ___ jeden Tag spazieren gehen.', ['darf, muss', 'darf, soll'], 'Forbidden → darf nichts; necessary → muss.'),
        cl('ÜB 10f', '(nicht) dürfen or müssen?', '○ Wie lange ___ ich im Krankenhaus bleiben? ● Bis Freitag. Dann ___ Sie nach Hause gehen.', 'muss, dürfen'),
        ma('ÜB 11a', 'In the pharmacy', [['tablet', 'die Tablette'], ['plaster', 'das Pflaster'], ['injection', 'die Spritze'], ['drops', 'die Tropfen'], ['ointment', 'die Salbe']]),
        ma('ÜB 11b', 'What goes together?', [['zweimal täglich eine Tablette', 'nehmen'], ['jeden Tag den Verband', 'wechseln'], ['eine Spritze', 'bekommen'], ['zehn Tropfen in das Wasser', 'geben']]),
        au('ub/2-16', 'ÜB 11b', 'Listen. What should the patient change every day?', ['the bandage', 'the tablets', 'the plaster']),
        ty('ÜB 11c', 'E-mail to a colleague: write one sentence', 'Write: I had an accident and my arm hurts.', ['Ich hatte einen Unfall und mein Arm tut [sehr |]weh.']),
        ty('ÜB 11c', 'E-mail to a colleague: write one sentence', 'Write: I have to stay at home. (müssen)', 'Ich muss zu Hause bleiben.'),
      ],
    },
    {
      id: 'c8-l7', title: 'Hausmittel und Berufe', sub: 'Health tips · working out new words', book: 'KB S. 96–97 · ÜB S. 106', words: W(85, 94).concat(W(103, 111)),
      items: [
        ma('KB 12a', 'What helps? What do you think?', [['Husten', 'Tee mit Honig'], ['nicht schlafen können', 'warme Milch'], ['Schnupfen', 'eine heiße Suppe'], ['Zahnschmerzen', 'eine Nelke']]),
        mc('KB 12b', 'Which tip fits?', 'Nora: Ich liege oft bis zwei Uhr wach. Was kann ich machen?', ['Trink abends keinen Kaffee und lies ein Buch im Bett.', 'Trink viel Wasser und iss Obst.', 'Geh bitte sofort zum Zahnarzt.']),
        mc('KB 12b', 'Which tip fits?', 'Kemal: Mein Hals tut weh und ich habe Schnupfen. Hat jemand ein Hausmittel?', ['Koch Tee mit Ingwer und trink ihn heiß.', 'Steh früh auf, dann bist du abends müde.', 'Bewege das Bein nicht so viel.']),
        ty('KB 12c', 'Write a tip (du)', 'Problem: Ich habe oft Kopfschmerzen. (viel Wasser trinken)', ['Trink viel Wasser!', 'Du [musst|sollst] viel Wasser trinken.']),
        mc('KB 13a', 'Who works in an ambulance and helps after accidents?', JOBS, ['Karim', 'Marta', 'Til', 'Selin']),
        mc('KB 13a', 'What is Selin\'s job?', JOBS, ['Laborantin', 'Krankenpflegerin', 'Physiotherapeutin']),
        mc('KB 13a', 'What does Til do?', JOBS, ['exercises with patients', 'blood tests', 'bandages']),
        mc('KB 13b', 'Take the word apart: der Hustensaft', '', ['a syrup for a cough', 'a cough after drinking juice', 'a juice bar']),
        mc('KB 13b', 'Which strategy helps with "Physiotherapie"?', '', ['It is an international word.', 'The word has an umlaut.', 'It starts with a capital letter.']),
        mc('KB 13c', 'Which word does NOT belong to "Krankenhaus"?', '', ['die Speisekarte', 'die Patientin', 'der Verband', 'das Labor']),
        au('ub/2-17', 'ÜB 12', 'Listen to the problem. Which tip fits best?', ['Trink einen Tee mit Kräutern. Dann geht das Fieber weg.', 'Ich bringe dir meine Tabletten. Die sind super.', 'Geh joggen, das hilft gegen Husten.'], 'The speaker has a fever and cannot take any more tablets.'),
        ma('ÜB 13a', 'What does the compound mean?', [['die Schlaftablette', 'eine Tablette zum Schlafen'], ['der Augenarzt', 'ein Arzt für die Augen'], ['die Rückenschmerzen', 'Schmerzen im Rücken'], ['der Motorradunfall', 'ein Unfall mit dem Motorrad']]),
        cl('ÜB 13a', 'Which article?', '___ Hustensaft (der Husten + der Saft)', 'der'),
        cl('ÜB 13a', 'Which article?', '___ Zahnärztin (der Zahn + die Ärztin)', 'die', 'The last word gives the article.'),
        ty('ÜB 13b', 'Which job? (with article)', 'Er hilft den Patienten im Krankenhaus und gibt ihnen Medikamente.', ['der Krankenpfleger', 'Krankenpfleger'], 'der Krankenpfleger'),
        ty('ÜB 13b', 'Which job? (with article)', 'Sie macht mit den Patienten Übungen.', ['die Physiotherapeutin', 'Physiotherapeutin']),
        rf('ÜB 13c', 'Dr. Lena Brandt · Augenärztin\nMo–Do 8–13 Uhr\n\nEs ist Freitag, 10 Uhr. Die Praxis ist offen.', false, 'Mo–Do = Monday to Thursday.'),
        rf('ÜB 13c', 'Linden-Apotheke · Notdienst\nvom 3.5., 20 Uhr, bis 4.5., 8 Uhr\n\nEs ist der dritte Mai, 23 Uhr. Sie können hier Tabletten kaufen.', true, 'Notdienst = open at night for emergencies.'),
      ],
    },
    {
      id: 'c8-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 107)', book: 'ÜB S. 107',
      items: [
        au('ub/2-18', 'ÜB R1', 'The fitness app: what comes first?', ['getting up', 'cooking', 'going to bed']),
        au('ub/2-18', 'ÜB R1', 'And what comes last?', ['going to bed', 'running', 'eating breakfast']),
        ty('ÜB R2', 'Describe a person', 'Write: I think the man is 60 years old and 1.80 m tall. (digits)', ['Ich glaube, der Mann ist 60[ Jahre alt|] und 1,80 [m |Meter |]groß.', 'Ich glaube, der Mann ist 60[ Jahre alt|] und [er |]ist 1,80 [m |Meter |]groß.']),
        ty('ÜB R3', 'At the doctor\'s: describe your problem', 'Write: I have a headache and a fever.', 'Ich habe Kopfschmerzen und Fieber.'),
        ty('ÜB R3', 'At the doctor\'s: ask', 'Write: How long do I have to stay at home?', 'Wie lange muss ich zu Hause bleiben?'),
        mc('ÜB R3', 'You are the doctor. What do you ask first?', '', ['Was tut Ihnen weh?', 'Wie viel wiegen Sie?', 'Dürfen Sie schlafen?']),
      ],
    },
    {
      id: 'c8-test', kind: 'test', title: 'Kapiteltest 8', sub: '20 random questions · 60% to pass', book: '', pick: 20,
      items: [
        mc('', 'Imperative with du', 'schlafen', ['Schlaf gut!', 'Schläf gut!', 'Schläfst gut!']),
        mc('', 'Imperative with Sie', 'aufmachen', ['Machen Sie die Tür auf!', 'Macht Sie die Tür auf!', 'Sie machen auf die Tür!']),
        mc('', 'Imperative with ihr', 'sein', ['Seid leise!', 'Seien leise!', 'Sei leise!']),
        mc('', 'Forbidden: choose', 'Hier ist Rauchen verboten.', ['Sie dürfen hier nicht rauchen.', 'Sie müssen hier nicht rauchen.', 'Sie sollen hier rauchen.']),
        mc('', 'The doctor says: "Trinken Sie viel!" You tell a friend:', '', ['Ich soll viel trinken.', 'Ich darf viel trinken.', 'Ich will viel trinken.']),
        mc('', 'Choose', 'Meine Augen ___ weh.', ['tun', 'tut', 'sind']),
        mc('', 'Your friend is ill. You say:', '', ['Gute Besserung!', 'Guten Appetit!', 'Herzlichen Glückwunsch!']),
        mc('', 'Where do you get medicine with a prescription?', '', ['in der Apotheke', 'in der Bäckerei', 'im Labor']),
        mc('', 'What do you hear with?', '', ['mit den Ohren', 'mit den Augen', 'mit der Nase']),
        mc('', 'Which question fits?', '● Eins achtzig.', ['Wie groß sind Sie?', 'Wie alt sind Sie?', 'Wie viel wiegen Sie?']),
        mc('', 'Read and answer', 'Lara hat Fieber und Husten. Sie war beim Arzt. Sie muss drei Tage im Bett bleiben und darf nicht zur Schule gehen. Tee ist erlaubt.\n\nWas darf Lara?', ['Tee trinken', 'zur Schule gehen', 'früh aufstehen und spielen']),
        cl('', 'Imperative (du)', '___ bitte eine Tablette! (nehmen)', 'Nimm'),
        cl('', 'Imperative (du)', '___ nicht so lange! (arbeiten)', 'Arbeite'),
        cl('', 'dürfen', '○ ___ ich hier parken? ● Nein, das ist verboten.', 'Darf'),
        cl('', 'sollen', 'Mama sagt, du ___ nach Hause kommen.', 'sollst'),
        cl('', 'Complete', 'Mir ist ___. Ich kann nichts essen.', 'schlecht'),
        ty('', 'Plural (with die)', 'der Fuß', 'die Füße'),
        ty('', 'Plural (with die)', 'das Auge', 'die Augen'),
        ty('', 'Translate', 'My back hurts.', ['Mein Rücken tut weh.', 'Ich habe Rückenschmerzen.']),
        ty('', 'Translate (Sie)', 'Stay in bed!', 'Bleiben Sie im Bett!'),
        or('', 'Build the sentence', 'You must not go to work.', 'Sie|dürfen|nicht|zur Arbeit|gehen.', { extra: ['müssen'] }),
        or('', 'Build the sentence', 'I should change the bandage every day.', 'Ich|soll|jeden Tag|den Verband|wechseln.', { alt: ['Ich soll den Verband jeden Tag wechseln.'] }),
        di('', 'Ich habe seit gestern Halsschmerzen.'),
        di('', 'Bewegen Sie bitte den Arm.'),
      ],
    },
  ],
};
