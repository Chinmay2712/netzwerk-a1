import { state, save, onChange, finishLesson, currentStreak, todayXp, srsGrade, srsDue, srsSeen, initAuth, getSupabase, resetProgress, pull } from './store.js';
import * as store from './store.js';
import { render, esc } from './exercises.js';
import { say, stopAll, canRecognize, cacheTracks, cachedCount } from './audio.js';
import { UNITS, PLANNED } from '../data/course.js';

const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);

const allLessons = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unit: u })));
const findLesson = id => allLessons.find(l => l.id === id);
const allWords = UNITS.flatMap(u => u.words.map(w => ({ ...w, unit: u })));

// ---------- router ----------
const routes = {
  '': viewHome,
  lesson: viewLesson,
  words: viewWords,
  review: viewReview,
  grammar: viewGrammar,
  profile: viewProfile,
};
function route() {
  stopAll();
  document.onkeydown = null;
  inLesson = false;
  const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  document.body.classList.toggle('in-lesson', name === 'lesson' || name === 'review');
  document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active',
    (a.dataset.tab === 'learn' && !name) || a.dataset.tab === name || (a.dataset.tab === 'words' && name === 'review')));
  (routes[name] || viewHome)(arg ? decodeURIComponent(arg) : undefined);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
let inLesson = false;
onChange(() => { if (!inLesson && !document.body.classList.contains('in-lesson')) route(); });

// ---------- home ----------
function statsBar() {
  const goal = state.settings.goal;
  const xp = todayXp();
  return `<div class="stats">
      <span class="pill" title="Tage in Folge">🔥 ${currentStreak()} ${currentStreak() === 1 ? 'Tag' : 'Tage'}</span>
      <span class="pill" title="Gesamt-XP">${state.xp} XP</span>
      <span class="pill" title="Wörter zum Wiederholen">▤ ${srsDue(allWords.map(w => w.id)).length}</span>
    </div>
    <div class="small muted">Tagesziel: ${Math.min(xp, goal)} / ${goal} XP</div>
    <div class="goal"><div style="width:${Math.min(100, xp / goal * 100)}%"></div></div>`;
}

function nextLessonId() {
  const l = allLessons.find(l => !state.lessons[l.id]?.done);
  return l?.id;
}

function viewHome() {
  const next = nextLessonId();
  let html = `<h1>Netzwerk neu A1</h1>${statsBar()}`;
  if (next) {
    const l = findLesson(next);
    html += `<div class="card"><div class="small muted">Weiter lernen</div>
      <b>Kapitel ${l.unit.n}: ${esc(l.title)}</b>
      <div class="book-ref">${esc(l.book || '')}</div>
      <div style="margin-top:10px"><a class="btn block" href="#/lesson/${l.id}">Start</a></div></div>`;
  }
  for (const u of UNITS) {
    html += `<div class="unit-head"><span class="num">${u.n}</span><h2>${esc(u.title)}</h2></div>
      <div class="small muted">${esc(u.goals)}</div>`;
    u.lessons.forEach((l, i) => {
      const p = state.lessons[l.id];
      const cls = p?.done ? 'done' : l.id === next ? 'next' : '';
      const mark = p?.done ? '✓' : l.kind === 'test' ? '★' : l.kind === 'listen' ? '♪' : i + 1;
      html += `<a class="lesson-row ${cls}" href="#/lesson/${l.id}" style="text-decoration:none;color:inherit">
        <span class="dot">${mark}</span>
        <span class="lt"><b>${esc(l.title)}${l.kind === 'test' ? '<span class="tag">Test</span>' : ''}${l.kind === 'listen' ? '<span class="tag">Audio</span>' : ''}</b>
        <span>${esc(l.sub || '')}${l.book ? ' · ' + esc(l.book) : ''}</span></span>
        <span class="score">${p ? p.best + '%' : ''}</span></a>`;
    });
  }
  if (PLANNED.length) {
    html += `<h2 class="muted">Bald verfügbar</h2>`;
    for (const p of PLANNED) html += `<div class="lesson-row locked"><span class="dot">${p.n}</span><span class="lt"><b>${esc(p.title)}</b><span>${esc(p.sub || '')}</span></span></div>`;
  }
  app.innerHTML = html;
}

// ---------- lesson player ----------
function buildQueue(lesson) {
  let items = lesson.items.slice();
  if (lesson.kind === 'test' && lesson.pick) {
    const pool = items.slice();
    items = [];
    while (items.length < lesson.pick && pool.length) items.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return items.map((ex, i) => ({ ex, i, retry: false }));
}

function viewLesson(id) {
  const lesson = findLesson(id);
  if (!lesson) { location.hash = '#/'; return; }
  inLesson = true;
  const queue = buildQueue(lesson);
  const total = queue.filter(q => q.ex.t !== 'info').length || 1;
  let done = 0, firstTry = 0, graded = 0;
  const mistakes = new Set();

  app.innerHTML = `<div class="lesson-top"><button class="x" aria-label="Beenden">✕</button>
      <div class="bar"><div style="width:0%"></div></div></div>
    <div class="book-ref" style="margin:-10px 0 14px">Kapitel ${lesson.unit.n} · ${esc(lesson.title)}${lesson.book ? ' · ' + esc(lesson.book) : ''}</div>
    <div id="ex"></div>
    <div class="lesson-foot" id="foot"></div>`;
  $('.x').onclick = () => { if (done === 0 || confirm('Lektion beenden? Dein Fortschritt in dieser Lektion geht verloren.')) { inLesson = false; location.hash = '#/'; } };
  const bar = $('.bar > div'), foot = $('#foot');
  let exEl = $('#ex');

  function next() {
    stopAll();
    bar.style.width = (done / total * 100) + '%';
    const item = queue.shift();
    if (!item) return finish();
    const fresh = exEl.cloneNode(false); exEl.replaceWith(fresh); exEl = fresh;
    const host = fresh;
    let ctl;
    try { ctl = render(item.ex, host); } catch (e) { console.error(e); ctl = null; }
    if (!ctl) { // skipped type (e.g. mic off)
      if (item.ex.t !== 'info') done++;
      return next();
    }
    const isInfo = item.ex.t === 'info';
    foot.className = 'lesson-foot';
    foot.innerHTML = `<button class="btn block" id="go" ${isInfo ? '' : 'disabled'}>${isInfo ? 'Weiter' : 'Prüfen'}</button>`;
    const go = $('#go');
    let checked = false;
    const doCheck = () => {
      if (checked) return next2();
      if (!ctl.ready()) return;
      checked = true;
      const r = ctl.check();
      if (r.info) return next2();
      if (r.skipped) { done++; return next2(); }
      if (!item.retry) { graded++; if (r.ok) firstTry++; }
      if (r.ok) done++;
      else { mistakes.add(item.i); queue.push({ ...item, retry: true }); }
      foot.className = 'lesson-foot ' + (r.ok ? 'ok' : 'bad');
      const tip = item.ex.tip ? `<div class="small" style="margin-top:6px">💡 ${esc(item.ex.tip)}</div>` : '';
      const ans = r.answer ? `${r.ok ? '' : 'Richtig: '}<b>${esc(r.answer)}</b>` : '';
      const en = item.ex.en ? `<div class="small muted">${esc(item.ex.en)}</div>` : '';
      foot.innerHTML = `<div class="fb-title">${r.ok ? (r.note ? 'Fast perfekt!' : 'Richtig!') : 'Nicht ganz.'}</div>
        <div class="fb-text">${r.ok && !r.note && !item.ex.tip && !r.soft ? '' : ans}${en}${r.note ? `<span class="note">${esc(r.note)}</span>` : ''}${tip}</div>
        <button class="btn block" id="go">Weiter</button>`;
      $('#go').onclick = next2;
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    };
    const next2 = () => next();
    go.onclick = doCheck;
    host.addEventListener('change', () => { if (!checked) go.disabled = !ctl.ready(); });
    host.addEventListener('submit', () => { if (!checked && ctl.ready()) doCheck(); });
    document.onkeydown = e => {
      if (e.key === 'Enter' && document.activeElement?.tagName !== 'TEXTAREA') {
        if (checked) { e.preventDefault(); next2(); }
        else if (ctl.ready()) { e.preventDefault(); doCheck(); }
      }
    };
  }

  function finish() {
    document.onkeydown = null;
    const pct = graded ? Math.round(firstTry / graded * 100) : 100;
    const xp = 10 + Math.round(pct / 10) + (lesson.kind === 'test' ? 10 : 0);
    // seed this lesson's words into the review deck
    (lesson.words || []).forEach(w => { if (!srsSeen(w)) srsGrade(w, true); });
    finishLesson(lesson.id, pct, xp);
    inLesson = false;
    const passed = lesson.kind !== 'test' || pct >= 60;
    app.innerHTML = `<div class="result">
      <div class="small muted">Kapitel ${lesson.unit.n} · ${esc(lesson.title)}</div>
      <div class="big">${pct}%</div>
      <p><b>${lesson.kind === 'test' ? (passed ? 'Test bestanden!' : 'Noch nicht bestanden. Wiederhole die Lektionen und versuch es nochmal.') : pct >= 80 ? 'Super gemacht!' : pct >= 50 ? 'Gut! Übung macht den Meister.' : 'Weiter üben, das wird!'}</b></p>
      <div class="result-grid">
        <div class="card"><b>+${xp}</b><span class="small muted">XP</span></div>
        <div class="card"><b>🔥 ${currentStreak()}</b><span class="small muted">Tage in Folge</span></div>
      </div>
      ${lesson.kind === 'test' ? '<p class="small muted">Test: 60% to pass. A1 exam pass mark is 60% too.</p>' : ''}
      <div class="row"><a class="btn ghost" href="#/lesson/${lesson.id}">Nochmal</a><a class="btn" href="#/">Weiter</a></div>
    </div>`;
    bar.style.width = '100%';
  }
  next();
}

// ---------- words / flashcards ----------
function viewWords() {
  const due = srsDue(allWords.map(w => w.id));
  let html = `<h1>Wörter</h1>
    <div class="card"><b>${due.length}</b> ${due.length === 1 ? 'Wort ist' : 'Wörter sind'} heute dran.
    <p class="small muted" style="margin:6px 0 10px">Words from lessons you've finished come back here at growing intervals (1, 2, 4, 8… days). Words you miss start again.</p>
    <a class="btn block" href="#/review" ${due.length ? '' : 'style="pointer-events:none;opacity:.45"'}>Wiederholen</a>
    <a class="btn ghost block" style="margin-top:8px" href="#/review/all">Alle Wörter üben</a></div>`;
  for (const u of UNITS) {
    html += `<h2>Kapitel ${u.n}: ${esc(u.title)}</h2><table class="word-list">`;
    for (const w of u.words) {
      const s = state.srs[w.id];
      html += `<tr><td><button class="speak-btn" style="padding:4px 8px;margin:0" data-say="${esc(w.de)}">🔊</button></td><td>${esc(w.de)}${w.pl ? `<div class="small muted">Pl. ${esc(w.pl)}</div>` : ''}</td><td>${esc(w.en)}</td><td class="box-badge">${s ? 'Stufe ' + s.box : ''}</td></tr>`;
    }
    html += `</table>`;
  }
  app.innerHTML = html;
  app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
}

function viewReview(arg) {
  const ids = arg === 'all' ? allWords.map(w => w.id) : srsDue(allWords.map(w => w.id));
  const deck = ids.map(id => allWords.find(w => w.id === id)).sort(() => Math.random() - .5).slice(0, 20);
  if (!deck.length) { location.hash = '#/words'; return; }
  inLesson = true;
  let k = 0, right = 0;
  app.innerHTML = `<div class="lesson-top"><button class="x">✕</button><div class="bar"><div style="width:0%"></div></div></div><div id="card"></div><div class="lesson-foot" id="foot"></div>`;
  $('.x').onclick = () => { inLesson = false; save(); location.hash = '#/words'; };
  const showCard = () => {
    $('.bar > div').style.width = (k / deck.length * 100) + '%';
    if (k >= deck.length) {
      inLesson = false;
      store.addXp(Math.max(2, right));
      save();
      app.innerHTML = `<div class="result"><div class="big">${right}/${deck.length}</div><p><b>Wiederholung fertig!</b></p><a class="btn" href="#/words">Zurück</a></div>`;
      return;
    }
    const w = deck[k];
    const deFirst = Math.random() < 0.5;
    $('#card').innerHTML = `<div class="card flash"><div>${esc(deFirst ? w.de : w.en)}</div><div class="en" id="back" style="visibility:hidden">${esc(deFirst ? w.en : w.de)}${w.pl ? `<div class="small">Pl. ${esc(w.pl)}</div>` : ''}</div></div>
      <p class="small muted" style="text-align:center">${deFirst ? 'What does it mean?' : 'Wie heißt das auf Deutsch? (say it in your head, with der/die/das)'}</p>`;
    if (deFirst) say(w.de);
    $('#foot').innerHTML = `<button class="btn block" id="flip">Aufdecken</button>`;
    $('#flip').onclick = () => {
      $('#back').style.visibility = 'visible';
      if (!deFirst) say(w.de);
      $('#foot').innerHTML = `<div class="row"><button class="btn danger" id="no">Wusste ich nicht</button><button class="btn" id="yes">Wusste ich</button></div>`;
      $('#no').onclick = () => { srsGrade(w.id, false); k++; showCard(); };
      $('#yes').onclick = () => { srsGrade(w.id, true); right++; k++; showCard(); };
    };
  };
  showCard();
}

// ---------- grammar ----------
function viewGrammar() {
  let html = `<h1>Grammatik</h1><p class="muted small">Short summaries of each chapter's grammar. The book's own overview is at the back of the Kursbuch (p. 152 ff.).</p>`;
  for (const u of UNITS) {
    html += `<h2>Kapitel ${u.n}: ${esc(u.title)}</h2>`;
    for (const g of u.grammar) html += `<details class="card"><summary>${esc(g.title)}</summary><div class="info-card" style="border:0;padding:6px 0 0">${g.html}</div></details>`;
  }
  app.innerHTML = html;
  app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
}

// ---------- profile ----------
async function viewProfile() {
  const u = store.user;
  const st = { synced: 'Synchronisiert ✓', syncing: 'Synchronisiere …', error: 'Sync-Fehler, wird erneut versucht', offline: 'Offline' }[store.syncStatus] || '';
  const doneCount = Object.values(state.lessons).filter(l => l.done).length;
  const tracks = UNITS.flatMap(u => u.tracks || []);
  app.innerHTML = `<h1>Profil</h1>
    <div class="card">${u ? `Eingeloggt als <b>${esc(u.email)}</b><div class="small muted">${st}</div>
      <div class="row" style="margin-top:10px"><button class="btn ghost" id="sync">Jetzt synchronisieren</button><button class="btn ghost" id="logout">Logout</button></div>`
      : `<b>Login</b><p class="small muted">Log in to sync progress between devices and to play the book audio.</p>
      <form id="login"><label for="em">E-Mail</label><input class="field" id="em" type="email" autocomplete="email" required>
      <label for="pw">Passwort</label><input class="field" id="pw" type="password" autocomplete="current-password" minlength="6" required>
      <div id="authmsg"></div>
      <div class="row" style="margin-top:12px"><button class="btn" type="submit">Login</button><button class="btn ghost" type="button" id="signup">Konto erstellen</button></div></form>`}
    </div>
    <div class="card"><b>Statistik</b>
      <div class="small" style="margin-top:6px">${state.xp} XP gesamt · ${doneCount} Lektionen fertig · 🔥 ${currentStreak()} Tage · ${Object.keys(state.srs).length} Wörter gelernt</div></div>
    <div class="card"><b>Einstellungen</b>
      <div class="toggle"><span>Tagesziel</span><select class="field" id="goal" style="width:auto">${[10, 20, 30, 50, 80].map(g => `<option ${g === state.settings.goal ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
      <div class="toggle"><span>Sprechtempo der Stimme</span><select class="field" id="rate" style="width:auto">${[[0.7, 'langsam'], [0.9, 'normal'], [1.05, 'schnell']].map(([v, n]) => `<option value="${v}" ${v === state.settings.rate ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="toggle"><span>Sprechübungen (Mikrofon)${canRecognize ? '' : '<div class="small muted">Not supported in this browser</div>'}</span><input type="checkbox" id="speaking" ${state.settings.speaking ? 'checked' : ''}></div>
      <div class="toggle"><span>Hörübungen mit Buch-Audio</span><input type="checkbox" id="listening" ${state.settings.listening ? 'checked' : ''}></div>
      <div class="toggle"><span>Test-Stimme</span><button class="btn ghost" id="testvoice">🔊 Guten Tag!</button></div>
    </div>
    <div class="card"><b>Offline-Audio</b><div class="small muted" id="offl">…</div>
      <button class="btn ghost block" id="dl" style="margin-top:8px" ${u ? '' : 'disabled'}>Buch-Audio für offline laden</button></div>
    <div class="card"><b>Fortschritt zurücksetzen</b><p class="small muted">Deletes all XP, lesson scores and word progress on every device.</p>
      <button class="btn danger" id="reset">Zurücksetzen</button></div>`;

  $('#goal').onchange = e => { state.settings.goal = +e.target.value; save(); };
  $('#rate').onchange = e => { state.settings.rate = +e.target.value; save(); };
  $('#speaking').onchange = e => { state.settings.speaking = e.target.checked; save(); };
  $('#listening').onchange = e => { state.settings.listening = e.target.checked; save(); };
  $('#testvoice').onclick = () => say('Guten Tag! Wie geht es Ihnen?');
  $('#reset').onclick = () => { if (confirm('Wirklich alles zurücksetzen?')) { resetProgress(); route(); } };
  cachedCount(tracks).then(n => { const el = $('#offl'); if (el) el.textContent = `${n} von ${tracks.length} Hörtexten auf diesem Gerät gespeichert.`; });
  const dl = $('#dl');
  if (dl) dl.onclick = async () => {
    dl.disabled = true;
    const failed = await cacheTracks(tracks, (d, t) => { $('#offl').textContent = `Lade ${d} / ${t} …`; });
    $('#offl').textContent = failed ? `${failed} Dateien fehlgeschlagen. Nochmal versuchen.` : 'Alle Hörtexte offline verfügbar ✓';
    dl.disabled = false;
  };

  if (u) {
    $('#logout').onclick = async () => { const c = await getSupabase(); await c.auth.signOut(); route(); };
    $('#sync').onclick = async () => { await pull(); route(); };
  } else {
    const msg = (t, ok) => { $('#authmsg').innerHTML = `<div class="msg ${ok ? 'ok' : 'err'}">${esc(t)}</div>`; };
    $('#login').onsubmit = async e => {
      e.preventDefault();
      try {
        const c = await getSupabase();
        const { error } = await c.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value });
        if (error) return msg(error.message);
        route();
      } catch (err) { msg('No connection to the server.'); }
    };
    $('#signup').onclick = async () => {
      if (!$('#login').reportValidity()) return;
      try {
        const c = await getSupabase();
        const { data, error } = await c.auth.signUp({ email: $('#em').value.trim(), password: $('#pw').value, options: { emailRedirectTo: location.origin + location.pathname } });
        if (error) return msg(error.message);
        msg(data.session ? 'Konto erstellt ✓' : 'Konto erstellt. Check your email and click the confirmation link, then log in here.', true);
      } catch (err) { msg('No connection to the server.'); }
    };
  }
}

// ---------- boot ----------
route();
initAuth();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
