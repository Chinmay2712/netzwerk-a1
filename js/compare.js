// Answer checking. No DOM code in here, so it can be tested in node.
import { t } from './i18n.js';

// Accepted answers can hold alternatives in square brackets: "[Am Abend|Abends] esse ich [gern |]Suppe."
// The first version of each group is the one shown as the model answer.
export function expand(s) {
  const m = String(s).match(/\[([^[\]]*)\]/);
  if (!m) return [String(s)];
  const pre = s.slice(0, m.index), post = s.slice(m.index + m[0].length);
  return m[1].split('|').flatMap(x => expand(pre + x + post));
}
const listOf = answers => (Array.isArray(answers) ? answers : [answers]).flatMap(expand);
export const modelAnswer = answers => listOf(answers)[0];

function norm(s) {
  return String(s)
    .replace(/[‘’‚‛´`]/g, "'")
    .replace(/[“”„]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/\s*([,.!?;:])\s*/g, '$1 ')
    .trim()
    .replace(/[.!?;:,]+$/g, '')
    .trim();
}
const fold = s => s.toLowerCase();
const deUmlaut = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
// ignores punctuation inside the sentence and harmless spelling variants
const loose = s => norm(s).replace(/[,.!?;:"]/g, ' ').replace(/'/g, '')
  .replace(/\b(gern)e\b/gi, '$1').replace(/tschüss/gi, m => m.slice(0, -1))
  .replace(/\s+/g, ' ').trim();
const digits = s => s.replace(/\D/g, '');
const onlyNumber = s => /^[\d\s./-]+$/.test(s);

export function compare(input, answers, re) {
  const list = listOf(answers);
  const n = norm(input);
  if (!n) return { ok: false };
  if (list.some(a => norm(a) === n)) return { ok: true };
  const l = loose(input);
  if (l && list.some(a => loose(a) === l)) return { ok: true };
  if (re && new RegExp(re, 'i').test(n)) return { ok: true };
  // phone numbers, dates and big numbers: only the digits count
  if (list.some(a => onlyNumber(a) && digits(a).length > 4 && onlyNumber(n) && digits(a) === digits(n))) return { ok: true };
  // times: 16:45, 16.45, 16:45 Uhr
  if (list.some(a => /^\d{1,2}[:.]\d\d$/.test(a) && loose(a) === l.replace(/ uhr$/i, ''))) return { ok: true };
  let hit = list.find(a => fold(loose(a)) === fold(l));
  if (hit && l) return { ok: true, note: t('note_caps', hit) };
  const u = s => fold(deUmlaut(loose(s)));
  hit = list.find(a => u(a) === u(input));
  if (hit && l) return { ok: true, note: t('note_umlaut', hit) };
  // not accepted, but say what is wrong
  const bag = s => u(s).split(' ').sort().join(' ');
  if (l.includes(' ')) {
    if (list.some(a => bag(a) === bag(input))) return { ok: false, note: t('note_order') };
    const mine = u(input).split(' ');
    for (const a of list) {
      const words = loose(a).split(' ');
      if (words.length < 3 || words.length !== mine.length) continue;
      const diff = words.filter((w, i) => u(w) !== mine[i]);
      if (diff.length === 1) return { ok: false, note: t('note_word', diff[0]), model: a };
    }
  }
  return { ok: false };
}

// Tiles: capital letters and punctuation are printed on them, so only the order counts.
export function orderOk(built, answers) {
  const f = s => fold(loose(s));
  return listOf(answers).some(a => f(a) === f(built));
}
