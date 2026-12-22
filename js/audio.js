// Text-to-speech, speech recognition and book audio (private Supabase bucket, cached offline).
import { state, getSupabase, user } from './store.js';
import { AUDIO_BUCKET } from './config.js';
import { t } from './i18n.js';

let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('de'));
  voice = vs.find(v => /google|natural|neural|online/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
export const canSpeak = 'speechSynthesis' in window;

export function say(text, slow = false) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  // word-list notation is not read out: "ein·laden (er lädt ein)", "der Koch / die Köchin", "die Kosten (Pl.)"
  const clean = String(text).replace(/·/g, '').replace(/\([^)]*\)/g, '').replace(/\s\/\s/g, ', ').trim();
  const u = new SpeechSynthesisUtterance(clean || text);
  u.lang = 'de-DE';
  if (voice) u.voice = voice;
  u.rate = (state.settings.rate || 0.9) * (slow ? 0.65 : 1);
  speechSynthesis.speak(u);
}

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canRecognize = !!SR;

export function listen(onResult, onEnd) {
  if (!SR) return null;
  const r = new SR();
  r.lang = 'de-DE';
  r.interimResults = true;
  r.maxAlternatives = 3;
  r.onresult = e => {
    const res = e.results[e.results.length - 1];
    const alts = Array.from(res).map(a => a.transcript);
    onResult(alts, res.isFinal);
  };
  r.onerror = () => onEnd && onEnd();
  r.onend = () => onEnd && onEnd();
  r.start();
  return r;
}

// ---- book audio ----
const CACHE = 'nwa1-book-audio-v1';
const fakeUrl = path => new URL(`book-audio/${path}`, location.href).href;
let current = null;

// "kb/1-07.mp3" -> "kb/NWn_A1_KB_Audio_1-007.mp3" (original file names in the bucket)
function storageName(path) {
  const m = path.match(/^(kb|ub)\/(\d)-(\d+)\.mp3$/);
  if (!m) return path;
  const tag = m[1] === 'kb' ? 'KB' : 'UeB';
  return `${m[1]}/NWn_A1_${tag}_Audio_${m[2]}-${m[3].padStart(3, '0')}.mp3`;
}

export async function bookAudioUrl(path) {
  // path like "kb/1-07.mp3"
  if ('caches' in window) {
    const c = await caches.open(CACHE);
    const hit = await c.match(fakeUrl(path));
    if (hit) return URL.createObjectURL(await hit.blob());
  }
  if (!user) throw new Error('login');
  const client = await getSupabase();
  const { data, error } = await client.storage.from(AUDIO_BUCKET).download(storageName(path));
  if (error || !data) throw new Error('download');
  if ('caches' in window) {
    const c = await caches.open(CACHE);
    await c.put(fakeUrl(path), new Response(data, { headers: { 'Content-Type': 'audio/mpeg' } }));
  }
  return URL.createObjectURL(data);
}

export function stopAll() {
  if (current) { current.pause(); current = null; }
  if (canSpeak) speechSynthesis.cancel();
}

export function makePlayer(path, el) {
  // Renders a simple player into el. Returns nothing.
  el.innerHTML = `<button class="speak-btn big" type="button">${t('play')}</button>
    <div class="small muted" data-st></div>`;
  const btn = el.querySelector('button');
  const st = el.querySelector('[data-st]');
  let audio = null, url = null;
  btn.onclick = async () => {
    if (audio && !audio.paused) { audio.pause(); btn.textContent = t('resume'); return; }
    if (!audio) {
      st.textContent = t('loading_audio');
      try { url = await bookAudioUrl(path); }
      catch (e) {
        st.textContent = e.message === 'login'
          ? t('audio_login')
          : t('audio_fail');
        return;
      }
      st.textContent = '';
      audio = new Audio(url);
      audio.onended = () => { btn.textContent = t('replay'); };
    }
    if (current && current !== audio) current.pause();
    current = audio;
    if (audio.ended) audio.currentTime = 0;
    await audio.play();
    btn.textContent = t('pause');
  };
}

export async function cacheTracks(paths, onProgress) {
  let done = 0, failed = 0;
  for (const p of paths) {
    try { await bookAudioUrl(p); } catch (e) { failed++; }
    done++;
    onProgress && onProgress(done, paths.length, failed);
  }
  return failed;
}
export async function cachedCount(paths) {
  if (!('caches' in window)) return 0;
  const c = await caches.open(CACHE);
  let n = 0;
  for (const p of paths) if (await c.match(fakeUrl(p))) n++;
  return n;
}
