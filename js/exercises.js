// Exercise renderers. Each returns { check(): {ok, answer, note} | null, ready(): bool }.
import { say, canSpeak, canRecognize, listen, makePlayer } from './audio.js';
import { state } from './store.js';
import { t } from './i18n.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- answer comparison ----
function norm(s) {
  return String(s)
    .replace(/[‘’‚‛´`]/g, "'")
    .replace(/[“”„]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s*([,.!?;:])\s*/g, '$1 ')
    .trim()
    .replace(/[.!?;:,]+$/g, '')
    .trim();
}
const fold = s => s.toLowerCase();
const deUmlaut = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');

export function compare(input, answers) {
  const list = Array.isArray(answers) ? answers : [answers];
  const n = norm(input);
  if (!n) return { ok: false };
  for (const a of list) if (norm(a) === n) return { ok: true };
  for (const a of list) if (fold(norm(a)) === fold(n)) return { ok: true, note: 'Watch the capital letters: ' + norm(a) };
  for (const a of list) if (fold(deUmlaut(norm(a))) === fold(deUmlaut(n))) return { ok: true, note: 'Watch the spelling (ä ö ü ß): ' + norm(a) };
  return { ok: false };
}

// ---- helpers ----
function sayButtons(text) {
  if (!canSpeak || !text) return '';
  return `<div class="row" style="gap:8px;margin-bottom:6px">
    <button type="button" class="speak-btn" data-say="${esc(text)}">${t('listen_btn')}</button>
    <button type="button" class="speak-btn slow" data-say-slow="${esc(text)}">${t('slow_btn')}</button></div>`;
}
function wireSay(root) {
  root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  root.querySelectorAll('[data-say-slow]').forEach(b => b.onclick = () => say(b.dataset.saySlow, true));
}
function umlautBar(input) {
  const bar = document.createElement('div');
  bar.className = 'umlauts';
  for (const ch of ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü']) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = ch;
    b.onmousedown = e => e.preventDefault();
    b.onclick = () => {
      const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? s;
      input.value = input.value.slice(0, s) + ch + input.value.slice(e);
      input.focus(); input.setSelectionRange(s + 1, s + 1);
      input.dispatchEvent(new Event('input'));
    };
    bar.appendChild(b);
  }
  return bar;
}
function header(ex, label) {
  return `<div class="q-label">${esc(label)}${ex.ref ? ` <span class="ref">${esc(ex.ref)}</span>` : ''}</div>
    <p class="q">${esc(ex.q)}</p>`;
}
const promptHtml = p => p ? `<div class="prompt">${p}</div>` : '';
// prompt text may contain ___ for a blank; escape everything else
const fmtPrompt = t => t == null ? '' : esc(t).replace(/___/g, '<span class="blank">&nbsp;</span>').replace(/\n/g, '<br>');

// ---- renderers ----
const R = {};

R.info = (ex, el) => {
  el.innerHTML = `<div class="q-label">${t('lbl_tip')}</div><p class="q">${esc(ex.title)}</p>
    <div class="info-card">${ex.html}</div>`;
  wireSay(el);
  return { ready: () => true, check: () => ({ ok: true, info: true }) };
};

R.mc = (ex, el) => {
  const order = shuffle(ex.opts.map((o, i) => i));
  el.innerHTML = header(ex, ex.label || t('lbl_mc')) +
    (ex.say ? sayButtons(ex.say) : '') +
    promptHtml(fmtPrompt(ex.prompt)) +
    `<div class="opts">${order.map(i => `<button type="button" class="opt" data-i="${i}">${esc(ex.opts[i])}</button>`).join('')}</div>`;
  wireSay(el);
  if (ex.say && ex.autoplay !== false) setTimeout(() => say(ex.say), 250);
  let sel = null;
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    el.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
    b.classList.add('sel'); sel = +b.dataset.i;
    el.dispatchEvent(new Event('change'));
  });
  return {
    ready: () => sel !== null,
    check: () => {
      const ok = sel === ex.a;
      el.querySelectorAll('.opt').forEach(b => {
        b.disabled = true;
        if (+b.dataset.i === ex.a) b.classList.add('right');
        else if (+b.dataset.i === sel) b.classList.add('wrong');
      });
      return { ok, answer: ex.opts[ex.a] };
    },
  };
};

// typing: translate, cloze, dictation (listen), question-answer
function typing(ex, el, label, extraTop = '') {
  el.innerHTML = header(ex, label) + extraTop + promptHtml(fmtPrompt(ex.prompt)) +
    `<textarea class="answer" rows="${ex.rows || 2}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(ex.ph || t('ph_type'))}"></textarea>`;
  const ta = el.querySelector('textarea');
  ta.after(umlautBar(ta));
  ta.addEventListener('input', () => el.dispatchEvent(new Event('change')));
  ta.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); el.dispatchEvent(new Event('submit')); } });
  setTimeout(() => { if (matchMedia('(pointer:fine)').matches) ta.focus(); }, 50);
  wireSay(el);
  return {
    ready: () => ta.value.trim().length > 0,
    check: () => {
      ta.disabled = true;
      const r = compare(ta.value, ex.a);
      const first = Array.isArray(ex.a) ? ex.a[0] : ex.a;
      return { ...r, answer: first };
    },
  };
}
R.type = (ex, el) => typing(ex, el, ex.label || t('lbl_type'), ex.say ? sayButtons(ex.say) : '');
R.cloze = (ex, el) => typing({ ...ex, rows: 1, ph: ex.ph || t('ph_cloze') }, el, ex.label || t('lbl_cloze'));
R.dictation = (ex, el) => {
  const r = typing({ ...ex, ph: t('ph_dict') }, el, ex.label || t('lbl_dict'), sayButtons(ex.say));
  setTimeout(() => say(ex.say), 300);
  return r;
};

R.order = (ex, el) => {
  const words = ex.words || ex.a.replace(/[.!?]$/, '').split(' ');
  const pool = shuffle([...words, ...(ex.extra || [])].map((w, i) => ({ w, i })));
  el.innerHTML = header(ex, ex.label || t('lbl_order')) + (ex.say ? sayButtons(ex.say) : '') + promptHtml(fmtPrompt(ex.prompt)) +
    `<div class="answer-line"></div><div class="tiles"></div>`;
  wireSay(el);
  const line = el.querySelector('.answer-line'), tiles = el.querySelector('.tiles');
  const chosen = [];
  const draw = () => {
    line.innerHTML = ''; tiles.innerHTML = '';
    chosen.forEach((t, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.textContent = t.w;
      b.onclick = () => { chosen.splice(k, 1); draw(); el.dispatchEvent(new Event('change')); };
      line.appendChild(b);
    });
    pool.forEach(t => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'tile' + (chosen.includes(t) ? ' used' : ''); b.textContent = t.w;
      b.onclick = () => { if (!chosen.includes(t)) { chosen.push(t); draw(); el.dispatchEvent(new Event('change')); } };
      tiles.appendChild(b);
    });
  };
  draw();
  return {
    ready: () => chosen.length > 0,
    check: () => {
      el.querySelectorAll('.tile').forEach(b => b.disabled = true);
      const built = chosen.map(t => t.w).join(' ');
      const answers = [ex.a, ...(ex.alt || [])];
      const r = compare(built, answers.map(a => a.replace(/[.!?]$/, '')));
      return { ok: r.ok && !r.note, answer: ex.a };
    },
  };
};

R.match = (ex, el) => {
  const left = shuffle(ex.pairs.map((p, i) => ({ t: p[0], i })));
  const right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
  el.innerHTML = header({ q: ex.q || t('q_pairs') }, ex.label || t('lbl_match')) + `<div class="match"></div>`;
  const grid = el.querySelector('.match');
  let pickL = null, pickR = null, found = 0, mistakes = 0;
  const rows = Math.max(left.length, right.length);
  const btns = [];
  for (let k = 0; k < rows; k++) {
    for (const [side, arr] of [['L', left], ['R', right]]) {
      const item = arr[k];
      const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = item.t;
      b.dataset.side = side; b.dataset.i = item.i;
      b.onclick = () => {
        if (b.classList.contains('gone')) return;
        if (side === 'L') { pickL = b; if (ex.speakLeft !== false) say(item.t); } else pickR = b;
        btns.forEach(x => x.dataset.side === side && x.classList.remove('sel'));
        b.classList.add('sel');
        if (pickL && pickR) {
          const a = pickL, c = pickR; pickL = pickR = null;
          if (a.dataset.i === c.dataset.i) {
            a.classList.replace('sel', 'right'); c.classList.replace('sel', 'right');
            setTimeout(() => { a.classList.add('gone'); c.classList.add('gone'); }, 350);
            found++;
            if (found === ex.pairs.length) el.dispatchEvent(new Event('change'));
          } else {
            mistakes++;
            a.classList.replace('sel', 'wrong'); c.classList.replace('sel', 'wrong');
            setTimeout(() => { a.classList.remove('wrong'); c.classList.remove('wrong'); }, 500);
          }
        }
      };
      btns.push(b); grid.appendChild(b);
    }
  }
  return {
    ready: () => found === ex.pairs.length,
    check: () => ({ ok: mistakes === 0, soft: true, answer: mistakes ? t('wrong_taps', mistakes) : '' }),
  };
};

R.speak = (ex, el) => {
  if (!canRecognize || !state.settings.speaking) return null; // skipped
  el.innerHTML = header({ q: ex.q || t('q_speak') }, ex.label || t('lbl_speak')) +
    sayButtons(ex.a) + promptHtml(esc(ex.prompt || ex.a)) +
    `<button type="button" class="mic" aria-label="${t('mic_label')}">🎤</button><div class="heard muted">${t('mic_hint')}</div>
     <p class="small muted" style="text-align:center"><button type="button" class="btn ghost" data-skip>${t('cant_speak')}</button></p>`;
  wireSay(el);
  const mic = el.querySelector('.mic'), heard = el.querySelector('.heard');
  let best = '', ok = false, skipped = false, rec = null;
  const target = norm(ex.a).toLowerCase().replace(/[^a-zäöüß0-9 ]/g, '');
  const score = s => {
    const w1 = target.split(' '), w2 = s.toLowerCase().replace(/[^a-zäöüß0-9 ]/g, '').split(' ');
    const hit = w1.filter(w => w2.includes(w)).length;
    return hit / w1.length;
  };
  mic.onclick = () => {
    if (rec) { rec.stop(); return; }
    mic.classList.add('on'); heard.textContent = '…';
    rec = listen((alts, final) => {
      const top = alts.reduce((a, b) => score(b) > score(a) ? b : a, alts[0]);
      heard.textContent = top;
      if (final) { best = top; ok = score(top) >= 0.75; el.dispatchEvent(new Event('change')); }
    }, () => { mic.classList.remove('on'); rec = null; });
  };
  el.querySelector('[data-skip]').onclick = () => { skipped = true; el.dispatchEvent(new Event('submit')); };
  return {
    ready: () => !!best || skipped,
    check: () => skipped ? { ok: true, skipped: true } : { ok, answer: ex.a, note: ok ? '' : t('we_heard', best) },
  };
};

R.audio = (ex, el) => {
  if (!state.settings.listening) return null;
  // book-audio question: mc or type after listening to a track
  const sub = ex.type === 'type' ? R.type : ex.type === 'cloze' ? R.cloze : R.mc;
  const wrap = document.createElement('div');
  const player = document.createElement('div');
  el.innerHTML = '';
  el.appendChild(player);
  el.appendChild(wrap);
  makePlayer(ex.src, player);
  const inner = sub({ ...ex, label: ex.label || `${t('lbl_listen')} · ${ex.track || ''}`, say: null }, wrap);
  wrap.addEventListener('change', () => el.dispatchEvent(new Event('change')));
  wrap.addEventListener('submit', () => el.dispatchEvent(new Event('submit')));
  return inner;
};

export function render(ex, el) {
  const f = R[ex.t];
  if (!f) throw new Error('Unknown exercise type ' + ex.t);
  return f(ex, el);
}
