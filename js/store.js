// Local-first progress store with optional Supabase sync.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const KEY = 'nwa1-state-v1';
const listeners = new Set();

function blank() {
  return {
    xp: 0,
    streak: { count: 0, last: null },
    daily: { date: null, xp: 0 },
    lessons: {},          // id -> { best, done, at }
    srs: {},              // wordId -> { box, due, at }
    settings: { goal: 30, rate: 0.9, speaking: true, listening: true, lang: 'en' },
    updatedAt: 0,
  };
}

export let state = load();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) return { ...blank(), ...s, settings: { ...blank().settings, ...(s.settings || {}) } };
  } catch (e) { /* ignore */ }
  return blank();
}

export function today(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}
function dayDiff(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }

export function save() {
  state.updatedAt = Date.now();
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach(f => f());
  schedulePush();
}
export function onChange(f) { listeners.add(f); }

export function currentStreak() {
  const s = state.streak;
  if (!s.last) return 0;
  const gap = dayDiff(s.last, today());
  return gap <= 1 ? s.count : 0;
}
export function todayXp() { return state.daily.date === today() ? state.daily.xp : 0; }

export function addXp(n) {
  const t = today();
  if (state.daily.date !== t) state.daily = { date: t, xp: 0 };
  state.daily.xp += n;
  state.xp += n;
  const s = state.streak;
  if (s.last !== t) {
    s.count = s.last && dayDiff(s.last, t) === 1 ? s.count + 1 : 1;
    s.last = t;
  }
}

export function finishLesson(id, pct, xp) {
  const prev = state.lessons[id] || { best: 0, done: false };
  state.lessons[id] = { best: Math.max(prev.best, pct), done: true, at: Date.now() };
  addXp(xp);
  save();
}

// ---- spaced repetition (Leitner boxes) ----
const INTERVALS = [0, 1, 2, 4, 8, 16, 32]; // days
export function srsGrade(wordId, knew) {
  const cur = state.srs[wordId] || { box: 0 };
  const box = knew ? Math.min(cur.box + 1, INTERVALS.length - 1) : 0;
  const due = new Date(Date.now() + INTERVALS[box] * 86400000);
  state.srs[wordId] = { box, due: today(due), at: Date.now() };
}
export function srsDue(wordIds) {
  const t = today();
  return wordIds.filter(id => state.srs[id] && state.srs[id].due <= t);
}
export function srsSeen(id) { return !!state.srs[id]; }

// ---- merge (for multi-device sync) ----
function merge(a, b) {
  const out = blank();
  out.xp = Math.max(a.xp || 0, b.xp || 0);
  const sa = a.streak || {}, sb = b.streak || {};
  out.streak = (sa.last || '') > (sb.last || '') ? sa : (sb.last || '') > (sa.last || '') ? sb : ((sa.count || 0) >= (sb.count || 0) ? sa : sb);
  const da = a.daily || {}, db = b.daily || {};
  out.daily = (da.date || '') > (db.date || '') ? da : (db.date || '') > (da.date || '') ? db : ((da.xp || 0) >= (db.xp || 0) ? da : db);
  out.lessons = { ...(a.lessons || {}) };
  for (const [k, v] of Object.entries(b.lessons || {})) {
    const o = out.lessons[k];
    out.lessons[k] = o ? { best: Math.max(o.best, v.best), done: o.done || v.done, at: Math.max(o.at || 0, v.at || 0) } : v;
  }
  out.srs = { ...(a.srs || {}) };
  for (const [k, v] of Object.entries(b.srs || {})) {
    const o = out.srs[k];
    if (!o || (v.at || 0) > (o.at || 0)) out.srs[k] = v;
  }
  out.settings = (a.updatedAt || 0) >= (b.updatedAt || 0) ? { ...out.settings, ...a.settings } : { ...out.settings, ...b.settings };
  out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
  return out;
}

export function resetProgress() {
  const settings = state.settings;
  state = blank();
  state.settings = settings;
  save();
}

// ---- Supabase ----
let sb = null, sbPromise = null;
export let user = null;
export let syncStatus = 'offline';

export async function getSupabase() {
  if (sb) return sb;
  if (!sbPromise) {
    sbPromise = import('https://esm.sh/@supabase/supabase-js@2.49.4')
      .then(({ createClient }) => {
        sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
        return sb;
      })
      .catch(e => { sbPromise = null; throw e; });
  }
  return sbPromise;
}

export async function initAuth() {
  try {
    const c = await getSupabase();
    const { data } = await c.auth.getSession();
    user = data.session?.user || null;
    c.auth.onAuthStateChange((_ev, session) => {
      const was = user?.id;
      user = session?.user || null;
      if (user && user.id !== was) pull();
      listeners.forEach(f => f());
    });
    if (user) await pull();
  } catch (e) {
    syncStatus = 'offline';
  }
  listeners.forEach(f => f());
}

export async function pull() {
  if (!user) return;
  try {
    const c = await getSupabase();
    syncStatus = 'syncing';
    const { data, error } = await c.from('progress').select('data').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    if (data?.data) {
      const keepSettings = state.settings;
      state = merge(state, data.data);
      if (!state.settings) state.settings = keepSettings;
      localStorage.setItem(KEY, JSON.stringify(state));
    }
    await push();
  } catch (e) {
    syncStatus = 'error';
    listeners.forEach(f => f());
  }
}

let pushTimer = null;
function schedulePush() {
  if (!user) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(push, 1500);
}
export async function push() {
  if (!user) return;
  try {
    const c = await getSupabase();
    const { error } = await c.from('progress').upsert({ user_id: user.id, data: state, updated_at: new Date().toISOString() });
    if (error) throw error;
    syncStatus = 'synced';
  } catch (e) {
    syncStatus = navigator.onLine ? 'error' : 'offline';
  }
  listeners.forEach(f => f());
}
window.addEventListener('online', () => user && pull());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && user) pull(); });
