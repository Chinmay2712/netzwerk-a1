// Small builders shared by the newer chapter files (Kapitel 8 onwards).
// In mc() and au() the first option is always the right one; the app shuffles them.
// `ref` is the book Aufgabe; pass '' for extra practice without a book number.

const base = (ref, t, o, tip) => ({ ...(ref ? { ref } : {}), t, ...o, ...(tip ? { tip } : {}) });
const list = a => (Array.isArray(a) ? a : [a]);
const NUM = ['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];

export const T = (title, html) => ({ t: 'info', title, html });
export const mc = (ref, q, prompt, opts, tip) => base(ref, 'mc', { q, ...(prompt ? { prompt } : {}), opts, a: 0 }, tip);
export const rf = (ref, prompt, right, tip) => base(ref, 'mc', { q: 'Richtig oder falsch?', prompt, opts: ['richtig', 'falsch'], a: right ? 0 : 1 }, tip);
export const ty = (ref, q, prompt, a, tip) => base(ref, 'type', { q, prompt, a: list(a) }, tip);
export const cl = (ref, q, prompt, a, tip) => {
  const n = (prompt.match(/___/g) || []).length;
  return base(ref, 'cloze', { q, prompt, a: list(a), ...(n > 1 ? { ph: `${NUM[n] || n} Antworten, mit Komma …` } : {}) }, tip);
};
// or('KB 1', 'Build the sentence', 'English', 'Ich|gehe|ins Kino.', { extra: ['in'], alt: ['…'] })
export const or = (ref, q, prompt, tiles, more = {}) => {
  const words = tiles.split('|');
  return base(ref, 'order', { q, prompt, a: words.join(' '), words, ...more });
};
export const ma = (ref, q, pairs) => base(ref, 'match', { q, speakLeft: false, pairs });
const track = src => `${src.startsWith('kb') ? 'KB' : 'ÜB'} ${src.slice(3, -4).replace('-', '.')}`;
export const au = (src, ref, q, opts, tip) => base(ref, 'audio', { src: `${src}.mp3`, track: track(`${src}.mp3`), q, opts, a: 0 }, tip);
export const arf = (src, ref, prompt, right, tip) => base(ref, 'audio', { src: `${src}.mp3`, track: track(`${src}.mp3`), q: 'Richtig oder falsch?', prompt, opts: ['richtig', 'falsch'], a: right ? 0 : 1 }, tip);
export const at = (src, ref, q, a, ph, tip) => base(ref, 'audio', { type: 'type', src: `${src}.mp3`, track: track(`${src}.mp3`), q, a: list(a), ph: ph || 'Antwort …' }, tip);
export const di = (ref, say, more = []) => base(ref, 'dictation', { q: 'Listen and write', say, a: [say, ...more] });
export const sp = (ref, q, a) => base(ref, 'speak', { q, a });

const two = n => String(n).padStart(2, '0');
// One word per line: "German ; plural ; English" or "German ; English".
export const vocab = (prefix, text) => text.trim().split('\n').map((line, i) => {
  const p = line.split(';').map(s => s.trim());
  return p.length > 2 ? { id: `${prefix}w${two(i + 1)}`, de: p[0], pl: p[1], en: p[2] } : { id: `${prefix}w${two(i + 1)}`, de: p[0], en: p[1] };
});
export const ids = (prefix, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${prefix}w${two(from + i)}`);
export const range = (book, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${book}/2-${two(from + i)}.mp3`);
