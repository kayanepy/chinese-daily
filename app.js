'use strict';

/* ================= Иконки (единый штриховой стиль) ================= */
const ICONS = {
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/>',
  slow: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9.5 2h5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5"/><path d="M8 22h8"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  cards: '<rect x="4" y="6" width="13" height="15" rx="2.5"/><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h9A1.5 1.5 0 0 1 20 4.5v12A1.5 1.5 0 0 1 18.5 18H17"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6M9 11h4"/>',
  bookOpen: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 1 2 17.5v-12Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 0 2.5-2.5v-12Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  grad: '<path d="m2 9 10-5 10 5-10 5-10-5Z"/><path d="M6 11.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.8"/><path d="M22 9v6"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  chat: '<path d="M7 10h10M7 14h6"/><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.38-4.1-1.05L3 20.5l1.55-4.9A8.5 8.5 0 1 1 21 11.5Z"/>',
  wave: '<path d="M3 14c2.5-6 5-6 7.5 0s5 6 7.5-4c1-4 2.2-5 3-5"/>',
  flame: '<path d="M12 22c4.4 0 7-3 7-7.2 0-3.2-2-6.1-4.3-8.2-.4-.4-1.1 0-1 .5.2 1.4-.3 2.5-1.2 3C12 6.8 10.6 4 8.2 2.4c-.5-.3-1.1.1-1 .7.3 2.3-.5 4.2-1.9 6.1C4 10.9 5 14 5 14.8 5 19 7.6 22 12 22Z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.4 2.4 4.8-5.2"/>',
  checkSq: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 12 2.4 2.5 4.8-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  arrowR: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  arrowL: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  flag: '<path d="M4 21V4"/><path d="M4 5h12l-2 4.5 2 4.5H4"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M6 4h12v5a6 6 0 0 1-12 0V4Z"/><path d="M12 15v5"/><path d="M8 20h8"/>',
  spark: '<path d="m12 3 1.9 5.5L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.5L12 3Z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  wrench: '<path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L3.6 17.4a1.9 1.9 0 0 0 2.7 2.7l5.3-5.3a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.7-2.7 2.6-2.6Z"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  moon: '<path d="M12 3a6.5 6.5 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
  /* Ситуации */
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2a8 8 0 0 1-6.9-4L3.2 14.5a2 2 0 0 1 3.3-2.2L8 14"/>',
  car: '<path d="M5 17H3a1 1 0 0 1-1-1v-4l2.4-5.2A2 2 0 0 1 6.2 5.5h11.6a2 2 0 0 1 1.8 1.3L22 12v4a1 1 0 0 1-1 1h-2"/><circle cx="7.5" cy="17" r="2.2"/><circle cx="16.5" cy="17" r="2.2"/><path d="M9.7 17h4.6M3 12h18"/>',
  train: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14"/><circle cx="9" cy="14.5" r="1"/><circle cx="15" cy="14.5" r="1"/><path d="m8 18-2 3M16 18l2 3"/>',
  bowl: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 19h8"/><path d="M12 11 19 4"/><path d="M15 11l5-4"/>',
  bag: '<path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/>',
  home: '<path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4a4.8 4.8 0 0 1 6.8-6.8l.7.7.7-.7a4.8 4.8 0 0 1 6.8 6.8Z"/><path d="M12 9.5v4M10 11.5h4"/>',
  box: '<path d="m12 2 9 4.8v10.4L12 22l-9-4.8V6.8L12 2Z"/><path d="M3 6.8 12 12l9-5.2"/><path d="M12 12v10"/>',
  shield: '<path d="M12 2 4 5.5v6c0 5.2 3.4 9.2 8 10.5 4.6-1.3 8-5.3 8-10.5v-6L12 2Z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
};
function ico(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
const SIT_META = {
  basics: { ic: 'hand', cls: 't-rose' },
  taxi: { ic: 'car', cls: 't-amber' },
  transport: { ic: 'train', cls: 't-indigo' },
  food: { ic: 'bowl', cls: 't-terra' },
  shop: { ic: 'bag', cls: 't-jade' },
  home: { ic: 'home', cls: 't-plum' },
  bank: { ic: 'card', cls: 't-slate' },
  doctor: { ic: 'heart', cls: 't-teal' },
  delivery: { ic: 'box', cls: 't-amber' },
  talk: { ic: 'chat', cls: 't-indigo' },
  sos: { ic: 'shield', cls: 't-rose' },
};
function sitBadge(id, extra = '') {
  const m = SIT_META[id] || { ic: 'chat', cls: 't-rose' };
  return `<span class="sit-badge ${m.cls} ${extra}">${ico(m.ic)}</span>`;
}
// Сетка 田字格 для коротких слов (1–4 чистых иероглифа); предложения отображаются свободно.
function hanziDisplay(hz, opts = {}) {
  const chars = [...hz];
  if (!opts.plain && chars.length >= 1 && chars.length <= 4 && /^[\u4e00-\u9fff]+$/.test(hz)) {
    return `<div class="tz-row ${opts.sm ? 'sm' : ''}" aria-label="${esc(hz)}">${chars.map((c) => `<div class="tz-cell"><span>${esc(c)}</span></div>`).join('')}</div>`;
  }
  return `<div class="hz ${opts.phrase ? 'phrase' : ''}">${esc(hz)}</div>`;
}

/* ================= Данные ================= */
const _seen = new Set();
function extraWords(l) { return typeof COURSE_EXTRA !== 'undefined' && COURSE_EXTRA[l] ? '\n' + COURSE_EXTRA[l].trim() : ''; }
function uniq(list) { return list.filter((w) => { const k = w.hz + '|' + plain(w.py).replace(/\s/g, ''); return !_seen.has(k) && _seen.add(k); }); }
const DECKS = {
  hsk1: { name: 'HSK 1', level: 1, words: uniq(parseWords(HSK1 + extraWords(1), 'hsk1')) },
  hsk2: { name: 'HSK 2', level: 2, words: uniq(parseWords(HSK2 + extraWords(2), 'hsk2')) },
  hsk3: { name: 'HSK 3', level: 3, words: uniq(parseWords(HSK3 + extraWords(3), 'hsk3')) },
  hsk4: { name: 'HSK 4', level: 4, words: uniq(parseWords(HSK4 + extraWords(4), 'hsk4')) },
  life: { name: 'Жизнь в Китае', words: uniq(parseWords(LIFE, 'life')) },
  phr: {
    name: 'Фразы',
    words: SITUATIONS.flatMap((s) => s.phrases.filter((p) => !p[3] && !p[0].includes('…')).map((p) => ({
      id: 'phr:' + p[0], hz: p[0], py: p[1], ru: p[2], deck: 'phr', sit: s.title,
    }))),
  },
};
const HSK_DECKS = ['hsk1', 'hsk2', 'hsk3', 'hsk4'];
const PRACTICAL_DECKS = ['life', 'phr'];
const ALL_GRAMMAR = [...GRAMMAR.map((g) => ({ lvl: 2, ...g })), ...GRAMMAR_34];
const ALL_WORDS = Object.values(DECKS).flatMap((d) => d.words);
const WORD_BY_ID = Object.fromEntries(ALL_WORDS.map((w) => [w.id, w]));

/* ================= Хранилище ================= */
const STORE_KEY = 'zh-daily-v1';
const DEFAULT_STATE = {
  cards: {},          // id -> {due, iv, ef, reps, lapses}
  gram: {},           // gId -> {due, iv, ef, reps, lapses}
  gramMistakes: [],
  storiesRead: {},    // storyId -> 'YYYY-MM-DD'
  days: {},           // 'YYYY-MM-DD' -> {rev, new}
  settings: {
    newPerDay: 0,
    maxLevel: 4,
    decks: { life: true, phr: true },
    mode: 'voice',    // voice | adaptive | type | read | listen | speak | mixed
    rate: 0.8,
    voice: '',
    neuralAudio: true, // живая нейро-озвучка MP3 (с фолбэком на системный TTS)
    autoplay: true,
    showPinyin: true,
    hanziOnly: true,  // ответ только иероглифами (набор на китайской клавиатуре)
    strictTones: false, // требовать цифры тонов при вводе пиньинем
    theme: 'auto',    // auto | light | dark
    reviewMode: 'mix', // mix | type | cloze | dictate
    retryUntilRight: true, // дожимать ошибки в «Повторе» до верного ответа
    gramDiff: 'normal', // normal | hard
    gramSize: 15,
  },
  tones: { right: 0, total: 0, best: 0 },
};

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s) return { ...DEFAULT_STATE, ...s, settings: { ...DEFAULT_STATE.settings, ...s.settings, decks: { ...DEFAULT_STATE.settings.decks, ...(s.settings || {}).decks } }, tones: { ...DEFAULT_STATE.tones, ...s.tones } };
  } catch (e) { /* пусто */ }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}
let S = load();
if (!S.typeMigrated) { S.settings.mode = 'type'; S.typeMigrated = true; }
if (!S.voiceModeMigrated) { S.settings.mode = 'voice'; S.voiceModeMigrated = true; }
if (!S.hanziMigrated) { S.settings.hanziOnly = true; S.hanziMigrated = true; }
if (!S.lessonsMigrated) { S.settings.newPerDay = 0; S.lessonsMigrated = true; }
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* приватный режим */ }
}

/* ================= Тема оформления ================= */
const THEME_NAMES = { auto: 'Авто', light: 'Светлая', dark: 'Тёмная' };
function isDarkNow() {
  const th = S.settings.theme || 'auto';
  return th === 'dark' || (th === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}
function applyTheme() {
  const th = S.settings.theme || 'auto';
  if (th === 'light' || th === 'dark') document.documentElement.dataset.theme = th;
  else delete document.documentElement.dataset.theme;
  const lbl = document.getElementById('themeLabel');
  if (lbl) lbl.textContent = THEME_NAMES[th] || 'Авто';
  const dark = isDarkNow();
  document.querySelectorAll('[data-theme-toggle] svg').forEach((svg) => {
    svg.innerHTML = dark ? ICONS.sun : ICONS.moon;
  });
}
function cycleTheme() {
  const order = ['auto', 'dark', 'light'];
  const cur = S.settings.theme || 'auto';
  S.settings.theme = order[(order.indexOf(cur) + 1) % order.length];
  save();
  applyTheme();
  toast('Тема: ' + THEME_NAMES[S.settings.theme].toLowerCase());
  if (location.hash.startsWith('#/settings')) renderSettings();
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-theme-toggle]')) cycleTheme();
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
applyTheme();

const DAY = 86400000;
function todayKey(d = new Date()) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function today() { return S.days[todayKey()] || (S.days[todayKey()] = { rev: 0, new: 0 }); }
function streak() {
  let n = 0; const d = new Date();
  if (!S.days[todayKey(d)] || !S.days[todayKey(d)].rev) d.setDate(d.getDate() - 1);
  while (S.days[todayKey(d)] && S.days[todayKey(d)].rev) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function weekDotsHtml() {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = todayKey(d);
    const rev = (S.days[k] && S.days[k].rev) || 0;
    const wd = d.toLocaleDateString('ru-RU', { weekday: 'short' });
    out.push(`<span class="${rev ? 'on' : ''} ${i === 0 ? 'today' : ''}" title="${esc(wd)}: ${rev}"></span>`);
  }
  return `<div class="week-dots" aria-label="Активность за последние 7 дней">${out.join('')}</div>`;
}

/* ================= Озвучка (живая нейро-озвучка MP3 + фолбэк на TTS) ================= */
let voices = [];
let activeSeq = null;
let activePlayEl = null;
let activeAudio = null;
let seqTimer = null;

function utf8Bytes(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    const cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp < 0x80) out.push(cp);
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp < 0x10000) out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return out;
}
function audioKey(text, gender = 'f') {
  const clean = String(text).replace(/…/g, '').trim();
  let h = 0x811c9dc5;
  for (const b of utf8Bytes(clean)) {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (gender === 'm' ? 'm_' : 'f_') + h.toString(16).padStart(8, '0');
}
function resolveNeuralKey(text, gender = 'f') {
  if (S.settings.neuralAudio === false || typeof AUDIO_FILES === 'undefined') return null;
  const k = audioKey(text, gender);
  if (AUDIO_FILES.has(k)) return k;
  if (gender === 'm') {
    const kf = audioKey(text, 'f');
    if (AUDIO_FILES.has(kf)) return kf;
  }
  return null;
}

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = speechSynthesis.getVoices().filter((v) => /^zh|cmn/i.test(v.lang));
  voices.sort((a, b) => score(b) - score(a));
  function score(v) {
    let s = 0;
    if (/zh[-_]CN/i.test(v.lang)) s += 10;
    if (/Xiaoxiao|Yunxi|Tingting|Ting-Ting|Google|Natural|Online/i.test(v.name)) s += 5;
    if (/HK|TW|yue/i.test(v.lang + v.name)) s -= 8;
    return s;
  }
}
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}
function clearSpeechUI() {
  document.querySelectorAll('.speaking').forEach((el) => el.classList.remove('speaking'));
  document.querySelectorAll('.is-speaking').forEach((el) => el.classList.remove('is-speaking'));
  if (activeSeq && activeSeq.btn && activeSeq.btn.isConnected) {
    activeSeq.btn.innerHTML = activeSeq.idleHtml;
  }
  activeSeq = null;
  activePlayEl = null;
}
function stopSpeech() {
  clearTimeout(seqTimer); seqTimer = null;
  if (activeAudio) {
    try { activeAudio.onended = null; activeAudio.onerror = null; activeAudio.pause(); activeAudio.src = ''; } catch (e) {}
    activeAudio = null;
  }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  clearSpeechUI();
}
function speakTTS(clean, rate, btn, onEnd) {
  if (!('speechSynthesis' in window)) {
    if (!onEnd) toast('Браузер не поддерживает озвучку');
    if (onEnd) onEnd();
    return;
  }
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = 'zh-CN';
  u.rate = rate || S.settings.rate;
  const v = voices.find((x) => x.name === S.settings.voice) || voices[0];
  if (v) u.voice = v;
  const row = btn ? btn.closest('.phrase, .story-line, .chat-msg') : null;
  u.onstart = () => { if (btn && activePlayEl === btn) { btn.classList.add('speaking'); if (row) row.classList.add('is-speaking'); } };
  const done = () => {
    if (btn && activePlayEl === btn) { btn.classList.remove('speaking'); if (row) row.classList.remove('is-speaking'); activePlayEl = null; }
    if (onEnd) onEnd();
  };
  u.onend = done; u.onerror = done;
  speechSynthesis.speak(u);
}
function speak(text, rate, btn, gender = 'f') {
  const isPlayingBtn = btn && activePlayEl === btn && ((activeAudio && !activeAudio.paused) || ('speechSynthesis' in window && speechSynthesis.speaking));
  if (isPlayingBtn) { stopSpeech(); return; }
  stopSpeech();
  const clean = String(text).replace(/…/g, '').trim();
  if (!clean) return;
  const nKey = resolveNeuralKey(clean, gender);
  if (btn) activePlayEl = btn;
  if (nKey && typeof Audio !== 'undefined') {
    const a = new Audio(`audio/${nKey}.mp3`);
    a.playbackRate = Math.max(0.55, Math.min(1.5, (rate || S.settings.rate) / 0.85));
    activeAudio = a;
    const row = btn ? btn.closest('.phrase, .story-line, .chat-msg') : null;
    const markOn = () => { if (btn && activePlayEl === btn) { btn.classList.add('speaking'); if (row) row.classList.add('is-speaking'); } };
    const markOff = () => { if (activeAudio === a) activeAudio = null; if (btn && activePlayEl === btn) { btn.classList.remove('speaking'); if (row) row.classList.remove('is-speaking'); activePlayEl = null; } };
    a.onplay = markOn;
    a.onended = markOff;
    a.onerror = () => { if (activeAudio === a) { activeAudio = null; speakTTS(clean, rate, btn); } };
    const p = a.play();
    if (p && p.catch) p.catch(() => { if (activeAudio === a) { activeAudio = null; speakTTS(clean, rate, btn); } });
    return;
  }
  speakTTS(clean, rate, btn);
}
function speakSequence(items, rowSelector, btn, idleHtml, opts = {}) {
  if (activeSeq && activeSeq.btn === btn) { stopSpeech(); return; }
  stopSpeech();
  const list = items.map((x) => (typeof x === 'string' ? { text: x, gender: 'f' } : x));
  if (!list.length) return;
  const shadowing = !!opts.shadowing;
  const seq = { btn, idleHtml };
  activeSeq = seq;
  if (btn) btn.innerHTML = `${ico('stop', 'fill')} Остановить`;
  const rows = rowSelector ? Array.from(app.querySelectorAll(rowSelector)) : [];
  const step = (idx) => {
    if (activeSeq !== seq) return;
    if (idx >= list.length) { clearSpeechUI(); return; }
    rows.forEach((r, j) => r.classList.toggle('is-speaking', j === idx));
    const item = list[idx];
    const clean = String(item.text).replace(/…/g, '').trim();
    const t0 = Date.now();
    const next = () => {
      if (activeSeq !== seq) return;
      const dur = Date.now() - t0;
      const pause = shadowing ? Math.max(1600, Math.min(4500, Math.round(dur * 1.35))) : 260;
      if (shadowing && btn) btn.innerHTML = `${ico('stop', 'fill')} Повторите вслух…`;
      seqTimer = setTimeout(() => {
        if (activeSeq !== seq) return;
        if (shadowing && btn) btn.innerHTML = `${ico('stop', 'fill')} Остановить`;
        step(idx + 1);
      }, pause);
    };
    const nKey = resolveNeuralKey(clean, item.gender || 'f');
    if (nKey && typeof Audio !== 'undefined') {
      const a = new Audio(`audio/${nKey}.mp3`);
      a.playbackRate = Math.max(0.55, Math.min(1.5, S.settings.rate / 0.85));
      activeAudio = a;
      a.onended = () => { if (activeAudio === a) activeAudio = null; next(); };
      a.onerror = () => { if (activeAudio === a) { activeAudio = null; speakTTS(clean, undefined, null, next); } };
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (activeAudio === a) { activeAudio = null; speakTTS(clean, undefined, null, next); } });
    } else {
      speakTTS(clean, undefined, null, next);
    }
  };
  step(0);
}

/* Офлайн-запись голоса и A/B сравнение «Образец → Мой голос» (работает в Китае без VPN) */
let activeRec = null;
function canRecord() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined'); }
function recordCompare(targetText, outEl, btn, gender = 'f', onDone) {
  if (!canRecord()) { toast('Запись с микрофона не поддерживается в этом браузере'); return; }
  if (activeRec) { try { activeRec.stop(); } catch (e) {} activeRec = null; return; }
  stopSpeech();
  const idleHtml = btn.innerHTML;
  navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
    const chunks = [];
    const mr = new MediaRecorder(stream);
    activeRec = mr;
    btn.classList.add('recording');
    btn.innerHTML = `${ico('stop', 'fill')} Остановить запись`;
    const timer = setTimeout(() => { if (mr.state === 'recording') mr.stop(); }, 6000);
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach((tr) => tr.stop());
      activeRec = null;
      btn.classList.remove('recording');
      btn.innerHTML = idleHtml;
      if (!chunks.length) return;
      const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
      if (outEl) {
        outEl.innerHTML = `<div class="row center" style="gap:8px;margin-top:8px">
          <button type="button" class="btn sm primary" data-ab="1">${ico('play', 'fill')} Образец → Мой голос</button>
          <button type="button" class="btn sm soft" data-me="1">${ico('volume')} Мой голос</button>
        </div>`;
        outEl.querySelector('[data-me]').onclick = () => { stopSpeech(); const a = new Audio(url); activeAudio = a; a.play().catch(() => {}); };
        outEl.querySelector('[data-ab]').onclick = () => {
          stopSpeech();
          const nKey = resolveNeuralKey(String(targetText).replace(/…/g, '').trim(), gender);
          const playMine = () => { setTimeout(() => { const a = new Audio(url); activeAudio = a; a.play().catch(() => {}); }, 350); };
          if (nKey) {
            const a = new Audio(`audio/${nKey}.mp3`);
            a.playbackRate = Math.max(0.55, Math.min(1.5, S.settings.rate / 0.85));
            activeAudio = a;
            a.onended = () => { if (activeAudio === a) activeAudio = null; playMine(); };
            a.play().catch(playMine);
          } else {
            speakTTS(targetText, undefined, null, playMine);
          }
        };
      }
      if (onDone) onDone();
    };
    mr.start();
  }).catch(() => { toast('Нет доступа к микрофону'); });
}

/* ================= Распознавание речи ================= */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onResult, onError) {
  if (!SR) { onError('Распознавание речи не поддерживается в этом браузере (работает в Chrome / Edge / Safari).'); return; }
  const r = new SR();
  r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 3;
  r.onresult = (e) => onResult(Array.from(e.results[0]).map((a) => a.transcript));
  r.onerror = (e) => onError(e.error === 'not-allowed' ? 'Нет доступа к микрофону' : 'Не расслышал, попробуйте ещё раз');
  r.start();
  return r;
}
function normHz(s) { return s.replace(/[，。！？、,.!?…\s「」“”]/g, ''); }
function similarity(target, heard) {
  const t = [...normHz(target)], h = [...normHz(heard)];
  if (!t.length) return 0;
  const dp = Array(h.length + 1).fill(0);
  for (let i = 1; i <= t.length; i++) {
    let prev = 0;
    for (let j = 1; j <= h.length; j++) {
      const tmp = dp[j];
      dp[j] = t[i - 1] === h[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[h.length] / Math.max(t.length, h.length);
}
// Посимвольное сравнение (LCS): в ответе помечаем лишние/неверные иероглифы, в образце — пропущенные.
function charDiff(answer, target) {
  const a = [...normHz(answer)], t = [...normHz(target)];
  const L = Array.from({ length: a.length + 1 }, () => Array(t.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = t.length - 1; j >= 0; j--) L[i][j] = a[i] === t[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const okA = new Set(), okT = new Set();
  for (let i = 0, j = 0; i < a.length && j < t.length;) {
    if (a[i] === t[j]) { okA.add(i++); okT.add(j++); } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const mk = (arr, ok, cls) => arr.map((c, k) => ok.has(k) ? esc(c) : `<mark class="${cls}">${esc(c)}</mark>`).join('');
  return { a: mk(a, okA, 'x'), t: mk(t, okT, 'miss'), extra: a.length - okA.size, miss: t.length - okT.size };
}
// То же для пиньиня: сравниваем слоги по порядку без учёта тонов.
function pinyinDiff(answer, target) {
  const a = syllables(answer.replace(/[0-9]/g, ' ').replace(/v/g, 'ü')), t = syllables(target);
  const bad = a.filter((x, k) => !t[k] || plain(x).replace('ü', 'u') !== plain(t[k]).replace('ü', 'u')).length;
  return { html: a.map((x, k) => (!t[k] || plain(x).replace('ü', 'u') !== plain(t[k]).replace('ü', 'u')) ? `<mark class="x">${esc(x)}</mark>` : esc(x)).join(' '), bad, miss: Math.max(0, t.length - a.length) };
}

/* ================= Пиньинь ================= */
const TONE_MAP = { 'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4, 'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4 };
const V = 'aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const SYL_RE = new RegExp(`(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${V}]+(?:ng(?![${V}])|n(?![${V}])|r(?![${V}]))?`, 'gi');
function syllables(py) { return (py.toLowerCase().replace(/[^a-z' üāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ-]/g, ' ').match(SYL_RE) || []); }
function toneOf(syl) { for (const ch of syl) if (TONE_MAP[ch]) return TONE_MAP[ch]; return 5; }
function tonesOf(py) { return syllables(py).map(toneOf); }
function plain(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function colorPinyin(py) {
  return esc(py).replace(SYL_RE, (m) => `<span class="t${toneOf(m)}">${m}</span>`);
}

/* ================= Утилиты ================= */
const app = document.getElementById('app');
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function playBtn(text, cls = '', gender = '') {
  return `<button type="button" class="play ${cls}" data-say="${esc(text)}" ${gender ? `data-gender="${gender}"` : ''} aria-label="Прослушать">${ico('volume')}<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
}
function slowBtn(text, label = 'Медленно') {
  return `<button type="button" class="btn sm soft" data-say="${esc(text)}" data-rate="0.5" aria-label="Произнести медленно">${ico('slow')}${label ? ' ' + label : ''}</button>`;
}
function slowRoundBtn(text) {
  return `<button type="button" class="play" data-say="${esc(text)}" data-rate="0.5" aria-label="Медленно" title="Медленно (0.5×)">${ico('slow')}<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
}
let toastTimer;
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.remove('show'); }, 2500);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); speak(b.dataset.say, b.dataset.rate ? +b.dataset.rate : undefined, b, b.dataset.gender || 'f'); }
});

/* ================= Интервальное повторение ================= */
function deckOn(k) { return DECKS[k].level ? DECKS[k].level <= S.settings.maxLevel : !!S.settings.decks[k]; }
function enabledWords() { return ALL_WORDS.filter((w) => deckOn(w.deck)); }
function dueCards() {
  const now = Date.now();
  return enabledWords().filter((w) => S.cards[w.id] && S.cards[w.id].due <= now);
}
function newCards() {
  const left = Math.max(0, S.settings.newPerDay - today().new);
  const hsk = HSK_DECKS.filter(deckOn).flatMap((k) => DECKS[k].words).filter((w) => !S.cards[w.id]);
  const prac = PRACTICAL_DECKS.filter(deckOn).flatMap((k) => DECKS[k].words).filter((w) => !S.cards[w.id]);
  const out = [];
  let i = 0, j = 0;
  while (out.length < left && (i < hsk.length || j < prac.length)) {
    if ((out.length % 3 === 2 && j < prac.length) || i >= hsk.length) out.push(prac[j++]);
    else out.push(hsk[i++]);
  }
  return out;
}
function updateSideBadge() {
  const el = document.getElementById('sideDue');
  if (!el) return;
  const n = dueCards().length + newCards().length;
  el.textContent = n > 99 ? '99+' : String(n);
  el.hidden = !n;
}
function grade(id, g) { // g: 0 снова, 1 трудно, 2 хорошо, 3 легко
  const isNew = !S.cards[id];
  const c = S.cards[id] || { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: 0 };
  if (g === 0) {
    c.reps = 0; c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2); c.iv = 0;
    c.due = Date.now() + 60 * 1000;
  } else {
    if (g === 1) { c.iv = c.reps === 0 ? 1 : Math.max(1, c.iv * 1.2); c.ef = Math.max(1.3, c.ef - 0.15); }
    if (g === 2) { c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.iv * c.ef; }
    if (g === 3) { c.iv = c.reps === 0 ? 4 : c.reps === 1 ? 5 : c.iv * c.ef * 1.3; c.ef += 0.15; }
    c.iv = Math.round(c.iv * 10) / 10;
    c.reps++;
    const d = new Date(); d.setHours(4, 0, 0, 0);
    c.due = d.getTime() + Math.round(c.iv) * DAY;
  }
  if (!c.added) c.added = todayKey();
  c.last = todayKey();
  S.cards[id] = c;
  const t = today(); t.rev++; if (isNew) t.new++;
  if (!t.ids) t.ids = [];
  if (!t.ids.includes(id)) t.ids.push(id);
  save();
  updateSideBadge();
}
function nextIvLabel(id, g) {
  const c = S.cards[id] || { iv: 0, ef: 2.5, reps: 0 };
  if (g === 0) return '<1 мин';
  let iv;
  if (g === 1) iv = c.reps === 0 ? 1 : Math.max(1, c.iv * 1.2);
  if (g === 2) iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.iv * c.ef;
  if (g === 3) iv = c.reps === 0 ? 4 : c.reps === 1 ? 5 : c.iv * c.ef * 1.3;
  iv = Math.round(iv);
  return iv < 31 ? iv + ' дн' : Math.round(iv / 30) + ' мес';
}

/* ================= Страницы ================= */
const routes = {
  '': renderHome,
  learn: renderLearn,
  stories: renderStories,
  phrases: renderPhrases,
  tones: renderTones,
  grammar: renderGrammar,
  dict: renderDict,
  review: renderReview,
  lessons: renderLessons,
  settings: renderSettings,
};
let lastRoute = null;
function router() {
  closeModal();
  const [, page = '', arg] = location.hash.split('/');
  const curTab = page || 'home';
  document.querySelectorAll('[data-tab]').forEach((a) => a.classList.toggle('active', a.dataset.tab === curTab));
  setFocus((page === 'lessons' && arg === 'go') || (page === 'review' && (arg === 'go' || arg === 'gram' || arg === 'all')), page === 'review' ? '#/review' : '#/lessons');
  stopSpeech();
  const routeKey = page + '/' + (arg || '');
  (routes[page] || renderHome)(arg);
  if (routeKey !== lastRoute) {
    lastRoute = routeKey;
    app.classList.remove('view-enter');
    void app.offsetWidth;
    app.classList.add('view-enter');
  }
  updateSideBadge();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', router);
// Режим занятия: прячем меню, кнопки действий прилипают к низу экрана, в шапке — «Выйти».
function setFocus(on, exit) {
  document.body.classList.toggle('focus', !!on);
  const x = document.getElementById('focusExit'); if (x && exit) x.href = exit;
}

/* ---------- План на сегодня ---------- */
const DAILY_CARD_LIMIT = 30;
const DLG_REV_DAYS = [1, 3, 7];
function daysBetween(k1, k2) {
  if (!k1 || !k2) return 0;
  return Math.round((new Date(k2 + 'T12:00:00') - new Date(k1 + 'T12:00:00')) / DAY);
}
function dueDialogLessons() {
  const tk = todayKey();
  const rev = S.dlgRev || {};
  return course().filter((L) => {
    const st = lessonState(L);
    if (!st || !st.date) return false;
    // Берём только недавние уроки (за последние 14 дней), чтобы старые уроки HSK 1 не вылезали в план
    if (daysBetween(st.date, tk) > 14) return false;
    const r = rev[L.key] || { step: 0, last: st.date };
    if (r.step >= DLG_REV_DAYS.length) return false;
    return daysBetween(r.last || st.date, tk) >= DLG_REV_DAYS[r.step];
  }).sort((a, b) => {
    const da = lessonState(a).date || '', db = lessonState(b).date || '';
    return db.localeCompare(da) || b.n - a.n; // сначала самые свежие пройденные уроки
  });
}
function buildDailyPlan() {
  const due = dueCards().length, nw = newCards().length;
  const totalCards = due + nw;
  const t = today();
  const draft = S.lessonDraft && course()[S.lessonDraft.n - 1] ? S.lessonDraft : null;
  const nextL = draft ? course()[draft.n - 1] : nextLesson();
  const lessonDoneToday = !!t.lessonPart || Object.values(S.course || {}).some((r) => r && r.date === todayKey());
  const dlgDue = dueDialogLessons();
  const tonesToday = t.tones || 0;
  const items = [];
  // 1. Общий повтор (слова + тоны + грамматика в одном месте)
  const mixDone = !!t.mixDone || (totalCards === 0 && tonesToday >= 5);
  items.push({
    done: mixDone,
    title: 'Общий повтор (слова + тоны + грамматика)',
    sub: mixDone ? 'Готово на сегодня' : S.mixDraft ? `Продолжить · осталось ${S.mixDraft.items.length - S.mixDraft.i}` : '18 заданий в одной ленте · ~7 мин',
    href: '#/review/all',
    ic: 'repeat',
  });
  // 2. Урок (День А или День Б)
  const isPartB = draft && draft.step >= 2;
  items.push({
    done: lessonDoneToday,
    title: draft ? `Урок ${nextL.num}${nextL.part ? '.' + nextL.part : ''} · ${isPartB ? 'День Б' : 'День А'}` : `Урок ${nextL.num}${nextL.part ? '.' + nextL.part : ''} · День А`,
    sub: lessonDoneToday ? 'Сегодняшняя часть пройдена' : isPartB ? 'Грамматика, речь, домашка · ~10 мин' : 'Слова и диалог на слух · ~10 мин',
    href: draft ? '#/lessons/resume' : `#/lessons/${nextL.n}`,
    ic: 'book',
  });
  // 3. Повтор диалога (максимум 1 в день)
  if (t.dlgDone) {
    items.push({
      done: true,
      title: 'Диалог на слух',
      sub: 'На сегодня прослушан',
      href: '#/',
      ic: 'volume',
    });
  } else if (dlgDue.length) {
    const dl = dlgDue[0];
    const step = ((S.dlgRev || {})[dl.key] || {}).step || 0;
    items.push({
      done: false,
      title: `Диалог на слух · Урок ${dl.num}${dl.part ? '.' + dl.part : ''}`,
      sub: `Повтор через ${DLG_REV_DAYS[step]} дн. · ~2 мин`,
      href: `#/lessons/listen${dl.n}`,
      ic: 'volume',
    });
  }
  // 4. Тоны (5 вопросов)
  items.push({
    done: tonesToday >= 5,
    title: 'Тоны на слух',
    sub: tonesToday >= 5 ? `Готово (${tonesToday} сегодня)` : `${tonesToday}/5 вопросов · ~2 мин`,
    href: '#/tones',
    ic: 'wave',
  });
  const doneCount = items.filter((x) => x.done).length;
  const nextStep = items.find((x) => !x.done) || null;
  return { items, doneCount, total: items.length, nextStep };
}
let planDayKey = null; // null = сегодня, либо 'YYYY-MM-DD'
function planDayList() {
  const tk = todayKey();
  const keys = Object.keys(S.days || {}).filter((k) => k && k !== tk).sort().reverse();
  return [tk, ...keys];
}
function planDayLabel(k) {
  const tk = todayKey();
  if (k === tk) return 'Сегодня';
  const d = daysBetween(k, tk);
  if (d === 1) return 'Вчера';
  if (d === 2) return 'Позавчера';
  return dayLabel(k);
}
function dailyPlanCard() {
  const days = planDayList();
  const curKey = planDayKey && days.includes(planDayKey) ? planDayKey : days[0];
  const idx = days.indexOf(curKey);
  const isToday = curKey === days[0];
  const switcher = days.length > 1 ? `<div class="row" style="gap:6px;margin-bottom:10px;align-items:center">
    <button type="button" class="btn sm soft" id="planPrev" ${idx >= days.length - 1 ? 'disabled' : ''} aria-label="Предыдущий день">${ico('arrowL')}</button>
    <select id="planDaySel" aria-label="Выбрать день маршрута" style="flex:1;min-width:0">${days.map((k) => `<option value="${k}" ${k === curKey ? 'selected' : ''}>${esc(planDayLabel(k))} (${k})</option>`).join('')}</select>
    <button type="button" class="btn sm soft" id="planNext" ${idx <= 0 ? 'disabled' : ''} aria-label="Следующий день">${ico('arrowR')}</button>
  </div>` : '';

  if (!isToday) {
    const dInfo = (S.days && S.days[curKey]) || { rev: 0, new: 0 };
    const sets = reviewSets();
    const seenSet = sets['seen:' + curKey] || sets['new:' + curKey];
    const dayLessons = course().filter((L) => lessonState(L) && lessonState(L).date === curKey);
    return `<div class="card plan-card" id="planCard">
      ${switcher}
      <div class="row between" style="margin-bottom:8px">
        <div><div class="eyebrow">Маршрут за ${esc(planDayLabel(curKey).toLowerCase())}</div><h2 style="margin:2px 0 0">${esc(planDayLabel(curKey))}</h2></div>
        <span class="pill tnum">Повторено: ${dInfo.rev || 0}</span>
      </div>
      <div class="plan-list">
        ${seenSet ? `<button type="button" class="plan-item cur" id="planPastMix" style="border:0;text-align:left;cursor:pointer;width:100%">
          <span class="plan-mk">${ico('repeat')}</span>
          <span class="plan-body"><b>Повторить всё за этот день</b><small>Слова (${seenSet.words.length}), тоны и грамматика вместе</small></span>
          <span class="plan-go">${ico('chevR')}</span>
        </button>` : '<p class="muted small" style="margin:4px 0">За этот день нет сохранённых слов.</p>'}
        ${dayLessons.map((L) => `
          <a class="plan-item" href="#/lessons/i${L.n}">
            <span class="plan-mk">${ico('book')}</span>
            <span class="plan-body"><b>${esc(lessonName(L))} · ${esc(L.zh)}</b><small>Открыть урок и повторить</small></span>
            <span class="plan-go">${ico('chevR')}</span>
          </a>
          <a class="plan-item" href="#/lessons/listen${L.n}">
            <span class="plan-mk">${ico('volume')}</span>
            <span class="plan-body"><b>Диалог на слух · Урок ${L.num}${L.part ? '.' + L.part : ''}</b><small>Послушать диалог этого урока</small></span>
            <span class="plan-go">${ico('chevR')}</span>
          </a>`).join('')}
      </div>
      <p class="muted small" style="margin:10px 0 0">Свайпайте влево/вправо или выберите день сверху, чтобы переключаться между маршрутами.</p>
    </div>`;
  }

  const p = buildDailyPlan();
  const pct = Math.round((p.doneCount / p.total) * 100);
  return `<div class="card plan-card" id="planCard">
    ${switcher}
    <div class="row between" style="margin-bottom:8px">
      <div><div class="eyebrow">План на сегодня · ~20 мин</div><h2 style="margin:2px 0 0">${p.nextStep ? 'Ваш маршрут' : 'План на сегодня выполнен!'}</h2></div>
      <span class="pill ${p.nextStep ? 'accent' : 'ok'} tnum">${p.doneCount} / ${p.total}</span>
    </div>
    <div class="progress" style="margin-bottom:12px"><div style="width:${pct}%"></div></div>
    <div class="plan-list">${p.items.map((x) => `
      <a class="plan-item ${x.done ? 'done' : x === p.nextStep ? 'cur' : ''}" href="${x.href}">
        <span class="plan-mk">${x.done ? ico('check') : ico(x.ic)}</span>
        <span class="plan-body"><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span>
        <span class="plan-go">${x.done ? '' : ico('chevR')}</span>
      </a>`).join('')}
    </div>
    ${p.nextStep ? `<a class="btn primary big" href="${p.nextStep.href}" style="margin-top:12px;width:100%">${p.doneCount ? 'Продолжить' : 'Начать'}: ${esc(p.nextStep.title)} ${ico('arrowR')}</a>` : ''}
  </div>`;
}
function bindDailyPlanEvents() {
  const days = planDayList();
  const curKey = planDayKey && days.includes(planDayKey) ? planDayKey : days[0];
  const idx = days.indexOf(curKey);
  const goDay = (k) => { planDayKey = k === days[0] ? null : k; renderHome(); };
  const sel = document.getElementById('planDaySel');
  if (sel) sel.onchange = () => goDay(sel.value);
  const prev = document.getElementById('planPrev');
  if (prev) prev.onclick = () => { if (idx < days.length - 1) goDay(days[idx + 1]); };
  const next = document.getElementById('planNext');
  if (next) next.onclick = () => { if (idx > 0) goDay(days[idx - 1]); };
  const pm = document.getElementById('planPastMix');
  if (pm) pm.onclick = () => {
    const sets = reviewSets();
    const s = sets['seen:' + curKey] || sets['new:' + curKey];
    if (!s || !s.words.length) return;
    const allTopics = typeof gramTopics === 'function' ? gramTopics() : [];
    const dayLessons = course().filter((L) => lessonState(L) && lessonState(L).date === curKey).map((L) => L.key);
    let topics = allTopics.filter((g) => dayLessons.includes(g.lessonKey));
    if (!topics.length && typeof startedGram === 'function') topics = startedGram();
    startUnifiedReview({ title: `${planDayLabel(curKey)} (всё)`, words: s.words, topics, size: 18 });
  };
  const card = document.getElementById('planCard');
  if (card && days.length > 1) {
    let sx = 0;
    card.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    card.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (dx > 55 && idx < days.length - 1) goDay(days[idx + 1]);
      else if (dx < -55 && idx > 0) goDay(days[idx - 1]);
    }, { passive: true });
  }
}

/* ---------- Главная ---------- */
function renderHome() {
  const due = dueCards().length, nw = newCards().length;
  const dueG = typeof dueGram === 'function' ? dueGram().length : 0;
  const learned = Object.keys(S.cards).length;
  const t = today();
  const h = new Date().getHours();
  const hello = h < 12 ? '早上好' : h < 18 ? '下午好' : '晚上好';
  const helloPy = h < 12 ? 'Zǎoshang hǎo' : h < 18 ? 'Xiàwǔ hǎo' : 'Wǎnshang hǎo';
  const totalLessons = course().length;
  const doneLessons = course().filter(lessonState).length;
  app.innerHTML = `
    <div class="home-hello">
      <div>
        <div class="hello-py">${helloPy}</div>
        <h1><span class="hz-greet">${hello}</span><span class="hello-name">, Артём</span> ${playBtn(hello, 'sm')}</h1>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-top"><span class="stat-ic fire">${ico('flame')}</span></div>
        <div>
          <div class="stat-val">${streak()}</div>
          <div class="stat-lbl">дней подряд</div>
        </div>
        ${weekDotsHtml()}
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-ic rev">${ico('repeat')}</span></div>
        <div>
          <div class="stat-val">${t.rev}</div>
          <div class="stat-lbl">повторено сегодня</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-ic book">${ico('book')}</span></div>
        <div>
          <div class="stat-val">${learned}</div>
          <div class="stat-lbl">слов в изучении</div>
        </div>
      </div>
    </div>

    ${dailyPlanCard()}

    ${nextLessonCard()}

    ${due + nw ? `<a class="card due-card" href="#/learn">
      <span class="due-ic">${ico('cards')}</span>
      <span>
        <b>Карточки на сегодня: ${due + nw}</b>
        <small>${due ? `повторить ${due}` : ''}${due && nw ? ' · ' : ''}${nw ? `новых ${nw}` : ''} · около ${Math.max(1, Math.round((due + nw) * 0.25))} мин</small>
      </span>
      <span class="go">${ico('chevR')}</span>
    </a>` : `<div class="done-line">${ico('checkCircle')} Карточки на сегодня повторены</div>`}

    ${dueG ? `<a class="card due-card" href="#/review/gsrs">
      <span class="due-ic gram-ic">${ico('layers')}</span>
      <span>
        <b>Грамматика на повторение: ${dueG}</b>
        <small>конструкции из пройденных уроков · глубокая проверка</small>
      </span>
      <span class="go">${ico('chevR')}</span>
    </a>` : ''}

    ${isStandalone() || S.hideInstall ? '' : `<div class="card install-card">
      <button type="button" class="close" id="hideInstall" aria-label="Скрыть">${ico('x')}</button>
      <span class="sit-badge t-rose" style="margin:0">${ico('phone')}</span>
      <div>
        <b>Установить как приложение</b>
        <div class="muted small" style="margin-top:2px">Откроется с главного экрана и будет работать без интернета — удобно в Китае.</div>
        <button type="button" class="btn primary sm" id="installBtn" style="margin-top:10px" ${installPrompt ? '' : 'hidden'}>Установить</button>
        ${installPrompt ? '' : '<div class="muted small" style="margin-top:4px">Android (Chrome): меню ⋮ → «Добавить на главный экран». iPhone (Safari): «Поделиться» → «На экран Домой».</div>'}
      </div>
    </div>`}

    <div class="sec-head">
      <h2>Путь до HSK 4</h2>
      <span class="sec-meta">${doneLessons} из ${totalLessons} уроков</span>
    </div>
    <div class="card">${levelBars()}</div>

    <div class="sec-head">
      <h2>Практика и справочник</h2>
    </div>
    <div class="sit-grid">
      <a class="sit" href="#/stories">
        <span class="sit-badge t-rose">${ico('bookOpen')}</span>
        <b>Истории</b>
        <small>${typeof STORIES !== 'undefined' ? STORIES.length : 20} мини-рассказов и чатов, HSK 1–4</small>
      </a>
      <a class="sit" href="#/phrases">
        <span class="sit-badge t-indigo">${ico('chat')}</span>
        <b>Фразы</b>
        <small>такси, кафе, аренда, банк, врач</small>
      </a>
      <a class="sit" href="#/tones">
        <span class="sit-badge t-amber">${ico('wave')}</span>
        <b>Тренажёр тонов</b>
        <small>учимся слышать и отличать тоны</small>
      </a>
      <a class="sit" href="#/grammar">
        <span class="sit-badge t-jade">${ico('book')}</span>
        <b>Грамматика</b>
        <small>${ALL_GRAMMAR.length} коротких тем, HSK 1–4</small>
      </a>
      <a class="sit" href="#/dict">
        <span class="sit-badge t-slate">${ico('search')}</span>
        <b>Словарь</b>
        <small>${ALL_WORDS.length} слов и фраз</small>
      </a>
    </div>

    <details class="card small howto" style="margin-top:16px">
      <summary><span class="hw-l">${ico('compass')} Как заниматься (план на 20 мин)</span></summary>
      <p class="muted" style="margin:8px 0 8px">Просто идите по блоку <b>«План на сегодня»</b> сверху вниз по одной кнопке:</p>
      <ol>
        <li><b>Общий повтор (~7 мин):</b> одна лента из слов (на слух и вслух), тонов и грамматики. Всё обязательно проговаривайте <b>вслух</b>.</li>
        <li><b>Урок за 2 дня (~10 мин/день):</b>
          <br><b>День А</b> — слова блоками по 5 + диалог в 3 шага: послушать вслепую → разобрать и прогнать <i>Shadowing</i> → ролевая игра. Затем нажмите «Хватит на сегодня».
          <br><b>День Б</b> — продолжите с грамматики, тонов, записи голоса («Образец → Мой голос», работает без VPN) и домашки.</li>
        <li><b>Повтор диалога на слух (~2 мин):</b> через 1, 3 и 7 дней пройденный диалог сам вернётся в план — слушайте его без текста.</li>
        <li><b>Тоны и звуки (~2 мин):</b> в первые 1–2 недели пройдите <b>Тоны → «Звуки (5 уроков)»</b> и <b>«Пары звуков»</b>, дальше хватит 5 вопросов в день.</li>
        <li><b>Дополнительно:</b> в <b>Повтор → «Всё»</b> можно прогнать конкретный урок, день или уровень HSK; перед походом в кафе, такси или к врачу откройте <b>Фразы</b>.</li>
      </ol>
      <p class="muted" style="margin:8px 0 0"><b>3 правила:</b> лучше 15 минут каждый день, чем 2 часа раз в неделю · не застревайте на 100%, 75–80% достаточно · слушайте до чтения и говорите вслух.</p>
    </details>

    ${!('speechSynthesis' in window) || !voices.length ? `<div class="notice">${ico('info')}<span>Если звук не работает, нужен китайский голос в системе. На iPhone/Mac: Настройки → Универсальный доступ → Устно → Голоса → Китайский. На Android: установите «Синтез речи Google» и китайский язык.</span></div>` : ''}
  `;
  bindDailyPlanEvents();
}

function levelBars() {
  const next = nextLesson();
  return HSK_DECKS.map((k) => {
    const d = DECKS[k], n = d.words.length;
    const inL = d.words.filter((w) => S.cards[w.id]).length;
    const solid = d.words.filter((w) => S.cards[w.id] && S.cards[w.id].iv >= 21).length;
    const lessons = course().filter((L) => L.lvl === d.level);
    const ld = lessons.filter(lessonState).length;
    const here = next.lvl === d.level;
    return `<details class="lvl-row path"${here ? ' open' : ''}>
      <summary>
        <div class="row between">
          <span><b>${d.name}</b>${here ? ' <span class="pill accent">вы здесь</span>' : ''}<span class="chev" aria-hidden="true"></span></span>
          <span class="muted small tnum">уроки ${ld}/${lessons.length} · слова ${inL}/${n} · выучено ${solid}</span>
        </div>
        <div class="progress two"><div class="p-in" style="width:${(inL / n) * 100}%"></div><div class="p-solid" style="width:${(solid / n) * 100}%"></div></div>
      </summary>
      <div class="path-list">${lessons.map((L) => {
        const st = lessonState(L), cur = L === next;
        return `<a href="#/lessons/i${L.n}" class="path-item ${st ? 'done' : ''} ${cur ? 'cur' : ''}">
          <span class="mk">${st ? '✓' : cur ? '▶' : L.num}</span>
          <span class="nm">${L.num}${L.part ? '.' + L.part : ''}. <span class="hz">${esc(L.zh)}</span> <small class="muted">${esc(L.ru)}</small></span>
          <span class="sc">${st ? st.score + '%' : cur ? 'следующий' : ''}</span>
        </a>`;
      }).join('')}</div>
    </details>`;
  }).join('') + '<p class="muted small" style="margin:10px 0 0"><span class="dot accent-dot"></span>в изучении · <span class="dot strong"></span>выучено (держится в памяти 3+ недели). Нажмите на уровень, чтобы раскрыть уроки.</p>';
}

/* ---------- Карточки ---------- */
let session = null;
function startSession() {
  // Берём не больше DAILY_CARD_LIMIT самых срочных карточек, чтобы после паузы не было «лавины»
  const allDue = dueCards().sort((a, b) => ((S.cards[a.id] && S.cards[a.id].due) || 0) - ((S.cards[b.id] && S.cards[b.id].due) || 0));
  const due = shuffle(allDue.slice(0, DAILY_CARD_LIMIT));
  const nw = newCards();
  const q = [...due];
  nw.forEach((w, i) => q.splice(Math.min(q.length, (i + 1) * 3), 0, w));
  session = { queue: q.map((w) => w.id), total: q.length, done: 0, revealed: false, mode: null, moreDue: Math.max(0, allDue.length - due.length) };
}
function clozeForWord(w) {
  const ex = exampleFor(w);
  if (!ex || !ex[0] || !ex[0].includes(w.hz)) return null;
  return { ex, masked: ex[0].replace(w.hz, '＿＿') };
}
function resolveWordMode(pref, w) {
  if (pref === 'cloze') return clozeForWord(w) ? 'cloze' : 'type';
  if (pref === 'dictate') return 'dictate';
  if (pref === 'type') return 'type';
  if (pref === 'mix') {
    return clozeForWord(w) ? pick(['type', 'cloze', 'cloze', 'dictate']) : pick(['type', 'dictate']);
  }
  return 'type';
}
function findHomophone(input, w) {
  const raw = input.trim();
  if (!/[\u4e00-\u9fff]/.test(raw) || normHz(raw) === normHz(w.hz)) return null;
  const targetPy = numberedPinyin(w.py);
  return ALL_WORDS.find((o) => o !== w && normHz(o.hz) === normHz(raw) && numberedPinyin(o.py) === targetPy) || null;
}
function wordPromptHtml(w, wmode, done, showHint) {
  if (wmode === 'cloze') {
    const cz = clozeForWord(w);
    if (cz) {
      const html = esc(cz.masked).replace(/＿＿/, `<span class="gap-blank">${done ? esc(w.hz) : '&nbsp;'}</span>`);
      return `<span class="task-pill t-teal">В контексте</span>
        <div class="hz gap-sent" style="margin:6px 0 4px">${html}</div>
        <div class="muted small" style="max-width:44ch">${esc(cz.ex[2])}</div>
        ${done ? '' : `<button type="button" class="btn-link-sm" id="wordHintBtn">${showHint ? esc(w.ru) : 'Подсказка: перевод слова'}</button>`}`;
    }
  }
  if (wmode === 'dictate') {
    return `<span class="task-pill t-indigo">Диктант на слух</span>
      <div class="row center" style="margin:6px 0 2px">${playBtn(w.hz, 'big')}${slowBtn(w.hz)}</div>
      ${done ? `<div class="ru reveal-in">${esc(w.ru)}</div>` : `<div class="muted small">Послушайте и запишите слово по-китайски</div>
        <button type="button" class="btn-link-sm" id="wordHintBtn">${showHint ? esc(w.ru) : 'Подсказка: перевод (если омоним)'}</button>`}`;
  }
  return `<div class="eyebrow">Напишите по-китайски</div><div class="prompt">${esc(w.ru)}</div>`;
}
function cardMode(w) {
  const m = S.settings.mode;
  if (m === 'voice') {
    const c = S.cards[w.id];
    if (!c) return 'read';
    return pick(['listen', 'listen', 'speak', 'speak']);
  }
  if (m === 'adaptive') {
    const c = S.cards[w.id];
    if (!c || c.iv < 3) return 'type';
    if (c.iv < 14) return clozeForWord(w) ? pick(['cloze', 'cloze', 'dictate']) : 'dictate';
    return clozeForWord(w) ? pick(['dictate', 'cloze', 'speak']) : pick(['dictate', 'speak']);
  }
  if (m !== 'mixed') return m;
  if (!S.cards[w.id]) return 'read';
  return pick(['read', 'listen', 'speak', 'speak']);
}
function renderLearn() {
  if (!session || !session.queue.length) startSession();
  if (!session.queue.length) {
    const more = dueCards().length;
    app.innerHTML = `<div class="card empty">
      <div class="empty-badge">${ico('checkCircle')}</div>
      <h2>${more ? 'Заход на сегодня готов!' : 'На сегодня всё!'}</h2>
      <p class="muted">${more ? `Вы прошли блок из ${DAILY_CARD_LIMIT} карточек. В очереди ещё ${more} — можно продолжить сейчас или вернуться завтра.` : 'Повторение на сегодня закончено. Новые слова приходят из уроков — карточки с ними появятся завтра.'}</p>
      <div class="row center" style="margin-top:8px;gap:8px">
        ${more ? `<button type="button" class="btn primary" id="moreCards">Ещё ${Math.min(more, DAILY_CARD_LIMIT)} карточек</button>` : ''}
        <a class="btn ${more ? 'soft' : 'primary big'}" href="#/" style="${more ? '' : 'max-width:340px'}">К плану на сегодня ${ico('arrowR')}</a>
      </div>
      <div class="row center" style="margin-top:10px">
        <a class="btn sm soft" href="#/review">${ico('pen')} Свободный повтор</a>
        <a class="btn sm soft" href="#/phrases">${ico('chat')} Фразы</a>
        <a class="btn sm soft" href="#/tones">${ico('wave')} Тоны</a>
      </div>
    </div>`;
    const mc = document.getElementById('moreCards');
    if (mc) mc.onclick = () => { session = null; renderLearn(); };
    session = null;
    setFocus(false);
    return;
  }
  setFocus(true, '#/');
  const w = WORD_BY_ID[session.queue[0]];
  if (!session.mode) session.mode = cardMode(w);
  const mode = session.mode;
  if (mode === 'type' || mode === 'cloze' || mode === 'dictate') return renderTypeCard(w, mode);
  const isNew = !S.cards[w.id];
  const isPhrase = w.deck === 'phr';
  const pct = Math.round((session.done / Math.max(1, session.total)) * 100);
  const rv = session.revealed;
  const pyLine = `<div class="py ${rv ? 'reveal-in' : ''}">${colorPinyin(w.py)}</div>`;
  let front = '';
  if (mode === 'read') {
    front = `${hanziDisplay(w.hz, { phrase: isPhrase })}${S.settings.showPinyin || rv ? pyLine : ''}`;
  } else if (mode === 'listen') {
    front = rv ? `${hanziDisplay(w.hz, { phrase: isPhrase })}${pyLine}` : `<div class="row center">${playBtn(w.hz, 'big')}${slowBtn(w.hz, '')}</div><div class="hint">Послушайте и вспомните значение</div>`;
  } else {
    front = `<div class="prompt">${esc(w.ru)}</div>${rv ? '' : '<div class="hint">Скажите вслух по-китайски, затем нажмите «Показать ответ» и сверьтесь с озвучкой</div>'}`;
    if (rv) front += `<div class="reveal-in">${hanziDisplay(w.hz, { phrase: isPhrase })}${pyLine}</div>`;
  }
  const back = rv && mode !== 'speak' ? `<div class="ru reveal-in">${esc(w.ru)}</div>` : '';
  const modeName = { read: 'Читаю → значение', listen: 'Слушаю → значение', speak: 'Говорю по-китайски' }[mode];
  app.innerHTML = `
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="row between" style="margin-bottom:10px">
      <span class="deck-tag ${isNew ? 'new' : ''}">${DECKS[w.deck].name}${isNew ? ' · новое' : ''} · ${modeName}</span>
      <span class="muted small tnum">${session.queue.length} осталось</span>
    </div>
    <div class="card flash">
      ${front}
      ${back}
      ${rv || mode !== 'listen' ? `<div class="row center" style="margin-top:4px">${(rv || mode === 'read') ? playBtn(w.hz) : ''}${rv ? slowBtn(w.hz) : ''}${rv && SR ? `<button type="button" class="btn sm soft" id="mic">${ico('mic')} Произношение</button>` : ''}</div><div id="recres" class="rec-result"></div>` : ''}
    </div>
    <div class="actions">
      ${rv ? `
        <div class="grades">
          <button type="button" class="again" data-g="0">Снова<small>${nextIvLabel(w.id, 0)}</small></button>
          <button type="button" class="hard" data-g="1">Трудно<small>${nextIvLabel(w.id, 1)}</small></button>
          <button type="button" class="good" data-g="2">Хорошо<small>${nextIvLabel(w.id, 2)}</small></button>
          <button type="button" class="easy" data-g="3">Легко<small>${nextIvLabel(w.id, 3)}</small></button>
        </div>
        <div class="kbd-hint"><span><span class="kbd">1–4</span> оценка</span></div>`
        : `<button type="button" class="btn primary big" id="reveal">Показать ответ</button>
        <div class="kbd-hint"><span><span class="kbd">Пробел</span> показать ответ</span><span><span class="kbd">1–4</span> оценка</span></div>`}
    </div>
  `;
  if (!rv && S.settings.autoplay && (mode === 'listen' || mode === 'read')) speak(w.hz);
  if (rv && S.settings.autoplay && mode === 'speak') speak(w.hz);
  const rb = document.getElementById('reveal');
  if (rb) rb.onclick = () => { session.revealed = true; renderLearn(); };
  app.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => answer(+b.dataset.g); });
  const mic = document.getElementById('mic');
  if (mic) mic.onclick = () => micCheck(w.hz, document.getElementById('recres'), mic);
}
// Карточка с вводом (обычный, в контексте или диктант): ввод → озвучка и пример. Оценка ставится сама.
function renderTypeCard(w, wmode = 'type') {
  const st = session.tstate || 'ask';
  const tries = session.ttries || 0;
  const done = st !== 'ask';
  const isNew = !S.cards[w.id];
  const ex = done && wmode !== 'cloze' ? exampleFor(w) : null;
  const pct = Math.round((session.done / Math.max(1, session.total)) * 100);
  const modeTag = wmode === 'cloze' ? ' · в контексте' : wmode === 'dictate' ? ' · диктант' : '';
  app.innerHTML = `
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="row between" style="margin-bottom:10px">
      <span class="deck-tag ${isNew ? 'new' : ''}">${DECKS[w.deck].name}${isNew ? ' · новое' : ''}${modeTag}</span>
      <span class="muted small tnum">${session.queue.length} осталось</span>
    </div>
    <div class="card flash">
      ${wordPromptHtml(w, wmode, done, !!session.showHint)}
      ${done ? `
        <div class="answer reveal-in ${st === 'right' ? 'ok' : 'bad'}">${st === 'right' ? `${ico('check')} ${tries ? 'Верно, со второй попытки' : 'Верно!'}` : `${ico('book')} Правильный ответ`}</div>
        <div class="reveal-in">${hanziDisplay(w.hz, { phrase: w.deck === 'phr' })}</div>
        <div class="py reveal-in">${colorPinyin(w.py)}</div>
        ${wmode === 'cloze' ? `<div class="small muted">${esc(w.ru)}</div>` : ''}
        ${session.lastInput ? answerDiff(session.lastInput, w) : ''}
        <div class="row center">${playBtn(w.hz)}${slowBtn(w.hz)}${SR ? `<button type="button" class="btn sm soft" id="mic">${ico('mic')} Произношение</button>` : ''}</div>
        <div id="recres" class="rec-result"></div>
        ${ex ? `<div class="example reveal-in"><div class="ex-lbl">Пример</div><div class="row" style="gap:12px;flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="hz">${esc(ex[0])}</div><div class="py small">${colorPinyin(ex[1])}</div><div class="small muted">${esc(ex[2])}</div></div>${playBtn(ex[0])}</div></div>` : ''}
      ` : `
        <input class="search answer-input" id="ans" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ansPlaceholder()}">
        <div id="fb" class="rec-result bad">${tries ? 'Неверно, попробуйте ещё раз' : ''}</div>
        <div class="check-row"><button type="button" class="btn primary" id="check">Проверить</button><button type="button" class="btn soft" id="giveup">Не помню</button></div>
        <p class="hint">${ansHint()}</p>`}
    </div>
    ${!done ? '' : `<div class="actions">${st !== 'right' ? `<button type="button" class="btn primary big" data-tg="0">Дальше ${ico('arrowR')} <small style="font-weight:400;opacity:.88">(повторю через пару карточек)</small></button>`
      : tries ? `<button type="button" class="btn primary big" data-tg="1">Дальше ${ico('arrowR')} <small style="font-weight:400;opacity:.88">(через ${nextIvLabel(w.id, 1)})</small></button>`
      : `<div class="grades two"><button type="button" class="good" data-tg="2">Хорошо<small>через ${nextIvLabel(w.id, 2)} · Enter</small></button><button type="button" class="easy" data-tg="3">Легко<small>через ${nextIvLabel(w.id, 3)}</small></button></div>`}</div>`}`;
  const hb = document.getElementById('wordHintBtn');
  if (hb) hb.onclick = () => { session.showHint = !session.showHint; renderLearn(); };
  if (!done) {
    if (wmode === 'dictate' && !session.dictPlayed) { session.dictPlayed = true; speak(w.hz); }
    const inp = document.getElementById('ans'); inp.focus();
    const check = () => {
      if (!inp.value.trim()) return;
      const altMatch = wmode === 'type' && ALL_WORDS.some((o) => o.ru === w.ru && o !== w && checkAnswer(inp.value, o));
      if (checkAnswer(inp.value, w) || altMatch) { session.tstate = 'right'; renderLearn(); }
      else {
        const hom = wmode === 'dictate' ? findHomophone(inp.value, w) : null;
        if (hom) {
          const fb = document.getElementById('fb');
          fb.className = 'rec-result muted';
          fb.innerHTML = `Звучит так же — это <span class="hz">${esc(hom.hz)}</span> («${esc(hom.ru)}»), а нужно слово «<b>${esc(w.ru)}</b>». Попробуйте ещё раз!`;
          inp.select();
          return;
        }
        session.ttries = tries + 1; session.lastInput = inp.value.trim();
        const fb = document.getElementById('fb');
        fb.className = 'rec-result bad';
        fb.innerHTML = wrongMsg(inp.value, w);
        inp.select();
      }
    };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); check(); } };
    document.getElementById('check').onclick = check;
    document.getElementById('giveup').onclick = () => { session.ttries = tries + 1; session.tstate = 'shown'; renderLearn(); };
  } else {
    if (S.settings.autoplay) speak(w.hz);
    app.querySelectorAll('[data-tg]').forEach((b) => { b.onclick = () => answer(+b.dataset.tg); });
    const first = app.querySelector('[data-tg]'); if (first) first.focus();
    const mic = document.getElementById('mic');
    if (mic) mic.onclick = () => micCheck(w.hz, document.getElementById('recres'), mic);
  }
}
function answer(g) {
  const id = session.queue.shift();
  grade(id, g);
  if (g === 0) session.queue.splice(Math.min(session.queue.length, 3), 0, id);
  else session.done++;
  session.revealed = false; session.mode = null; session.tstate = null; session.ttries = 0; session.lastInput = ''; session.showHint = false; session.dictPlayed = false;
  renderLearn();
}
document.addEventListener('keydown', (e) => {
  if (!location.hash.startsWith('#/learn') || !session || e.target.matches('input,select,textarea,button')) return;
  if (session.mode === 'type' || session.mode === 'cloze' || session.mode === 'dictate') return;
  if (!session.revealed && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); session.revealed = true; renderLearn(); }
  else if (session.revealed && ['1', '2', '3', '4'].includes(e.key)) answer(+e.key - 1);
});

function micCheck(target, out, btn, onScore) {
  stopSpeech();
  out.className = 'rec-result muted';
  out.innerHTML = `${ico('mic')} Говорите…`;
  if (btn) { btn.disabled = true; btn.classList.add('recording'); }
  listen((alts) => {
    if (btn) { btn.disabled = false; btn.classList.remove('recording'); }
    const best = alts.map((a) => ({ a, s: similarity(target, a) })).sort((x, y) => y.s - x.s)[0];
    const pct = Math.round(best.s * 100);
    out.className = 'rec-result ' + (pct >= 80 ? 'ok' : 'bad');
    const d = charDiff(best.a, target);
    const label = pct >= 80 ? `${ico('checkCircle')} Отлично!` : pct >= 50 ? 'Почти точно' : `${ico('xCircle')} Не похоже`;
    out.innerHTML = `<b>${label} (${pct}%)</b><div>Распознано: <span class="hz diff">${d.a || '—'}</span></div>${d.miss ? `<div>Образец: <span class="hz diff">${d.t}</span> <span class="small muted">— подчёркнуто то, что не получилось</span></div>` : ''}`;
    if (onScore) onScore(pct);
  }, (err) => {
    if (btn) { btn.disabled = false; btn.classList.remove('recording'); }
    out.className = 'rec-result bad';
    out.textContent = err;
  });
}

/* ---------- Примеры предложений ---------- */
const EXAMPLES = {};
EXAMPLES_RAW.trim().split('\n').forEach((l) => { const [w, hz, py, ru] = l.split('|'); EXAMPLES[w] = [hz, py, ru]; });
const EX_CORPUS = [
  ...Object.values(EXAMPLES),
  ...SITUATIONS.flatMap((s) => s.phrases.map((p) => [p[0], p[1], p[2]])),
  ...ALL_GRAMMAR.flatMap((g) => g.ex),
  ...(typeof COURSE !== 'undefined' ? COURSE.flatMap((L) => [...L.gram.flatMap((g) => g.ex), ...L.dlg.map((d) => d.slice(1))]) : []),
].filter((e) => !e[0].includes('…'));
function exampleFor(w) {
  if (w.deck === 'phr') return null;
  if (EXAMPLES[w.hz]) return EXAMPLES[w.hz];
  const found = EX_CORPUS.filter((e) => e[0].includes(w.hz) && e[0] !== w.hz + '。');
  if (!found.length) return null;
  return found.sort((a, b) => a[0].length - b[0].length)[0];
}

/* ---------- Повтор: свободная тренировка с вводом ---------- */
function numberedPinyin(py) {
  return syllables(py).map((x) => { const t = toneOf(x); return plain(x).replace(/'/g, '') + (t < 5 ? t : ''); }).join('');
}
function checkAnswer(input, w) {
  const raw = input.trim();
  if (!raw) return false;
  if (/[一-鿿]/.test(raw)) return normHz(raw) === normHz(w.hz);
  if (S.settings.hanziOnly) return false;
  const inp = raw.toLowerCase().replace(/v/g, 'u').replace(/ü/g, 'u').replace(/[\s'’.,!?。，！？…—-]/g, '');
  if (/\d/.test(inp)) return inp.replace(/[05]/g, '') === numberedPinyin(w.py);
  if (S.settings.strictTones) return false;
  return plain(inp) === plain(w.py).replace(/[\s'’.,!?。，！？…—-]/g, '');
}
function nHz(n) { return n % 10 === 1 && n % 100 !== 11 ? 'иероглиф' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'иероглифа' : 'иероглифов'; }
function wrongMsg(input, w) {
  const hasHz = /[一-鿿]/.test(input);
  if (S.settings.hanziOnly && !hasHz) return `${ico('keyboard')} Нужны иероглифы: наберите пиньинь на китайской клавиатуре и выберите нужный иероглиф`;
  if (!hasHz && S.settings.strictTones && !/\d/.test(input)) return `${ico('wave')} Укажите тоны цифрами (например, <b>ni3hao3</b>) — включена проверка тонов`;
  if (!w) return `${ico('xCircle')} Неверно, попробуйте ещё раз`;
  if (hasHz) {
    const d = charDiff(input, w.hz);
    const len = [...normHz(w.hz)].length;
    const notes = [];
    if (d.extra) notes.push(d.extra === [...normHz(input)].length ? 'ни один иероглиф не подходит' : 'красным — неверные или лишние');
    if (d.miss) notes.push(`не хватает ${d.miss} ${nHz(d.miss)}`);
    return `${ico('xCircle')} Ваш ответ: <span class="hz diff">${d.a}</span><div class="small muted">${notes.join(', ')} · в слове ${len} ${nHz(len)}. Попробуйте ещё раз.</div>`;
  }
  const d = pinyinDiff(input, w.py);
  return `${ico('xCircle')} Ваш ответ: <span class="diff">${d.html}</span><div class="small muted">${d.bad ? 'красным — неверные слоги' : ''}${d.bad && d.miss ? ', ' : ''}${d.miss ? `не хватает слогов: ${d.miss}` : ''}${!d.bad && !d.miss && S.settings.strictTones ? 'проверьте номера тонов' : ''}. Попробуйте ещё раз.</div>`;
}
function answerDiff(input, w) {
  if (!input) return '';
  if (/[一-鿿]/.test(input)) {
    const d = charDiff(input, w.hz);
    return `<div class="diff-box">Вы написали: <span class="hz diff">${d.a}</span> → правильно: <span class="hz diff">${d.t}</span></div>`;
  }
  return `<div class="diff-box">Вы написали: <span class="diff">${pinyinDiff(input, w.py).html}</span></div>`;
}
function ansPlaceholder() { return S.settings.hanziOnly ? 'Введите иероглифы' : S.settings.strictTones ? 'Иероглифы или пиньинь с тонами (ni3hao3)' : 'Иероглифы или пиньинь'; }
function ansHint() { return S.settings.hanziOnly ? `${ico('keyboard')} Китайская клавиатура: наберите пиньинь и выберите иероглиф` : S.settings.strictTones ? 'Указывайте тоны цифрами (ni3hao3). ü пишется как v или u.' : 'Тоны можно не ставить. ü пишется как v или u.'; }
function dayLabel(key) {
  if (key === todayKey()) return 'Сегодня';
  const y = new Date(); y.setDate(y.getDate() - 1);
  if (key === todayKey(y)) return 'Вчера';
  const [Y, M, D] = key.split('-').map(Number);
  return new Date(Y, M - 1, D).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' });
}
function startedIn(deck) { return DECKS[deck].words.filter((w) => S.cards[w.id]); }
function reviewSets() {
  const sets = {};
  const started = ALL_WORDS.filter((w) => S.cards[w.id]);
  Object.keys(S.days).sort().reverse().forEach((k) => {
    const added = started.filter((w) => S.cards[w.id].added === k);
    const seen = (S.days[k].ids || []).map((id) => WORD_BY_ID[id]).filter(Boolean);
    if (added.length) sets['new:' + k] = { name: `${dayLabel(k)}: новые слова`, words: added };
    if (seen.length) sets['seen:' + k] = { name: `${dayLabel(k)}: всё, что повторялось`, words: seen };
  });
  [...HSK_DECKS, 'life'].forEach((k) => {
    sets['started:' + k] = { name: `${DECKS[k].name}: начатые`, words: startedIn(k) };
    sets['all:' + k] = { name: `${DECKS[k].name}: все слова`, words: DECKS[k].words };
  });
  SITUATIONS.forEach((s) => {
    sets['sit:' + s.id] = { name: s.title, sitId: s.id, words: DECKS.phr.words.filter((w) => w.sit === s.title) };
  });
  if (typeof course === 'function') course().forEach((L) => {
    sets['lesson:' + L.key] = { name: `${lessonName(L)} · ${L.zh}`, words: L.ids.map((id) => WORD_BY_ID[id]), L };
  });
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 6);
  sets.hard = { name: 'Трудные слова', words: started.filter((w) => S.cards[w.id].lapses > 0 || S.cards[w.id].ef < 2.3) };
  sets.week = { name: 'Изученные за 7 дней', words: started.filter((w) => S.cards[w.id].added >= todayKey(weekAgo)) };
  sets.started = { name: 'Все начатые слова', words: started };
  sets.mistakes = { name: 'Ошибки в повторе', words: (S.mistakes || []).map((id) => WORD_BY_ID[id]).filter(Boolean) };
  return sets;
}
let rv = null; // текущая тренировка слов
let reviewTab = 'all'; // all | words | grammar
function chip(key, set) {
  const n = set.words.length;
  const sm = set.sitId && SIT_META[set.sitId] ? ico(SIT_META[set.sitId].ic) + ' ' : '';
  return `<button type="button" class="chip" data-set="${esc(key)}" ${n ? '' : 'disabled'}>${sm}${esc(set.name)} <b>${n}</b></button>`;
}
function gChip(key, name, count) {
  return `<button type="button" class="chip" data-gset="${esc(key)}" ${count ? '' : 'disabled'}>${esc(name)} <b>${count}</b></button>`;
}
function reviewDates(sets) {
  return Object.keys(S.days).sort().reverse().map((k) => {
    const ns = sets['new:' + k], ss = sets['seen:' + k];
    if (!ns && !ss) return null;
    return {
      key: k, label: dayLabel(k),
      newKey: ns ? 'new:' + k : null, newN: ns ? ns.words.length : 0,
      seenKey: ss ? 'seen:' + k : null, seenN: ss ? ss.words.length : 0,
    };
  }).filter(Boolean);
}
function dateRowsHtml(dates) {
  return dates.map((d) => `<div class="date-row">
    <span class="date-lbl">${esc(d.label)}</span>
    <span class="date-acts">
      ${d.newKey ? `<button type="button" class="date-btn" data-set="${esc(d.newKey)}">Новые <b>${d.newN}</b></button>` : ''}
      ${d.seenKey ? `<button type="button" class="date-btn" data-set="${esc(d.seenKey)}">Всё <b>${d.seenN}</b></button>` : ''}
    </span>
  </div>`).join('');
}
function closeModal() {
  const m = document.getElementById('appModal');
  if (m) m.remove();
  const wp = document.getElementById('wordPop');
  if (wp) wp.remove();
  document.body.classList.remove('modal-open');
}
function openDatesModal(dates, sets, onPick) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.id = 'appModal';
  wrap.className = 'modal-backdrop';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'Повтор по датам');
  wrap.innerHTML = `<div class="modal-card">
    <div class="modal-head">
      <div><b>Повтор по датам</b><span class="muted small tnum" style="margin-left:8px">${dates.length}</span></div>
      <button type="button" class="icon-btn" id="closeModal" aria-label="Закрыть">${ico('x')}</button>
    </div>
    ${dates.length > 7 ? `<div class="modal-search"><input class="search" id="dateFilter" type="search" placeholder="Фильтр: май, вчера, 15…" autocomplete="off"></div>` : ''}
    <div class="modal-body" id="modalDates">${dateRowsHtml(dates)}</div>
  </div>`;
  document.body.appendChild(wrap);
  document.body.classList.add('modal-open');
  const bind = () => {
    wrap.querySelectorAll('[data-set]').forEach((b) => {
      b.onclick = () => { closeModal(); if (onPick) onPick(b.dataset.set); else startReview(sets[b.dataset.set]); };
    });
  };
  bind();
  wrap.querySelector('#closeModal').onclick = closeModal;
  wrap.onclick = (e) => { if (e.target === wrap) closeModal(); };
  const df = wrap.querySelector('#dateFilter');
  if (df) {
    df.oninput = () => {
      const q = df.value.trim().toLowerCase();
      const filtered = !q ? dates : dates.filter((d) => d.label.toLowerCase().includes(q) || d.key.includes(q));
      wrap.querySelector('#modalDates').innerHTML = dateRowsHtml(filtered) || '<p class="muted small" style="padding:16px 0;text-align:center">Дат не найдено</p>';
      bind();
    };
  }
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.getElementById('appModal')) closeModal(); });

function saveReviewDraft() {
  if (rv && rv.queue && rv.queue.length) S.reviewDraft = JSON.parse(JSON.stringify({ ...rv, state: 'ask', tries: 0, lastInput: '', showHint: false, dictPlayed: false }));
  else delete S.reviewDraft;
  save();
}
function saveGramDraft() {
  if (grv && grv.i < grv.tasks.length) S.gramDraft = JSON.parse(JSON.stringify({ ...grv, state: null }));
  else delete S.gramDraft;
  save();
}
function resumeBanner(kind) {
  const d = kind === 'gram' ? S.gramDraft : S.reviewDraft;
  if (!d) return '';
  const left = kind === 'gram' ? d.tasks.length - d.i : d.queue.length;
  return `<div class="card" id="resumeRv" style="border-left:4px solid var(--accent, #c8102e)">
    <div class="row between" style="gap:10px;flex-wrap:wrap">
      <div><b>Незаконченный повтор: ${esc(d.name)}</b><div class="muted small">Осталось: ${left}</div></div>
      <div class="row" style="gap:8px"><button type="button" class="btn primary" id="rvResume">${ico('repeat')} Продолжить</button><button type="button" class="btn soft" id="rvDrop">Сбросить</button></div>
    </div></div>`;
}
function mountResume(kind) {
  const html = resumeBanner(kind);
  if (!html) return;
  const lead = app.querySelector('.lead') || app.querySelector('h1');
  if (!lead) return;
  lead.insertAdjacentHTML('afterend', html);
  document.getElementById('rvResume').onclick = () => {
    if (kind === 'gram') { grv = S.gramDraft; grv.state = null; location.hash = '#/review/gram'; }
    else { rv = S.reviewDraft; location.hash = '#/review/go'; }
  };
  document.getElementById('rvDrop').onclick = () => {
    if (kind === 'gram') { delete S.gramDraft; grv = null; } else { delete S.reviewDraft; rv = null; }
    save(); renderReview();
  };
}
function renderReview(arg) {
  if (arg === 'all') return renderUnifiedReview();
  if (arg === 'go' && !rv && S.reviewDraft) rv = S.reviewDraft;
  if (arg === 'gram' && !grv && S.gramDraft) { grv = S.gramDraft; grv.state = null; }
  if (arg === 'go' && rv) return drawReviewCard();
  if (arg === 'gram' && typeof renderGramSession === 'function' && grv) return renderGramSession();
  if (arg === 'gsrs' && typeof dueGram === 'function') {
    const dg = dueGram();
    reviewTab = 'grammar';
    if (dg.length) {
      startGramDrill({ name: 'Грамматика на повторение', topics: dg, srsMode: true, size: Math.min(20, Math.max(8, dg.length * 2)) });
      return;
    }
  }
  if (arg === 'g') reviewTab = 'grammar';
  const dueG = typeof dueGram === 'function' ? dueGram().length : 0;
  const tabBar = `<div class="seg review-tabs" id="rvTab">
    <button type="button" data-rt="all" class="${reviewTab === 'all' ? 'on' : ''}">${ico('spark')} Всё</button>
    <button type="button" data-rt="words" class="${reviewTab === 'words' ? 'on' : ''}">${ico('pen')} Слова</button>
    <button type="button" data-rt="grammar" class="${reviewTab === 'grammar' ? 'on' : ''}">${ico('layers')} Грамматика${dueG ? ` <span class="tab-dot">${dueG}</span>` : ''}</button>
  </div>`;

  if (reviewTab === 'all') {
    renderAllReviewHub(tabBar);
    return;
  }
  if (reviewTab === 'grammar' && typeof gramTopics === 'function') {
    renderGrammarReviewHub(tabBar);
    mountResume('gram');
    return;
  }

  const sets = reviewSets();
  const size = S.settings.reviewSize ?? 20;
  const rmode = S.settings.reviewMode || 'mix';
  const retryOn = S.settings.retryUntilRight !== false;
  const modeDesc = {
    mix: '<b>Микс:</b> чередует ввод по-русски, пропуск в живом предложении и диктант на слух.',
    type: '<b>Ввод:</b> русское слово → вводите по-китайски.',
    cloze: '<b>В контексте:</b> вписываете пропущенное слово прямо в реальное китайское предложение.',
    dictate: '<b>Диктант на слух:</b> слышите произношение (без перевода) → записываете слово; омонимы подсказываются.',
  }[rmode];
  const dates = reviewDates(sets);
  const topDates = dates.slice(0, 5);
  const restDates = dates.length - topDates.length;
  app.innerHTML = `<div class="row between" style="margin-bottom:8px"><h1 style="margin:0">Повтор</h1>${tabBar}</div>
    <p class="lead">Тренировка слов с выбором формата. Ошибки попадают в «Ошибки в повторе», а начатые слова — в ближайшее основное повторение.</p>
    <div class="card plan-card" style="margin-bottom:14px">
      <div class="row between" style="gap:10px;flex-wrap:wrap">
        <div>
          <div class="eyebrow">Всё в одном месте</div>
          <b>Общий повтор: слова + тоны + грамматика</b>
          <div class="muted small">Одна лента из ~18 заданий без переключений между разделами</div>
        </div>
        <div class="row" style="gap:8px">
          ${S.mixDraft ? `<button type="button" class="btn primary" id="mixResume">${ico('repeat')} Продолжить (${S.mixDraft.items.length - S.mixDraft.i})</button><button type="button" class="btn soft" id="mixNew">Заново</button>`
            : `<button type="button" class="btn primary" id="mixNew">${ico('spark')} Начать общий повтор</button>`}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="row between" style="gap:10px;margin-bottom:10px">
        <span class="small muted" style="font-weight:600">Формат:</span>
        <div class="seg" id="rmode">${[['mix', 'Микс'], ['type', 'Ввод'], ['cloze', 'В контексте'], ['dictate', 'Диктант']].map(([k, n]) => `<button type="button" data-rm="${k}" class="${rmode === k ? 'on' : ''}">${n}</button>`).join('')}</div>
      </div>
      <div class="row between" style="gap:10px">
        <span class="small muted" style="font-weight:600">Слов за раз:</span>
        <div class="seg" id="rsize">${[10, 20, 50, 0].map((n) => `<button type="button" data-n="${n}" class="${size === n ? 'on' : ''}">${n || 'Все'}</button>`).join('')}</div>
      </div>
      <p class="muted small" style="margin:10px 0 8px">${modeDesc}</p>
      <label class="switch-row" style="padding-bottom:0">
        <span class="sw-text"><b>Дожимать ошибки до верного ответа</b><small>Слово возвращается через 3 карточки, пока не введёте его без ошибок</small></span>
        <input type="checkbox" id="rretry" ${retryOn ? 'checked' : ''}>
      </label>
    </div>
    <h2>Особые</h2>
    <div class="chips">${['mistakes', 'hard', 'week', 'started'].map((k) => chip(k, sets[k])).join('')}</div>
    <h2>По урокам</h2>
    <div class="card">${lessonReviewBox(sets)}</div>
    <div class="sec-head"><h2>По дням</h2>${dates.length ? `<span class="sec-meta">${dates.length} ${dates.length === 1 ? 'день' : dates.length < 5 ? 'дня' : 'дней'}</span>` : ''}</div>
    ${topDates.length ? `<div class="card flush">${dateRowsHtml(topDates)}</div>
      ${restDates > 0 ? `<button type="button" class="btn soft" id="allDatesBtn" style="width:100%;margin-top:-4px">${ico('calendar')} Все даты (ещё ${restDates})</button>` : ''}`
      : '<p class="muted small">Здесь появятся дни занятий, как только вы пройдёте первые уроки или карточки во вкладке «Карточки».</p>'}
    <h2>По уровням</h2>
    <div class="chips">${[...HSK_DECKS, 'life'].flatMap((k) => [chip('started:' + k, sets['started:' + k]), chip('all:' + k, sets['all:' + k])]).join('')}</div>
    <h2>По ситуациям (фразы)</h2>
    <div class="chips">${SITUATIONS.map((s) => chip('sit:' + s.id, sets['sit:' + s.id])).join('')}</div>`;
  app.querySelectorAll('#rvTab [data-rt]').forEach((b) => { b.onclick = () => { reviewTab = b.dataset.rt; renderReview(); }; });
  mountResume('words');
  const mn = document.getElementById('mixNew');
  if (mn) mn.onclick = () => startUnifiedReview(18);
  const mr = document.getElementById('mixResume');
  if (mr) mr.onclick = () => { mrv = S.mixDraft; location.hash = '#/review/all'; };
  app.querySelectorAll('#rmode [data-rm]').forEach((b) => { b.onclick = () => { S.settings.reviewMode = b.dataset.rm; save(); renderReview(); }; });
  app.querySelectorAll('#rsize [data-n]').forEach((b) => { b.onclick = () => { S.settings.reviewSize = +b.dataset.n; save(); renderReview(); }; });
  document.getElementById('rretry').onchange = (e) => { S.settings.retryUntilRight = e.target.checked; save(); };
  app.querySelectorAll('[data-set]').forEach((b) => { b.onclick = () => startReview(sets[b.dataset.set]); });
  const ad = document.getElementById('allDatesBtn');
  if (ad) ad.onclick = () => openDatesModal(dates, sets);
  const lsel = document.getElementById('lsel');
  if (lsel) {
    const lgo = document.getElementById('lgo');
    lsel.onchange = () => { try { localStorage.setItem('zh-review-lesson', lsel.value); } catch (e) { /* нет хранилища */ } };
    lgo.onclick = () => startReview(sets[lsel.value]);
  }
}

function renderGrammarReviewHub(tabBar) {
  const all = gramTopics();
  const due = dueGram();
  const started = startedGram();
  const diff = S.settings.gramDiff || 'normal';
  const size = S.settings.gramSize ?? 15;
  const gsets = {};
  gsets.mistakes = { name: 'Ошибки по грамматике', topics: (S.gramMistakes || []).map(gramById).filter(Boolean) };
  gsets.hard = { name: 'Трудные темы', topics: started.filter((g) => S.gram[g.id] && (S.gram[g.id].lapses > 0 || S.gram[g.id].ef < 2.3)) };
  gsets.started = { name: 'Все пройденные темы', topics: started };
  gsets.traps = { name: 'Классические ловушки', topics: all.filter((g) => g.lvl <= S.settings.maxLevel && g.pool.some((e) => makeGramTrap(e, g))) };
  [1, 2, 3, 4].forEach((lv) => {
    gsets['gst:' + lv] = { name: `HSK ${lv}: пройденные`, topics: started.filter((g) => g.lvl === lv) };
    gsets['gall:' + lv] = { name: `HSK ${lv}: вся грамматика`, topics: all.filter((g) => g.lvl === lv) };
  });
  GRAM_CATS.forEach((cat) => {
    gsets['cat:' + cat.id] = { name: cat.name, topics: all.filter((g) => g.cat === cat.id) };
  });
  const c = course();
  const opened = c.filter((L) => lessonState(L) || L.ids.some((id) => S.cards[id]));
  const recent = [...opened].sort((a, b) => ((lessonState(b) || {}).date || '').localeCompare((lessonState(a) || {}).date || '')).slice(0, 4);
  let saved = null; try { saved = localStorage.getItem('zh-review-glesson'); } catch (e) { /* нет хранилища */ }
  const curKey = c.some((L) => L.key === saved) ? saved : (recent[0] || nextLesson()).key;
  const opt = (L) => `<option value="${L.key}" ${L.key === curKey ? 'selected' : ''}>${lessonState(L) ? '✓' : '○'} ${esc(lessonName(L))} · ${esc(L.zh)} (${L.gram.length} тем)</option>`;
  const groups = [1, 2, 3, 4].map((lv) => `<optgroup label="HSK ${lv}">${c.filter((L) => L.lvl === lv).map(opt).join('')}</optgroup>`).join('');

  app.innerHTML = `<div class="row between" style="margin-bottom:8px"><h1 style="margin:0">Повтор</h1>${tabBar}</div>
    <p class="lead">Глубокая отработка грамматики: умные пропуски с похожими конструкциями, парные союзы, поиск калек с русского, активный ввод конструкции, порядок слов с лишним словом и перевод предложений.</p>

    ${due.length ? `<button type="button" class="card due-card due-btn" id="dueGramGo">
      <span class="due-ic gram-ic">${ico('layers')}</span>
      <span style="text-align:left">
        <b>Повторить грамматику: ${due.length} ${due.length === 1 ? 'тема' : due.length < 5 ? 'темы' : 'тем'}</b>
        <small>интервальное повторение по пройденным урокам</small>
      </span>
      <span class="go">${ico('chevR')}</span>
    </button>` : started.length
      ? `<div class="done-line">${ico('checkCircle')} Грамматика на сегодня повторена · изучено тем: ${started.length}</div>`
      : `<div class="card soft small muted" style="margin-bottom:14px">Темы грамматики автоматически попадают в интервальное повторение после прохождения уроков — но тренировать любой уровень и категорию можно уже сейчас.</div>`}

    <div class="card">
      <div class="row between" style="gap:12px;margin-bottom:10px">
        <span class="small muted" style="font-weight:600">Сложность:</span>
        <div class="seg" id="gdiff">
          <button type="button" data-d="normal" class="${diff === 'normal' ? 'on' : ''}">Обычная</button>
          <button type="button" data-d="hard" class="${diff === 'hard' ? 'on' : ''}">Глубокая</button>
        </div>
      </div>
      <div class="row between" style="gap:12px">
        <span class="small muted" style="font-weight:600">Заданий за раз:</span>
        <div class="seg" id="gsize">${[8, 15, 25, 0].map((n) => `<button type="button" data-n="${n}" class="${size === n ? 'on' : ''}">${n || 'Все'}</button>`).join('')}</div>
      </div>
      <p class="muted small" style="margin:10px 0 0">${diff === 'hard' ? '<b>Глубокая:</b> максимум активного ввода (вписывание конструкций, перевод предложений целиком, порядок слов с лишним словом и поиск ошибок).' : '<b>Обычная:</b> баланс узнавания (парные союзы, поиск ошибок, похожие конструкции) и активной практики (ввод конструкции, порядок слов).'}</p>
    </div>

    <h2>Особые</h2>
    <div class="chips">${['mistakes', 'hard', 'started', 'traps'].map((k) => gChip(k, gsets[k].name, gsets[k].topics.length)).join('')}</div>

    <h2>По урокам</h2>
    <div class="card">
      ${recent.length ? `<div class="chips" style="margin-bottom:10px">${recent.map((L) => `<button type="button" class="chip" data-gl="${esc(L.key)}">HSK${L.lvl} · ${L.num}${L.part ? '.' + L.part : ''} ${esc(L.zh)} <b>${L.gram.length}</b></button>`).join('')}</div>` : ''}
      <div class="row lesson-pick" style="margin-top:0"><select id="glsel" aria-label="Урок">${groups}</select><button type="button" class="btn primary" id="glgo">Тренировать урок</button></div>
    </div>

    <h2>По уровням</h2>
    <div class="chips">${[1, 2, 3, 4].flatMap((lv) => [gChip('gst:' + lv, gsets['gst:' + lv].name, gsets['gst:' + lv].topics.length), gChip('gall:' + lv, gsets['gall:' + lv].name, gsets['gall:' + lv].topics.length)]).join('')}</div>

    <h2>По категориям</h2>
    <div class="chips">${GRAM_CATS.map((cat) => gChip('cat:' + cat.id, cat.name, gsets['cat:' + cat.id].topics.length)).join('')}</div>`;

  app.querySelectorAll('#rvTab [data-rt]').forEach((b) => { b.onclick = () => { reviewTab = b.dataset.rt; renderReview(); }; });
  const dgBtn = document.getElementById('dueGramGo');
  if (dgBtn) dgBtn.onclick = () => startGramDrill({ name: 'Грамматика на повторение', topics: due, srsMode: true, size: size || 20 });
  app.querySelectorAll('#gdiff [data-d]').forEach((b) => { b.onclick = () => { S.settings.gramDiff = b.dataset.d; save(); renderReview(); }; });
  app.querySelectorAll('#gsize [data-n]').forEach((b) => { b.onclick = () => { S.settings.gramSize = +b.dataset.n; save(); renderReview(); }; });
  app.querySelectorAll('[data-gset]').forEach((b) => {
    b.onclick = () => {
      const gs = gsets[b.dataset.gset];
      startGramDrill({ name: gs.name, topics: gs.topics });
    };
  });
  app.querySelectorAll('[data-gl]').forEach((b) => {
    b.onclick = () => {
      const L = c.find((x) => x.key === b.dataset.gl);
      if (L) startGramDrill({ name: `Грамматика · ${lessonName(L)}`, topics: all.filter((g) => g.lessonKey === L.key), size: 0 });
    };
  });
  const glsel = document.getElementById('glsel');
  if (glsel) {
    glsel.onchange = () => { try { localStorage.setItem('zh-review-glesson', glsel.value); } catch (e) {} };
    document.getElementById('glgo').onclick = () => {
      const L = c.find((x) => x.key === glsel.value);
      if (L) startGramDrill({ name: `Грамматика · ${lessonName(L)}`, topics: all.filter((g) => g.lessonKey === L.key), size: 0 });
    };
  }
}
function lessonReviewBox(sets) {
  if (typeof course !== 'function') return '';
  const c = course();
  const opened = c.filter((L) => lessonState(L) || L.ids.some((id) => S.cards[id]));
  const recent = [...opened].sort((a, b) => ((lessonState(b) || {}).date || '').localeCompare((lessonState(a) || {}).date || '')).slice(0, 4);
  let saved = null; try { saved = localStorage.getItem('zh-review-lesson'); } catch (e) { /* нет хранилища */ }
  const cur = sets[saved] ? saved : 'lesson:' + (recent[0] || nextLesson()).key;
  const opt = (L) => `<option value="lesson:${L.key}" ${'lesson:' + L.key === cur ? 'selected' : ''}>${lessonState(L) ? '✓' : L.ids.some((id) => S.cards[id]) ? '◐' : '○'} ${esc(lessonName(L))} · ${esc(L.zh)}</option>`;
  const groups = [1, 2, 3, 4].map((lv) => `<optgroup label="HSK ${lv}">${c.filter((L) => L.lvl === lv).map(opt).join('')}</optgroup>`).join('');
  return `${recent.length ? `<div class="chips" style="margin-bottom:10px">${recent.map((L) => chip('lesson:' + L.key, { name: `HSK${L.lvl} · ${L.num}${L.part ? '.' + L.part : ''} ${L.zh}`, words: sets['lesson:' + L.key].words })).join('')}</div>` : ''}
    <div class="row lesson-pick" style="margin-top:0"><select id="lsel" aria-label="Урок">${groups}</select><button type="button" class="btn primary" id="lgo">Повторить слова</button></div>
    <p class="muted small" style="margin:8px 0 0">✓ пройден · ◐ слова уже в карточках · ○ ещё не начат</p>`;
}
function startReview(set) {
  const size = S.settings.reviewSize ?? 20;
  const pref = S.settings.reviewMode || 'mix';
  let words = shuffle([...set.words]);
  if (size > 0) words = words.slice(0, size);
  const modes = {};
  words.forEach((w) => { modes[w.id] = resolveWordMode(pref, w); });
  rv = {
    name: set.name, pref, queue: words.map((w) => w.id), modes,
    total: words.length, done: 0, right: 0, wrong: [],
    state: 'ask', tries: 0, retried: {}, said: {}, showHint: false, dictPlayed: false,
  };
  saveReviewDraft();
  location.hash = '#/review/go';
}
function drawReviewCard() {
  if (!rv.queue.length) {
    if (S.reviewDraft) { delete S.reviewDraft; save(); }
    const wrongWords = rv.wrong.map((id) => WORD_BY_ID[id]);
    const saidIds = Object.keys(rv.said || {});
    const weakSaid = saidIds.filter((id) => rv.said[id] < 80);
    app.innerHTML = `<div class="card empty">
      <div class="empty-badge ${rv.wrong.length ? 'accent' : ''}">${ico(rv.wrong.length ? 'spark' : 'trophy')}</div>
      <h2>${esc(rv.name)}: готово</h2>
      <p>С первой попытки: <b class="tnum">${rv.right}</b> из <span class="tnum">${rv.total}</span></p>
      ${wrongWords.length ? `<p class="muted small">Было трудно: ${wrongWords.map((w) => `<span class="hz">${esc(w.hz)}</span>`).join(', ')}</p>` : ''}
      ${saidIds.length ? `<p>Произношение: <b class="tnum">${Math.round(saidIds.reduce((a, id) => a + rv.said[id], 0) / saidIds.length)}%</b> <span class="muted small">(проверено слов: ${saidIds.length})</span></p>` : ''}
      ${weakSaid.length ? `<p class="muted small">Потренируйте вслух: ${weakSaid.map((id) => `<span class="hz">${esc(WORD_BY_ID[id].hz)}</span> ${rv.said[id]}%`).join(', ')}</p>` : ''}
      <div class="row center" style="margin-top:10px">
        ${wrongWords.length ? `<button type="button" class="btn primary" id="again">${ico('repeat')} Повторить ошибки</button>` : ''}
        <a class="btn soft" href="#/review">К списку</a>
      </div>
    </div>`;
    const a = document.getElementById('again');
    if (a) a.onclick = () => { startReview({ name: 'Ошибки', words: wrongWords }); router(); };
    return;
  }
  const w = WORD_BY_ID[rv.queue[0]];
  const wmode = (rv.modes && rv.modes[w.id]) || 'type';
  const retries = rv.retried[w.id] || 0;
  const pct = Math.round((rv.done / Math.max(1, rv.total)) * 100);
  const done = rv.state !== 'ask';
  const ex = done && wmode !== 'cloze' ? exampleFor(w) : null;
  app.innerHTML = `
    <div class="row between" style="margin-bottom:8px"><b class="small">${esc(rv.name)}</b><span class="muted small tnum">${rv.queue.length} осталось</span></div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="card flash">
      <div class="row center" style="gap:6px">
        <span class="deck-tag">${DECKS[w.deck].name}${w.sit ? ' · ' + esc(w.sit) : ''}</span>
        ${retries ? '<span class="pill accent">повтор ошибки</span>' : ''}
      </div>
      ${wordPromptHtml(w, wmode, done, !!rv.showHint)}
      ${done ? `
        <div class="answer reveal-in ${rv.state === 'right' ? 'ok' : 'bad'}">${rv.state === 'right' ? `${ico('check')} Верно!` : `${ico('book')} Правильный ответ`}</div>
        <div class="reveal-in">${hanziDisplay(w.hz, { phrase: w.deck === 'phr' })}</div>
        <div class="py reveal-in">${colorPinyin(w.py)}</div>
        ${wmode === 'cloze' ? `<div class="small muted">${esc(w.ru)}</div>` : ''}
        ${rv.lastInput ? answerDiff(rv.lastInput, w) : ''}
        <div class="row center">${playBtn(w.hz)}${slowBtn(w.hz)}</div>
        ${SR ? `<button type="button" class="btn big ${rv.said[w.id] != null ? 'soft' : 'primary'}" id="mic" style="margin-top:6px;max-width:420px">${ico('mic')} ${rv.said[w.id] != null ? 'Сказать ещё раз' : 'Скажите вслух — проверю'}</button><div id="recres" class="rec-result"></div>` : ''}
        ${ex ? `<div class="example reveal-in"><div class="ex-lbl">Пример</div>
          <div class="row" style="gap:12px;flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="hz">${esc(ex[0])}</div><div class="py small">${colorPinyin(ex[1])}</div><div class="small muted">${esc(ex[2])}</div></div>${playBtn(ex[0])}</div></div>` : ''}
      ` : `
        <input class="search answer-input" id="ans" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ansPlaceholder()}">
        <div id="fb" class="rec-result">${rv.tries ? 'Неверно, попробуйте ещё раз' : ''}</div>
        <div class="check-row">
          <button type="button" class="btn primary" id="check">Проверить</button>
          <button type="button" class="btn soft" id="giveup">Не помню</button>
        </div>
        <p class="hint">${ansHint()}</p>`}
    </div>
    ${done ? `<div class="actions"><button type="button" class="btn primary big" id="next">Дальше ${ico('arrowR')}</button>${retries >= 2 && rv.state !== 'right' ? '<button type="button" class="btn-link-sm" id="dropWord" style="display:block;margin:8px auto 0">Убрать слово из этой сессии</button>' : ''}</div>` : ''}`;
  const hb = document.getElementById('wordHintBtn');
  if (hb) hb.onclick = () => { rv.showHint = !rv.showHint; drawReviewCard(); };
  if (!done) {
    if (wmode === 'dictate' && !rv.dictPlayed) { rv.dictPlayed = true; speak(w.hz); }
    const inp = document.getElementById('ans');
    inp.focus();
    const check = () => {
      if (!inp.value.trim()) return;
      const altMatch = wmode === 'type' && ALL_WORDS.some((o) => o.ru === w.ru && o !== w && checkAnswer(inp.value, o));
      if (checkAnswer(inp.value, w) || altMatch) { if (!rv.tries && !retries) rv.right++; rv.state = 'right'; finishWord(w); }
      else {
        const hom = wmode === 'dictate' ? findHomophone(inp.value, w) : null;
        if (hom) {
          const fb = document.getElementById('fb');
          fb.className = 'rec-result muted';
          fb.innerHTML = `Звучит так же — это <span class="hz">${esc(hom.hz)}</span> («${esc(hom.ru)}»), а нужно слово «<b>${esc(w.ru)}</b>». Попробуйте ещё раз!`;
          inp.select();
          return;
        }
        rv.tries++; rv.lastInput = inp.value.trim();
        const fb = document.getElementById('fb');
        fb.className = 'rec-result bad';
        fb.innerHTML = wrongMsg(inp.value, w);
        inp.select();
      }
    };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); check(); } };
    document.getElementById('check').onclick = check;
    document.getElementById('giveup').onclick = () => { rv.tries++; rv.state = 'shown'; finishWord(w); };
  } else {
    speak(w.hz);
    const nx = document.getElementById('next');
    nx.onclick = () => nextReview(false);
    nx.focus();
    const dw = document.getElementById('dropWord');
    if (dw) dw.onclick = () => nextReview(true);
    const mic = document.getElementById('mic');
    if (mic) mic.onclick = () => micCheck(w.hz, document.getElementById('recres'), mic, (p) => {
      rv.said[w.id] = Math.max(rv.said[w.id] || 0, p);
      mic.classList.remove('primary'); mic.classList.add('soft');
      mic.innerHTML = `${ico('mic')} Сказать ещё раз`;
      nx.focus();
    });
  }
}
function finishWord(w) {
  if (rv.tries || rv.state !== 'right') {
    if (!rv.wrong.includes(w.id)) rv.wrong.push(w.id);
    S.mistakes = [w.id, ...(S.mistakes || []).filter((x) => x !== w.id)].slice(0, 200);
    if (S.cards[w.id]) S.cards[w.id].due = Math.min(S.cards[w.id].due, Date.now());
  } else if (S.mistakes && !rv.retried[w.id]) {
    S.mistakes = S.mistakes.filter((x) => x !== w.id);
  }
  save();
  drawReviewCard();
}
function nextReview(forceDrop = false) {
  const id = rv.queue.shift();
  const w = WORD_BY_ID[id];
  const retryUntil = S.settings.retryUntilRight !== false;
  const needRetry = !forceDrop && (rv.tries > 0 || rv.state !== 'right') && (retryUntil || !rv.retried[id]);
  if (needRetry) {
    rv.retried[id] = (rv.retried[id] || 0) + 1;
    if (rv.modes && w) rv.modes[id] = resolveWordMode(rv.pref || 'mix', w);
    rv.queue.splice(Math.min(rv.queue.length, 3), 0, id);
  } else {
    rv.done++;
    // Верно с первой попытки → слово отодвигается в карточках, как «Хорошо» (только если уже пора повторять)
    const firstTry = !forceDrop && rv.tries === 0 && rv.state === 'right' && !rv.retried[id];
    const endToday = new Date(); endToday.setHours(23, 59, 59, 999);
    if (firstTry && S.cards[id] && S.cards[id].due <= endToday.getTime()) grade(id, 2);
  }
  rv.state = 'ask'; rv.tries = 0; rv.lastInput = ''; rv.showHint = false; rv.dictPlayed = false;
  saveReviewDraft();
  drawReviewCard();
}
document.addEventListener('keydown', (e) => {
  if (location.hash === '#/review/go' && rv && rv.state !== 'ask' && e.key === 'Enter' && !e.target.matches('button,input')) { e.preventDefault(); nextReview(); }
});

/* ================= Общий повтор (слова + тоны + грамматика в одной ленте) ================= */
let mrv = null;
function saveMixDraft() {
  if (mrv && mrv.i < mrv.items.length) S.mixDraft = JSON.parse(JSON.stringify({ ...mrv, revealed: false, gState: null, tChosen: null }));
  else delete S.mixDraft;
  save();
}
function makeMixToneItem(len, customWords) {
  let pool = (customWords && customWords.length ? customWords.filter((w) => TONE_POOL.includes(w) && [...w.hz].length === len) : []);
  if (!pool.length && customWords && customWords.length) pool = customWords.filter((w) => TONE_POOL.includes(w));
  if (!pool.length) pool = TONE_POOL.filter((w) => [...w.hz].length === len);
  const conf = topToneConfusion();
  if (conf && Math.random() < 0.5) {
    const [a] = conf.pair.split('->').map(Number);
    const targeted = pool.filter((w) => tonesOf(w.py).includes(a));
    if (targeted.length) pool = targeted;
  }
  const w = pick(pool);
  const actualLen = [...w.hz].length;
  const right = tonesOf(w.py).join('-');
  const opts = new Set([right]);
  const allowed = actualLen === 1 ? [1, 2, 3, 4] : [1, 2, 3, 4, 5];
  while (opts.size < 4) {
    const t = tonesOf(w.py).map((x) => x);
    const k = Math.floor(Math.random() * actualLen);
    t[k] = pick(allowed.filter((a) => a !== t[k] && !(k === 0 && a === 5)));
    if (t.join('-') !== '3-3') opts.add(t.join('-'));
  }
  return { kind: 'tone', wId: w.id, len: actualLen, right, opts: shuffle([...opts]), gender: pick(['f', 'm']) };
}
function startUnifiedReview(arg = 18) {
  const opts = typeof arg === 'number' ? { size: arg } : (arg || {});
  const size = opts.size || 18;
  const title = opts.title || 'Общий повтор';
  const nWords = Math.round(size * 0.5);
  const nGram = Math.round(size * 0.28);
  const nTones = Math.max(2, size - nWords - nGram);

  // 1. Слова: либо из выбранного фильтра (урок/день/уровень), либо общий пул
  const wPool = [];
  const addW = (arr) => arr.forEach((w) => { if (w && !wPool.includes(w)) wPool.push(w); });
  if (opts.words && opts.words.length) {
    addW(shuffle([...opts.words]));
  } else {
    addW(shuffle(dueCards()));
    addW((S.mistakes || []).map((id) => WORD_BY_ID[id]).filter(Boolean));
    addW(shuffle(enabledWords().filter((w) => S.cards[w.id])));
    if (wPool.length < nWords) addW(shuffle(DECKS.hsk1.words));
  }
  const wordItems = wPool.slice(0, nWords).map((w) => ({ kind: 'word', id: w.id, wmode: pick(['listen', 'speak']) }));

  // 2. Грамматика: либо по выбранному фильтру, либо просроченные/начатые
  let gramItems = [];
  if (typeof buildGramDrill === 'function' && typeof gramTopics === 'function') {
    let gTopics = opts.topics && opts.topics.length ? opts.topics : [];
    if (!gTopics.length && !opts.words) {
      gTopics = typeof dueGram === 'function' ? dueGram() : [];
      if (!gTopics.length && typeof startedGram === 'function') gTopics = startedGram();
      if (!gTopics.length) gTopics = gramTopics().filter((g) => g.lvl === 1).slice(0, 4);
    }
    if (gTopics.length) {
      const tasks = buildGramDrill(gTopics, { diff: S.settings.gramDiff || 'normal', size: nGram });
      gramItems = tasks.map((task) => ({ kind: 'gram', task }));
    }
  }

  // 3. Тоны: из тех же слов, если задан фильтр
  const toneItems = [];
  for (let i = 0; i < nTones; i++) toneItems.push(makeMixToneItem(i % 2 === 0 ? 1 : 2, opts.words || null));

  // Чередуем в единой ленте
  const items = [];
  let wi = 0, gi = 0, ti = 0;
  while (wi < wordItems.length || gi < gramItems.length || ti < toneItems.length) {
    if (wi < wordItems.length) items.push(wordItems[wi++]);
    if (wi < wordItems.length) items.push(wordItems[wi++]);
    if (ti < toneItems.length) items.push(toneItems[ti++]);
    if (gi < gramItems.length) items.push(gramItems[gi++]);
  }
  mrv = { title, items, i: 0, stats: { w: 0, wOk: 0, g: 0, gOk: 0, t: 0, tOk: 0 }, revealed: false, gState: null, tChosen: null };
  saveMixDraft();
  if (location.hash === '#/review/all') renderUnifiedReview();
  else location.hash = '#/review/all';
}
function renderAllReviewHub(tabBar) {
  const sets = reviewSets();
  const dates = reviewDates(sets);
  const topDates = dates.slice(0, 5);
  const restDates = dates.length - topDates.length;
  const allTopics = typeof gramTopics === 'function' ? gramTopics() : [];
  const startForDate = (setKey) => {
    const s = sets[setKey];
    if (!s || !s.words.length) return;
    const dayKey = setKey.split(':')[1];
    // Темы грамматики из уроков, пройденных в этот день, или чьи слова совпадают
    const dayLessons = course().filter((L) => lessonState(L) && lessonState(L).date === dayKey).map((L) => L.key);
    let topics = allTopics.filter((g) => dayLessons.includes(g.lessonKey));
    if (!topics.length) topics = typeof startedGram === 'function' ? startedGram() : [];
    startUnifiedReview({ title: `${s.name} (всё)`, words: s.words, topics, size: 18 });
  };
  const startForLesson = (L) => {
    const words = L.ids.map((id) => WORD_BY_ID[id]).filter(Boolean);
    const topics = allTopics.filter((g) => g.lessonKey === L.key);
    startUnifiedReview({ title: `${lessonName(L)} · ${L.zh}`, words, topics, size: 18 });
  };
  const startForLevel = (k, onlyStarted) => {
    const lv = DECKS[k].level;
    const words = onlyStarted ? sets['started:' + k].words : sets['all:' + k].words;
    const doneKeys = new Set(Object.keys(S.course || {}));
    const topics = allTopics.filter((g) => g.lvl === lv && (!onlyStarted || doneKeys.has(g.lessonKey) || (S.gram && S.gram[g.id])));
    startUnifiedReview({ title: `${DECKS[k].name}: ${onlyStarted ? 'начатые' : 'всё'}`, words, topics, size: 18 });
  };

  app.innerHTML = `<div class="row between" style="margin-bottom:8px"><h1 style="margin:0">Повтор</h1>${tabBar}</div>
    <p class="lead">Повторяйте <b>слова, тоны и грамматику вместе</b> — за любой конкретный урок, день или уровень HSK.</p>
    <div class="card plan-card" style="margin-bottom:14px">
      <div class="row between" style="gap:10px;flex-wrap:wrap">
        <div>
          <div class="eyebrow">Рекомендуется каждый день</div>
          <b>${S.mixDraft ? `Незаконченный: ${esc(S.mixDraft.title || 'Общий повтор')}` : 'Общий микс дня: слова + тоны + грамматика'}</b>
          <div class="muted small">${S.mixDraft ? `Осталось заданий: ${S.mixDraft.items.length - S.mixDraft.i}` : '18 заданий из просроченных слов, тонов и грамматики'}</div>
        </div>
        <div class="row" style="gap:8px">
          ${S.mixDraft ? `<button type="button" class="btn primary" id="mixResume">${ico('repeat')} Продолжить</button><button type="button" class="btn soft" id="mixNew">Заново</button>`
            : `<button type="button" class="btn primary" id="mixNew">${ico('spark')} Начать микс дня</button>`}
        </div>
      </div>
    </div>
    <h2>По урокам</h2>
    <div class="card">${lessonReviewBox(sets)}</div>
    <div class="sec-head"><h2>По дням</h2>${dates.length ? `<span class="sec-meta">${dates.length} ${dates.length === 1 ? 'день' : dates.length < 5 ? 'дня' : 'дней'}</span>` : ''}</div>
    ${topDates.length ? `<div class="card flush">${dateRowsHtml(topDates)}</div>
      ${restDates > 0 ? `<button type="button" class="btn soft" id="allDatesBtn" style="width:100%;margin-top:-4px">${ico('calendar')} Все даты (ещё ${restDates})</button>` : ''}`
      : '<p class="muted small">Здесь появятся дни занятий, как только вы пройдёте первые уроки или карточки.</p>'}
    <h2>По уровням HSK</h2>
    <div class="chips">${HSK_DECKS.flatMap((k) => [
      `<button type="button" class="chip" data-all-lvl="${k}:1" ${sets['started:' + k].words.length ? '' : 'disabled'}>${DECKS[k].name}: начатые <b>${sets['started:' + k].words.length}</b></button>`,
      `<button type="button" class="chip" data-all-lvl="${k}:0">${DECKS[k].name}: всё <b>${sets['all:' + k].words.length}</b></button>`,
    ]).join('')}</div>`;

  app.querySelectorAll('#rvTab [data-rt]').forEach((b) => { b.onclick = () => { reviewTab = b.dataset.rt; renderReview(); }; });
  const mn = document.getElementById('mixNew');
  if (mn) mn.onclick = () => startUnifiedReview(18);
  const mr = document.getElementById('mixResume');
  if (mr) mr.onclick = () => { mrv = S.mixDraft; location.hash = '#/review/all'; };
  const lgo = document.getElementById('lgo');
  if (lgo) {
    lgo.textContent = 'Повторить всё';
    lgo.onclick = () => {
      const k = document.getElementById('lsel').value;
      S.lastLessonReview = k; save();
      if (sets[k] && sets[k].L) startForLesson(sets[k].L);
    };
  }
  app.querySelectorAll('[data-set]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.set;
      if (k.startsWith('lesson:') && sets[k] && sets[k].L) startForLesson(sets[k].L);
      else if (k.startsWith('new:') || k.startsWith('seen:')) startForDate(k);
    };
  });
  app.querySelectorAll('[data-all-lvl]').forEach((b) => {
    b.onclick = () => {
      const [k, st] = b.dataset.allLvl.split(':');
      startForLevel(k, st === '1');
    };
  });
  const adBtn = document.getElementById('allDatesBtn');
  if (adBtn) adBtn.onclick = () => openDatesModal(dates, sets, startForDate);
}
function renderUnifiedReview() {
  if (!mrv && S.mixDraft) mrv = S.mixDraft;
  if (!mrv) { startUnifiedReview(18); return; }
  if (mrv.i >= mrv.items.length) {
    if (S.mixDraft) { delete S.mixDraft; }
    today().mixDone = true;
    save();
    const st = mrv.stats;
    app.innerHTML = `<div class="card empty">
      <div class="empty-badge">${ico('trophy')}</div>
      <h2>Общий повтор готов!</h2>
      <div class="row center" style="gap:8px;margin:6px 0 12px;flex-wrap:wrap">
        <span class="pill tnum">Слова: ${st.wOk}/${st.w}</span>
        ${st.g ? `<span class="pill tnum">Грамматика: ${st.gOk}/${st.g}</span>` : ''}
        <span class="pill tnum">Тоны: ${st.tOk}/${st.t}</span>
      </div>
      <p class="muted small">Все результаты записаны в интервалы повторения и статистику.</p>
      <div class="row center" style="margin-top:10px;gap:8px">
        <button type="button" class="btn primary" id="mixAgain">${ico('repeat')} Ещё микс</button>
        <a class="btn soft" href="#/">На главную</a>
      </div>
    </div>`;
    document.getElementById('mixAgain').onclick = () => startUnifiedReview(18);
    mrv = null;
    return;
  }

  const item = mrv.items[mrv.i];
  const pct = Math.round((mrv.i / Math.max(1, mrv.items.length)) * 100);
  const kindMeta = {
    word: { label: 'Слово', cls: 't-teal' },
    tone: { label: 'Тоны', cls: 't-amber' },
    gram: { label: 'Грамматика', cls: 't-indigo' },
  }[item.kind];
  const topBar = `<div class="progress"><div style="width:${pct}%"></div></div>
    <div class="row between" style="margin-bottom:10px">
      <span class="task-pill ${kindMeta.cls}">${kindMeta.label}</span>
      <span class="muted small tnum">${mrv.i + 1} из ${mrv.items.length}</span>
    </div>`;

  if (item.kind === 'word') {
    const w = WORD_BY_ID[item.id];
    const rvOn = !!mrv.revealed;
    const isListen = item.wmode === 'listen';
    const pyLine = `<div class="py ${rvOn ? 'reveal-in' : ''}">${colorPinyin(w.py)}</div>`;
    const front = isListen
      ? (rvOn ? `${hanziDisplay(w.hz)}${pyLine}<div class="ru reveal-in">${esc(w.ru)}</div>`
        : `<div class="row center">${playBtn(w.hz, 'big')}${slowBtn(w.hz, '')}</div><div class="hint">Послушайте и вспомните значение</div>`)
      : `<div class="prompt">${esc(w.ru)}</div>${rvOn ? `<div class="reveal-in">${hanziDisplay(w.hz)}${pyLine}</div>` : '<div class="hint">Скажите вслух по-китайски, затем проверьте</div>'}`;
    app.innerHTML = `${topBar}
      <div class="card flash">
        ${front}
        ${rvOn ? `<div class="row center" style="margin-top:6px">${playBtn(w.hz)}${slowBtn(w.hz)}</div>` : ''}
      </div>
      <div class="actions">
        ${rvOn ? `<div class="grades">
          <button type="button" class="again" data-mg="0">Снова<small>${nextIvLabel(w.id, 0)}</small></button>
          <button type="button" class="hard" data-mg="1">Трудно<small>${nextIvLabel(w.id, 1)}</small></button>
          <button type="button" class="good" data-mg="2">Хорошо<small>${nextIvLabel(w.id, 2)}</small></button>
          <button type="button" class="easy" data-mg="3">Легко<small>${nextIvLabel(w.id, 3)}</small></button>
        </div>` : `<button type="button" class="btn primary big" id="mixRev">Показать ответ</button>`}
      </div>`;
    if (!rvOn && isListen && S.settings.autoplay) speak(w.hz);
    if (rvOn && !isListen && S.settings.autoplay) speak(w.hz);
    const rb = document.getElementById('mixRev');
    if (rb) rb.onclick = () => { mrv.revealed = true; renderUnifiedReview(); };
    app.querySelectorAll('[data-mg]').forEach((b) => {
      b.onclick = () => {
        const g = +b.dataset.mg;
        grade(w.id, g);
        mrv.stats.w++;
        if (g >= 2) mrv.stats.wOk++;
        mrv.revealed = false; mrv.i++;
        saveMixDraft();
        renderUnifiedReview();
      };
    });
    return;
  }

  if (item.kind === 'tone') {
    const w = WORD_BY_ID[item.wId];
    const ch = mrv.tChosen;
    const lbl = (s) => s.split('-').map((n) => `<span class="t${n}">${n === '5' ? '0' : n}</span>`).join(' ');
    app.innerHTML = `${topBar}
      <div class="card flash" style="min-height:auto;padding-top:26px">
        <div class="muted small">Послушайте (${item.gender === 'm' ? 'мужской' : 'женский'} голос) и выберите тоны</div>
        <div class="row center" style="margin:6px 0 8px">${playBtn(w.hz, 'big', item.gender)}${slowBtn(w.hz)}</div>
        <div class="tones-opts">
          ${item.opts.map((o) => {
            let c = '';
            if (ch) { if (o === item.right) c = 'right'; else if (o === ch) c = 'wrong'; }
            return `<button type="button" data-mt="${o}" class="${c}" ${ch ? 'disabled' : ''}><span>${lbl(o)}</span><span>${o.split('-').map((n) => toneSvg(+n, 30)).join('')}</span></button>`;
          }).join('')}
        </div>
        ${ch ? `<div class="reveal-in" style="margin-top:10px;width:100%">
          ${hanziDisplay(w.hz, { sm: true })}
          <div class="py" style="font-size:20px;margin-top:4px">${colorPinyin(w.py)}</div>
          <div style="margin-top:2px;font-weight:560">${esc(w.ru)}</div>
        </div>` : ''}
      </div>
      ${ch ? `<div class="actions"><button type="button" class="btn primary big" id="mixNext">Дальше ${ico('arrowR')}</button></div>` : ''}`;
    if (!ch) speak(w.hz, undefined, null, item.gender);
    app.querySelectorAll('[data-mt]').forEach((b) => {
      b.onclick = () => {
        mrv.tChosen = b.dataset.mt;
        S.tones.total++;
        today().tones = (today().tones || 0) + 1;
        mrv.stats.t++;
        if (mrv.tChosen === item.right) { S.tones.right++; mrv.stats.tOk++; }
        else {
          S.tones.matrix = S.tones.matrix || {};
          item.right.split('-').forEach((rt, idx) => {
            const ct = mrv.tChosen.split('-')[idx];
            if (ct && ct !== rt) S.tones.matrix[`${rt}->${ct}`] = (S.tones.matrix[`${rt}->${ct}`] || 0) + 1;
          });
        }
        save();
        renderUnifiedReview();
        speak(w.hz, undefined, null, item.gender);
      };
    });
    const nx = document.getElementById('mixNext');
    if (nx) nx.onclick = () => { mrv.tChosen = null; mrv.i++; saveMixDraft(); renderUnifiedReview(); };
    return;
  }

  // Грамматика
  const t = item.task;
  const answered = mrv.gState !== null;
  const { cardHtml, actionsHtml } = renderGramTaskCard(t, mrv.gState);
  app.innerHTML = `${topBar}<div class="card">${cardHtml}</div><div class="row actions">${actionsHtml}</div>`;
  bindGramTaskEvents(t, answered, {
    onRedraw: renderUnifiedReview,
    onFinish: (ok) => {
      const cleanOk = ok && !(t.tries > 0);
      mrv.gState = ok;
      mrv.stats.g++;
      if (cleanOk) mrv.stats.gOk++;
      if (t.gId && typeof recordGramResult === 'function') recordGramResult(t.gId, cleanOk);
      today().rev = (today().rev || 0) + 1;
      save();
      renderUnifiedReview();
      speak(t.ex[0]);
    },
  });
  const nx = document.getElementById('next');
  if (nx) {
    nx.focus();
    nx.onclick = () => { mrv.gState = null; mrv.i++; saveMixDraft(); renderUnifiedReview(); };
  }
}

/* ---------- Истории (Graded Readers HSK 1–4) ---------- */
let storyFilter = 'all';
let storyView = { showPy: false, showRu: false, peek: {}, ans: {}, word: null };
let _wordByHz = null;
function wordByHzMap() {
  if (_wordByHz) return _wordByHz;
  _wordByHz = {};
  ALL_WORDS.forEach((w) => {
    if (w.deck !== 'phr' && !_wordByHz[w.hz]) _wordByHz[w.hz] = w;
  });
  return _wordByHz;
}
// Разбивка китайского предложения на кликабельные слова (жадный поиск по словарю 1–4 иероглифа).
function segmentChinese(text) {
  const dict = wordByHzMap();
  const chars = [...text];
  let out = '';
  let i = 0;
  while (i < chars.length) {
    if (!/[\u4e00-\u9fff]/.test(chars[i])) {
      out += esc(chars[i++]);
      continue;
    }
    let matched = null;
    for (let len = Math.min(4, chars.length - i); len >= 1; len--) {
      const sub = chars.slice(i, i + len).join('');
      if (dict[sub]) { matched = sub; break; }
    }
    if (matched) {
      out += `<span class="sw known" data-sw="${esc(matched)}">${esc(matched)}</span>`;
      i += [...matched].length;
    } else {
      out += `<span class="sw" data-sw="${esc(chars[i])}">${esc(chars[i])}</span>`;
      i++;
    }
  }
  return out;
}
function renderWordPop(hz) {
  const existing = document.getElementById('wordPop');
  if (existing) existing.remove();
  if (!hz) return;
  const w = wordByHzMap()[hz];
  const inCards = w && S.cards[w.id];
  const pop = document.createElement('div');
  pop.id = 'wordPop';
  pop.className = 'word-pop reveal-in';
  pop.innerHTML = `<div class="wp-main">
    <div class="wp-hz hz">${esc(hz)}</div>
    <div class="wp-meta">
      ${w ? `<div class="py-line">${colorPinyin(w.py)}</div><div class="ru-line">${esc(w.ru)}</div><div class="lvl">${DECKS[w.deck].name}${inCards ? ' · уже в карточках' : ''}</div>`
        : '<div class="muted small">Иероглиф вне основного списка HSK 1–4</div>'}
    </div>
    <div class="wp-acts">
      ${playBtn(hz, 'sm')}
      ${w ? `<button type="button" class="btn sm ${inCards ? 'soft' : 'primary'}" id="wpAdd" ${inCards ? 'disabled' : ''}>${inCards ? `${ico('check')} В карточках` : `${ico('plus')} В карточки`}</button>` : ''}
      <button type="button" class="icon-btn" id="wpClose" aria-label="Закрыть">${ico('x')}</button>
    </div>
  </div>`;
  document.body.appendChild(pop);
  pop.querySelector('#wpClose').onclick = () => { storyView.word = null; pop.remove(); document.querySelectorAll('.sw.sel').forEach((el) => el.classList.remove('sel')); };
  const addBtn = pop.querySelector('#wpAdd');
  if (addBtn && w && !inCards) {
    addBtn.onclick = () => {
      grade(w.id, 2);
      toast(`«${w.hz}» добавлено в карточки`);
      renderWordPop(hz);
    };
  }
}
function renderStories(id) {
  const oldPop = document.getElementById('wordPop');
  if (oldPop) oldPop.remove();
  if (typeof STORIES === 'undefined') return;
  const s = STORIES.find((x) => x.id === id);
  if (!s) {
    const readMap = S.storiesRead || {};
    const readCount = STORIES.filter((x) => readMap[x.id]).length;
    const list = storyFilter === 'all' ? STORIES : STORIES.filter((x) => String(x.lvl) === storyFilter);
    app.innerHTML = `<div class="row between" style="margin-bottom:4px">
        <h1 style="margin:0">Истории</h1>
        <span class="pill ok tnum">Прочитано ${readCount}/${STORIES.length}</span>
      </div>
      <p class="lead">Короткие живые рассказы и переписки WeChat под словарь HSK 1–4. Нажмите на любое слово, чтобы увидеть перевод, послушать и добавить в карточки.</p>
      <div class="filter-bar" id="sfilt">
        <button type="button" class="fpill ${storyFilter === 'all' ? 'on' : ''}" data-sf="all">Все · ${STORIES.length}</button>
        ${[1, 2, 3, 4].map((lv) => {
          const cnt = STORIES.filter((x) => x.lvl === lv).length;
          return `<button type="button" class="fpill ${storyFilter === String(lv) ? 'on' : ''}" data-sf="${lv}">HSK ${lv} · ${cnt}</button>`;
        }).join('')}
      </div>
      <div class="story-grid">${list.map((x) => {
        const done = !!readMap[x.id];
        return `<a class="story-card ${done ? 'done' : ''}" href="#/stories/${x.id}">
          <div class="row between" style="gap:6px;margin-bottom:8px">
            <span class="row" style="gap:6px">
              <span class="pill ${x.kind === 'chat' ? 'accent' : ''}">${x.kind === 'chat' ? 'WeChat-чат' : 'Рассказ'}</span>
              <span class="pill">HSK ${x.lvl}</span>
            </span>
            ${done ? `<span class="pill ok">${ico('check')} Прочитано</span>` : `<span class="small muted">${esc(x.tag)}</span>`}
          </div>
          <div class="hz story-t">${esc(x.zh)}</div>
          <div class="small muted" style="margin-top:2px">${esc(x.ru)}</div>
          <div class="small muted tnum" style="margin-top:8px">${x.lines.length} реплик · ${x.qs.length} вопроса</div>
        </a>`;
      }).join('')}</div>`;
    app.querySelectorAll('#sfilt [data-sf]').forEach((b) => { b.onclick = () => { storyFilter = b.dataset.sf; renderStories(); }; });
    return;
  }

  if (storyView.curId !== s.id) {
    storyView = { curId: s.id, showPy: storyView.showPy, showRu: storyView.showRu, peek: {}, ans: {}, word: null };
  }
  const idx = STORIES.indexOf(s);
  const prev = STORIES[idx - 1], nx = STORIES[idx + 1];
  const isChat = s.kind === 'chat';
  const playIdle = `${ico('play', 'fill')} Слушать целиком`;
  const allAnswered = s.qs.every((_, qi) => storyView.ans[qi] !== undefined);
  const rightQs = s.qs.filter((q, qi) => storyView.ans[qi] === q.ok).length;
  if (allAnswered && !(S.storiesRead && S.storiesRead[s.id])) {
    S.storiesRead = S.storiesRead || {};
    S.storiesRead[s.id] = todayKey();
    today().rev++;
    save();
  }
  const isRead = !!(S.storiesRead && S.storiesRead[s.id]);

  app.innerHTML = `<div class="row between" style="margin-bottom:6px">
      <a href="#/stories" class="back-link" style="margin:0">${ico('arrowL')} Все истории</a>
      <span class="row" style="gap:10px">
        ${prev ? `<a href="#/stories/${prev.id}" class="small muted" style="text-decoration:none;font-weight:600">‹ Пред.</a>` : ''}
        ${nx ? `<a href="#/stories/${nx.id}" class="small muted" style="text-decoration:none;font-weight:600">След. ›</a>` : ''}
      </span>
    </div>
    <div class="card">
      <div class="row between" style="gap:8px;margin-bottom:6px">
        <span class="eyebrow">HSK ${s.lvl} · ${esc(s.tag)} · ${isChat ? 'WeChat-чат' : 'Мини-рассказ'}</span>
        ${isRead ? `<span class="pill ok">${ico('check')} Прочитано</span>` : ''}
      </div>
      <div class="row" style="gap:10px;margin:4px 0 2px">
        <h1 style="margin:0"><span class="hz">${esc(s.zh)}</span></h1>
        ${playBtn(s.zh, 'sm')}
      </div>
      <div class="muted small" style="margin-bottom:14px">${esc(s.ru)}</div>
      <div class="row" style="gap:12px;margin-bottom:16px">
        <button type="button" class="btn sm primary" id="storyPlayAll">${playIdle}</button>
        <label class="check compact"><input type="checkbox" id="stPy" ${storyView.showPy ? 'checked' : ''}> пиньинь</label>
        <label class="check compact"><input type="checkbox" id="stRu" ${storyView.showRu ? 'checked' : ''}> перевод</label>
      </div>
      <div class="${isChat ? 'story-chat' : 'story-body'}" id="storyLines">
        ${s.lines.map((l, li) => {
          const g = l[3] === 'B' ? 'm' : 'f';
          const showL = storyView.showRu || storyView.peek[li];
          if (isChat) {
            return `<div class="chat-msg ${l[3] === 'B' ? 'me' : 'other'}">
              <div class="chat-bubble">
                <div class="hz story-zh">${segmentChinese(l[0])}</div>
                ${storyView.showPy ? `<div class="py small" style="margin-top:3px">${colorPinyin(l[1])}</div>` : ''}
                ${showL ? `<div class="small muted" style="margin-top:4px">${esc(l[2])}</div>` : ''}
                <div class="chat-meta">
                  ${playBtn(l[0], 'sm', g)}
                  ${!storyView.showRu ? `<button type="button" class="btn-link-sm" data-peek="${li}">${storyView.peek[li] ? 'скрыть' : 'перевод'}</button>` : ''}
                </div>
              </div>
            </div>`;
          }
          return `<div class="story-line">
            <div class="story-line-main">
              <div class="hz story-zh">${segmentChinese(l[0])}</div>
              ${storyView.showPy ? `<div class="py small" style="margin-top:3px">${colorPinyin(l[1])}</div>` : ''}
              ${showL ? `<div class="small muted" style="margin-top:4px">${esc(l[2])}</div>` : ''}
            </div>
            <div class="story-line-acts">
              ${playBtn(l[0], 'sm', g)}
              ${!storyView.showRu ? `<button type="button" class="btn-link-sm" data-peek="${li}" title="Показать перевод">${storyView.peek[li] ? '−' : 'RU'}</button>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
      <p class="muted small" style="margin:14px 0 0">Нажмите на любое китайское слово в тексте, чтобы увидеть перевод, озвучить и добавить в карточки.</p>
    </div>

    <div class="card">
      <div class="row between" style="margin-bottom:10px">
        <h3 style="margin:0">Проверка понимания</h3>
        ${allAnswered ? `<span class="pill ${rightQs === s.qs.length ? 'ok' : 'accent'} tnum">${rightQs}/${s.qs.length}</span>` : ''}
      </div>
      ${s.qs.map((q, qi) => {
        const chosen = storyView.ans[qi];
        const doneQ = chosen !== undefined;
        return `<div class="story-q">
          <div style="font-weight:620;margin-bottom:8px">${qi + 1}. ${esc(q.q)}</div>
          <div class="pick-opts">${q.opts.map((o, oi) => `<button type="button" style="font-size:14.5px;padding:10px 14px" class="${doneQ ? (oi === q.ok ? 'right' : oi === chosen ? 'wrong' : '') : ''}" data-sq="${qi}:${oi}" ${doneQ ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
        </div>`;
      }).join('')}
      ${allAnswered && nx ? `<a class="btn primary big" href="#/stories/${nx.id}" style="margin-top:14px">Следующая история: ${esc(nx.zh)} ${ico('arrowR')}</a>` : ''}
    </div>`;

  document.getElementById('stPy').onchange = (e) => { storyView.showPy = e.target.checked; renderStories(s.id); };
  document.getElementById('stRu').onchange = (e) => { storyView.showRu = e.target.checked; renderStories(s.id); };
  const pa = document.getElementById('storyPlayAll');
  pa.onclick = () => speakSequence(
    s.lines.map((l) => ({ text: l[0], gender: l[3] === 'B' ? 'm' : 'f' })),
    isChat ? '#storyLines .chat-msg' : '#storyLines .story-line',
    pa, playIdle
  );
  app.querySelectorAll('[data-peek]').forEach((b) => {
    b.onclick = () => { const k = +b.dataset.peek; storyView.peek[k] = !storyView.peek[k]; renderStories(s.id); };
  });
  app.querySelectorAll('[data-sq]').forEach((b) => {
    b.onclick = () => { const [qi, oi] = b.dataset.sq.split(':').map(Number); storyView.ans[qi] = oi; renderStories(s.id); };
  });
  app.querySelectorAll('[data-sw]').forEach((el) => {
    el.onclick = () => {
      app.querySelectorAll('.sw.sel').forEach((x) => x.classList.remove('sel'));
      el.classList.add('sel');
      storyView.word = el.dataset.sw;
      renderWordPop(el.dataset.sw);
      speak(el.dataset.sw);
    };
  });
}

/* ---------- Фразы ---------- */
let phraseView = { hidePy: false, hideRu: false };
function renderPhrases(id) {
  const sit = SITUATIONS.find((s) => s.id === id);
  if (!sit) {
    app.innerHTML = `<h1>Фразы для жизни</h1>
      <p class="lead">Выберите ситуацию. Фразы с пометкой «услышите» говорят вам — их важно понимать на слух.</p>
      <div class="sit-grid">${SITUATIONS.map((s) => `<a class="sit" href="#/phrases/${s.id}">
        ${sitBadge(s.id)}
        <b>${esc(s.title)}</b>
        <small class="tnum">${s.phrases.length} фраз</small>
      </a>`).join('')}</div>`;
    return;
  }
  const cls = (phraseView.hidePy ? 'hide-py ' : '') + (phraseView.hideRu ? 'hide-ru' : '');
  const playIdle = `${ico('play', 'fill')} Прослушать все`;
  app.innerHTML = `
    <a class="back-link" href="#/phrases">${ico('arrowL')} Все ситуации</a>
    <div class="row" style="gap:14px;margin-bottom:16px">
      ${sitBadge(sit.id, 'lg')}
      <div>
        <h1 style="margin:0">${esc(sit.title)}</h1>
        <div class="muted small tnum">${sit.phrases.length} фраз</div>
      </div>
    </div>
    <div class="row" style="gap:12px;margin-bottom:14px">
      <button type="button" class="btn sm primary" id="playall">${playIdle}</button>
      <label class="check compact"><input type="checkbox" id="hpy" ${phraseView.hidePy ? 'checked' : ''}> скрыть пиньинь</label>
      <label class="check compact"><input type="checkbox" id="hru" ${phraseView.hideRu ? 'checked' : ''}> скрыть перевод</label>
    </div>
    <div class="card flush ${cls}" id="plist">
      ${sit.phrases.map((p, i) => `
        <div class="phrase">
          <div class="body">
            <div class="hz">${esc(p[0])}${p[3] ? '<span class="hear-tag">услышите</span>' : ''}</div>
            <div><span class="py py-toggle reveal-on-tap">${colorPinyin(p[1])}</span></div>
            <div><span class="ru ru-toggle reveal-on-tap">${esc(p[2])}</span></div>
            <div class="rec-result" id="rr${i}"></div>
          </div>
          <div class="tools">
            ${playBtn(p[0])}
            ${slowRoundBtn(p[0])}
            ${SR && !p[3] ? `<button type="button" class="play" data-mic="${i}" aria-label="Проверить произношение" title="Проверить произношение">${ico('mic')}</button>` : ''}
          </div>
        </div>`).join('')}
    </div>
    <p class="muted small">Нажмите на размытую строку, чтобы подсмотреть пиньинь или перевод. Иконка часов включает замедленную озвучку (0.5×).</p>
  `;
  document.getElementById('hpy').onchange = (e) => { phraseView.hidePy = e.target.checked; renderPhrases(id); };
  document.getElementById('hru').onchange = (e) => { phraseView.hideRu = e.target.checked; renderPhrases(id); };
  app.querySelectorAll('.reveal-on-tap').forEach((el) => { el.onclick = () => { el.classList.toggle('revealed'); }; });
  app.querySelectorAll('[data-mic]').forEach((b) => { b.onclick = () => micCheck(sit.phrases[+b.dataset.mic][0], document.getElementById('rr' + b.dataset.mic), b); });
  const pa = document.getElementById('playall');
  pa.onclick = () => speakSequence(sit.phrases.map((p) => p[0]), '#plist .phrase', pa, playIdle);
}

/* ---------- Тоны (с 5-уровневой шкалой высоты Чао) ---------- */
const TONE_CURVE = {
  1: '<path d="M7 9.5 H33" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="7" cy="9.5" r="2.2" fill="currentColor"/>',
  2: '<path d="M7 24 Q20 21 33 9" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="7" cy="24" r="2.2" fill="currentColor"/>',
  3: '<path d="M7 22 Q15 34 21 30.5 T33 14.5" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="7" cy="22" r="2.2" fill="currentColor"/>',
  4: '<path d="M7 9 Q20 15 33 31.5" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="7" cy="9" r="2.2" fill="currentColor"/>',
  5: '<circle cx="20" cy="21" r="4" fill="currentColor" opacity="0.88"/>',
};
function toneSvg(n, size = 40) {
  const staff = '<line class="staff" x1="4" y1="9.5" x2="36" y2="9.5"/><line class="staff" x1="4" y1="17" x2="36" y2="17"/><line class="staff" x1="4" y1="24.5" x2="36" y2="24.5"/><line class="staff" x1="4" y1="32" x2="36" y2="32"/>';
  return `<svg class="tone-svg t${n}" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${staff}${TONE_CURVE[n] || ''}</svg>`;
}
// Без слов с тональными сандхи (3+3, 不, 一): на слух они звучат не так, как пишутся, и дают «неверно» за верный ответ
const TONE_POOL = ALL_WORDS.filter((w) => w.deck !== 'phr' && [...w.hz].length <= 2 && [...w.hz].length === tonesOf(w.py).length && !/儿$/.test(w.hz) && !/[不一]/.test(w.hz) && tonesOf(w.py).join('-') !== '3-3');
const MIN_PAIRS = [
  { grp: 'sh / x', a: ['十', 'shí', 'десять'], b: ['西', 'xī', 'запад'], tip: 'sh — язык загнут назад (твёрже); x — мягкий, как «сь», кончик языка у нижних зубов.' },
  { grp: 'ch / q', a: ['吃', 'chī', 'есть'], b: ['七', 'qī', 'семь'], tip: 'ch — с сильным выдохом и загнутым языком; q — мягкое «чь» с выдохом.' },
  { grp: 'zh / j', a: ['找', 'zhǎo', 'искать'], b: ['叫', 'jiào', 'звать'], tip: 'zh — твёрдое «чж» без выдоха; j — мягкое «тьз/дьз» с улыбкой.' },
  { grp: 'z / c', a: ['做', 'zuò', 'делать'], b: ['错', 'cuò', 'ошибка'], tip: 'z — мягкое «цз» без выдоха; c — резкое «ц» с сильным выдохом.' },
  { grp: 'b / p', a: ['八', 'bā', 'восемь'], b: ['怕', 'pà', 'бояться'], tip: 'b — глухое «п» без выдоха; p — «п» с сильным потоком воздуха (лист бумаги шевелится).' },
  { grp: 'd / t', a: ['大', 'dà', 'большой'], b: ['他', 'tā', 'он'], tip: 'd — глухое «т» без выдоха; t — «т» с сильным выдохом.' },
  { grp: '-n / -ng', a: ['饭', 'fàn', 'еда'], b: ['放', 'fàng', 'класть'], tip: '-n — кончик языка у верхних зубов; -ng — заднеязычный носовой, как в англ. song.' },
  { grp: '-n / -ng', a: ['新', 'xīn', 'новый'], b: ['星', 'xīng', 'звезда'], tip: 'В -ng рот чуть шире, звук уходит глубоко в нос.' },
  { grp: 'u / ü', a: ['路', 'lù', 'дорога'], b: ['绿', 'lǜ', 'зелёный'], tip: 'ü — губы трубочкой как на «у», но язык произносит «и».' },
];
const SOUND_LESSONS = [
  { t: '1. Четыре тона + нейтральный', x: 'В китайском тон меняет смысл слова. Тренируйте их как мелодию: 1-й высокий ровный, 2-й вопросительный вверх, 3-й низкий провал, 4-й резкий приказ вниз.', ex: [['妈', 'mā', 'мама (1)'], ['麻', 'má', 'конопля (2)'], ['马', 'mǎ', 'лошадь (3)'], ['骂', 'mà', 'ругать (4)']] },
  { t: '2. Придыхание: b/p, d/t, g/k', x: 'В китайском нет звонких «б/д/г». Пары различаются выдохом: b/d/g — без выдоха, p/t/k — с резким выдохом.', ex: [['八', 'bā', 'восемь'], ['怕', 'pà', 'бояться'], ['大', 'dà', 'большой'], ['他', 'tā', 'он']] },
  { t: '3. Твёрдые zh/ch/sh и мягкие j/q/x', x: 'Для zh/ch/sh загните кончик языка назад к нёбу. Для j/q/x прижмите кончик языка к нижним зубам и слегка улыбнитесь.', ex: [['吃', 'chī', 'есть'], ['七', 'qī', 'семь'], ['十', 'shí', 'десять'], ['西', 'xī', 'запад']] },
  { t: '4. Носовые -n/-ng и звук ü', x: '-n звучит спереди (язык у зубов), -ng — глубоко в нос. Для ü сложите губы как на «у» и скажите «и».', ex: [['饭', 'fàn', 'еда'], ['放', 'fàng', 'класть'], ['路', 'lù', 'дорога'], ['绿', 'lǜ', 'зелёный']] },
  { t: '5. Сандхи: как тоны меняются в речи', x: 'Два 3-х тона подряд читаются как 2+3 (你好 ní hǎo). 不 перед 4-м тоном становится 2-м (不是 bú shì). 一 перед 4-м — 2-м (一个 yí gè).', ex: [['你好', 'nǐ hǎo', 'привет (2+3)'], ['不是', 'bú shì', 'не являться'], ['一个', 'yí gè', 'один (счётн.)']] },
];
let toneTab = 'tones'; // tones | pairs | guide
let toneQ = null;
let pairQ = null;
function topToneConfusion() {
  const m = (S.tones && S.tones.matrix) || {};
  let best = null, bestN = 0;
  Object.entries(m).forEach(([k, v]) => { if (v > bestN) { bestN = v; best = k; } });
  return best && bestN >= 2 ? { pair: best, count: bestN } : null;
}
function newToneQ(len) {
  let pool = TONE_POOL.filter((w) => [...w.hz].length === len);
  const conf = topToneConfusion();
  // Адаптация: в половине случаев подбираем слово с самым частым путаемым тоном
  let targetTone = null, trapTone = null;
  if (conf && Math.random() < 0.5) {
    const [a, b] = conf.pair.split('->').map(Number);
    const targeted = pool.filter((w) => tonesOf(w.py).includes(a));
    if (targeted.length) { pool = targeted; targetTone = a; trapTone = b; }
  }
  const w = pick(pool);
  const right = tonesOf(w.py).join('-');
  const opts = new Set([right]);
  const allowed = len === 1 ? [1, 2, 3, 4] : [1, 2, 3, 4, 5];
  if (targetTone && trapTone && !(len === 1 && trapTone === 5)) {
    const t = tonesOf(w.py).map((x) => x);
    const idx = t.indexOf(targetTone);
    if (idx >= 0 && !(idx === 0 && trapTone === 5)) {
      t[idx] = trapTone;
      if (t.join('-') !== '3-3') opts.add(t.join('-'));
    }
  }
  while (opts.size < 4) {
    const t = tonesOf(w.py).map((x) => x);
    const k = Math.floor(Math.random() * len);
    t[k] = pick(allowed.filter((a) => a !== t[k] && !(k === 0 && a === 5)));
    if (len === 2 && Math.random() < 0.4) { const k2 = 1 - k; t[k2] = pick(allowed.filter((a) => !(k2 === 0 && a === 5))); }
    if (t.join('-') !== '3-3') opts.add(t.join('-'));
  }
  const gender = pick(['f', 'm']);
  toneQ = { w, len, right, opts: shuffle([...opts]), chosen: null, gender };
}
function newPairQ() {
  const p = pick(MIN_PAIRS);
  const ans = Math.random() < 0.5 ? 'a' : 'b';
  pairQ = { p, ans, chosen: null, gender: pick(['f', 'm']) };
}
function renderTones() {
  const T = S.tones;
  const tabs = `<div class="seg" id="toneTabs" style="margin-bottom:14px">
    <button type="button" data-tt="tones" class="${toneTab === 'tones' ? 'on' : ''}">Тоны</button>
    <button type="button" data-tt="pairs" class="${toneTab === 'pairs' ? 'on' : ''}">Пары звуков</button>
    <button type="button" data-tt="guide" class="${toneTab === 'guide' ? 'on' : ''}">Звуки (5 уроков)</button>
  </div>`;

  if (toneTab === 'guide') {
    app.innerHTML = `<h1>Звуки китайского</h1>${tabs}
      <p class="lead">Короткая база для новичка: 5 главных отличий китайской фонетики. Прослушайте пары и повторите вслух.</p>
      ${SOUND_LESSONS.map((sl) => `<div class="card">
        <h3 style="margin:0 0 6px">${esc(sl.t)}</h3>
        <p class="small muted" style="margin:0 0 10px">${esc(sl.x)}</p>
        ${sl.ex.map((e) => `<div class="phrase"><div class="body"><div class="hz">${esc(e[0])}</div><div class="py">${colorPinyin(e[1])}</div><div class="ru">${esc(e[2])}</div></div><div class="tools">${playBtn(e[0], 'sm')}</div></div>`).join('')}
      </div>`).join('')}`;
    app.querySelectorAll('#toneTabs [data-tt]').forEach((b) => { b.onclick = () => { toneTab = b.dataset.tt; renderTones(); }; });
    return;
  }

  if (toneTab === 'pairs') {
    if (!pairQ) newPairQ();
    const q = pairQ;
    const target = q.p[q.ans];
    app.innerHTML = `<h1>Пары звуков</h1>${tabs}
      <div class="card flash" style="min-height:auto;padding-top:26px">
        <span class="deck-tag">${esc(q.p.grp)}</span>
        <div class="muted small">Послушайте слово и выберите, какой звук прозвучал</div>
        <div class="row center" style="margin:8px 0 12px">${playBtn(target[0], 'big', q.gender)}${slowBtn(target[0])}</div>
        <div class="tones-opts">
          ${['a', 'b'].map((k) => {
            const it = q.p[k];
            const c = q.chosen ? (k === q.ans ? 'right' : k === q.chosen ? 'wrong' : '') : '';
            return `<button type="button" data-popt="${k}" class="${c}" ${q.chosen ? 'disabled' : ''}>
              <span class="hz" style="font-size:24px">${esc(it[0])}</span>
              <span class="py">${colorPinyin(it[1])}</span>
              <span class="small muted">${esc(it[2])}</span>
            </button>`;
          }).join('')}
        </div>
        ${q.chosen ? `<div class="reveal-in" style="margin-top:12px;width:100%">
          <div class="small muted" style="margin-bottom:10px">${esc(q.p.tip)}</div>
          <button type="button" class="btn primary big" id="nextPair">Следующая пара ${ico('arrowR')}</button>
        </div>` : ''}
      </div>`;
    app.querySelectorAll('#toneTabs [data-tt]').forEach((b) => { b.onclick = () => { toneTab = b.dataset.tt; renderTones(); }; });
    app.querySelectorAll('[data-popt]').forEach((b) => {
      b.onclick = () => {
        q.chosen = b.dataset.popt;
        today().tones = (today().tones || 0) + 1;
        save(); renderTones(); speak(target[0], undefined, null, q.gender);
      };
    });
    const np = document.getElementById('nextPair');
    if (np) np.onclick = () => { newPairQ(); renderTones(); speak(pairQ.p[pairQ.ans][0], undefined, null, pairQ.gender); };
    return;
  }

  if (!toneQ) newToneQ(1);
  const q = toneQ;
  const conf = topToneConfusion();
  const lbl = (s) => s.split('-').map((n) => `<span class="t${n}">${n === '5' ? '0' : n}</span>`).join(' ');
  app.innerHTML = `
    <h1>Тренажёр тонов</h1>${tabs}
    <div class="row between" style="margin-bottom:10px">
      <div class="seg"><button type="button" data-len="1" class="${q.len === 1 ? 'on' : ''}">1 слог</button><button type="button" data-len="2" class="${q.len === 2 ? 'on' : ''}">2 слога</button></div>
      <span class="pill tnum">Верно: ${T.right}/${T.total} · рекорд ${T.best}</span>
    </div>
    ${conf ? `<div class="muted small" style="margin-bottom:10px">Адаптация: чаще всего вы путаете тоны <b>${conf.pair.replace('->', ' и ')}</b> — они будут попадаться чаще.</div>` : ''}
    <div class="card flash" style="min-height:auto;padding-top:26px">
      <div class="muted small">Послушайте слово (${q.gender === 'm' ? 'мужской' : 'женский'} голос) и выберите тоны</div>
      <div class="row center" style="margin:6px 0 8px">${playBtn(q.w.hz, 'big', q.gender)}${slowBtn(q.w.hz)}</div>
      <div class="tones-opts">
        ${q.opts.map((o) => {
          let c = '';
          if (q.chosen) { if (o === q.right) c = 'right'; else if (o === q.chosen) c = 'wrong'; }
          return `<button type="button" data-opt="${o}" class="${c}" ${q.chosen ? 'disabled' : ''}><span>${lbl(o)}</span><span>${o.split('-').map((n) => toneSvg(+n, 30)).join('')}</span></button>`;
        }).join('')}
      </div>
      ${q.chosen ? `
        <div class="reveal-in" style="margin-top:10px;width:100%">
          ${hanziDisplay(q.w.hz, { sm: true })}
          <div class="py" style="font-size:20px;margin-top:4px">${colorPinyin(q.w.py)}</div>
          <div style="margin-top:2px;font-weight:560">${esc(q.w.ru)}</div>
          <button type="button" class="btn primary big" id="nextTone" style="margin-top:14px">Дальше ${ico('arrowR')}</button>
        </div>` : ''}
    </div>
    <h2>Шпаргалка по тонам</h2>
    ${TONE_INFO.map((t) => `
      <div class="card tone-row">
        <div class="tone-badge">${toneSvg(t.n, 42)}</div>
        <div style="flex:1;min-width:0">
          <h3 class="t${t.n}">${t.name}</h3>
          <div class="small muted">${t.desc}</div>
          <div class="small" style="margin-top:4px"><span class="hz" style="font-size:18px">${t.ex[0]}</span> <b class="t${t.n}">${t.ex[1]}</b> — ${t.ex[2]}</div>
        </div>
        ${playBtn(t.ex[0])}
      </div>`).join('')}
    <div class="card small">
      <h3>Изменения тонов в речи (сандхи)</h3>
      <ul class="sandhi-list">
        <li><span><b>3 + 3 → 2 + 3:</b> <span class="hz">你好</span> читается <b class="t2">ní</b> <b class="t3">hǎo</b></span>${playBtn('你好', 'sm')}</li>
        <li><span><b>不 перед 4-м тоном → bú:</b> <span class="hz">不是</span> — <b class="t2">bú</b> <b class="t4">shì</b></span>${playBtn('不是', 'sm')}</li>
        <li><span><b>一:</b> перед 4-м → <b class="t2">yí</b> (<span class="hz">一个</span>), перед остальными → <b class="t4">yì</b> (<span class="hz">一起</span>), в счёте — <b class="t1">yī</b></span>${playBtn('一个', 'sm')}</li>
      </ul>
    </div>
  `;
  app.querySelectorAll('#toneTabs [data-tt]').forEach((b) => { b.onclick = () => { toneTab = b.dataset.tt; renderTones(); }; });
  app.querySelectorAll('[data-len]').forEach((b) => { b.onclick = () => { newToneQ(+b.dataset.len); renderTones(); speak(toneQ.w.hz, undefined, null, toneQ.gender); }; });
  app.querySelectorAll('[data-opt]').forEach((b) => {
    b.onclick = () => {
      q.chosen = b.dataset.opt;
      T.total++;
      today().tones = (today().tones || 0) + 1;
      if (q.chosen === q.right) { T.right++; T.cur = (T.cur || 0) + 1; T.best = Math.max(T.best, T.cur); }
      else {
        T.cur = 0;
        T.matrix = T.matrix || {};
        const rArr = q.right.split('-'), cArr = q.chosen.split('-');
        rArr.forEach((rt, idx) => {
          if (cArr[idx] && cArr[idx] !== rt) {
            const k = `${rt}->${cArr[idx]}`;
            T.matrix[k] = (T.matrix[k] || 0) + 1;
          }
        });
      }
      save(); renderTones(); speak(q.w.hz, undefined, null, q.gender);
    };
  });
  const nb = document.getElementById('nextTone');
  if (nb) nb.onclick = () => { newToneQ(q.len); renderTones(); speak(toneQ.w.hz, undefined, null, toneQ.gender); };
}

/* ---------- Грамматика ---------- */
let gramFilter = 'all';
function renderGrammar() {
  const groups = [[2, 'HSK 1–2: основа'], [3, 'HSK 3'], [4, 'HSK 4']];
  const visible = gramFilter === 'all' ? groups : groups.filter(([lv]) => String(lv) === gramFilter);
  let idx = 0;
  const numbered = ALL_GRAMMAR.map((g, i) => ({ ...g, idx: i + 1 }));
  app.innerHTML = `<h1>Грамматика</h1>
    <p class="lead">Короткие разговорные правила от HSK 1 до HSK 4. Каждый пример можно прослушать.</p>
    <div class="filter-bar" id="gfilt">
      <button type="button" class="fpill ${gramFilter === 'all' ? 'on' : ''}" data-gf="all">Все · ${ALL_GRAMMAR.length}</button>
      ${groups.map(([lv, name]) => {
        const cnt = ALL_GRAMMAR.filter((g) => g.lvl === lv).length;
        return `<button type="button" class="fpill ${gramFilter === String(lv) ? 'on' : ''}" data-gf="${lv}">${lv === 2 ? 'HSK 1–2' : name} · ${cnt}</button>`;
      }).join('')}
    </div>
    ${visible.map(([lv, name]) => `<h2>${name}</h2>` + numbered.filter((g) => g.lvl === lv).map((g) => {
      const open = idx++ === 0;
      return `<details class="gram" ${open ? 'open' : ''}>
        <summary><span class="gram-title"><span class="gram-num">${g.idx}</span><span>${g.title}</span></span></summary>
        <div class="inner">
          <p style="margin:12px 0 8px;color:var(--text-2)">${g.text}</p>
          ${g.ex.map((e) => `<div class="phrase"><div class="body"><div class="hz">${esc(e[0])}</div><div class="py">${colorPinyin(e[1])}</div><div class="ru">${esc(e[2])}</div></div><div class="tools">${playBtn(e[0])}</div></div>`).join('')}
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)"><button type="button" class="btn sm soft" data-gdrill="${g.idx - 1}">${ico('layers')} Тренировать тему ${ico('arrowR')}</button></div>
        </div>
      </details>`;
    }).join('')).join('')}`;
  app.querySelectorAll('#gfilt [data-gf]').forEach((b) => { b.onclick = () => { gramFilter = b.dataset.gf; renderGrammar(); }; });
  app.querySelectorAll('[data-gdrill]').forEach((b) => {
    b.onclick = () => {
      const g = ALL_GRAMMAR[+b.dataset.gdrill];
      if (g && typeof topicsForRefGrammar === 'function') startGramDrill({ name: g.title, topics: topicsForRefGrammar(g), size: 10 });
    };
  });
}

/* ---------- Словарь ---------- */
let dictQuery = '';
let dictDeck = 'all';
function renderDict() {
  const filters = [['all', 'Все'], ...HSK_DECKS.map((k) => [k, DECKS[k].name]), ['life', 'Жизнь'], ['phr', 'Фразы']];
  app.innerHTML = `<h1>Словарь</h1>
    <div class="search-wrap">
      <span class="s-ic">${ico('search')}</span>
      <input class="search" id="q" type="search" placeholder="Поиск: 你好, nihao, привет…" value="${esc(dictQuery)}" autocomplete="off">
    </div>
    <div class="filter-bar" id="dfilt">
      ${filters.map(([k, n]) => `<button type="button" class="fpill ${dictDeck === k ? 'on' : ''}" data-df="${k}">${n}</button>`).join('')}
    </div>
    <p class="muted small tnum" id="cnt" style="margin:0 0 10px"></p>
    <div class="card flush" id="res"></div>`;
  const q = document.getElementById('q');
  q.oninput = () => { dictQuery = q.value; drawDict(); };
  app.querySelectorAll('#dfilt [data-df]').forEach((b) => {
    b.onclick = () => {
      dictDeck = b.dataset.df;
      app.querySelectorAll('#dfilt .fpill').forEach((x) => x.classList.toggle('on', x === b));
      drawDict();
    };
  });
  drawDict();
  if (window.innerWidth > 700) q.focus();
}
function drawDict() {
  const raw = dictQuery.trim().toLowerCase();
  const pq = plain(raw).replace(/[\s']/g, '');
  const base = dictDeck === 'all' ? ALL_WORDS : DECKS[dictDeck].words;
  const list = !raw ? base : base.filter((w) =>
    w.hz.includes(raw) || plain(w.py).replace(/[\s'.,!?…-]/g, '').includes(pq) || w.ru.toLowerCase().includes(raw));
  const shown = list.slice(0, 200);
  document.getElementById('cnt').textContent = `Найдено: ${list.length}${list.length > 200 ? ' (показаны первые 200)' : ''}`;
  document.getElementById('res').innerHTML = shown.map((w) => {
    const c = S.cards[w.id];
    const st = !c ? '' : c.iv >= 21
      ? '<span class="dot strong"></span>выучено · '
      : '<span class="dot learning"></span>в изучении · ';
    return `<div class="word-row">
      <div class="hz">${esc(w.hz)}</div>
      <div class="meta">
        <div class="py-line">${colorPinyin(w.py)}</div>
        <div class="ru-line">${esc(w.ru)}</div>
        <div class="lvl">${st}${DECKS[w.deck].name}</div>
      </div>
      ${playBtn(w.hz)}
    </div>`;
  }).join('') || '<p class="muted" style="padding:20px 0;text-align:center">Ничего не найдено</p>';
}

/* ---------- Настройки ---------- */
function renderSettings() {
  const st = S.settings;
  const th = st.theme || 'auto';
  const deckRows = PRACTICAL_DECKS.map((k) => [k, DECKS[k]]).map(([k, d]) => {
    const total = d.words.length, inLearn = d.words.filter((w) => S.cards[w.id]).length;
    return `<label class="switch-row no-border"><span class="sw-text"><b>${d.name}</b><small class="tnum">${inLearn} из ${total} в изучении</small></span><input type="checkbox" data-deck="${k}" ${st.decks[k] ? 'checked' : ''}></label>`;
  }).join('');
  app.innerHTML = `<h1>Настройки</h1>
    <div class="card">
      <div class="field">
        <label class="lbl">Тема оформления</label>
        <div class="seg" id="themeSeg">${[['auto', 'Системная'], ['light', 'Светлая'], ['dark', 'Тёмная']].map(([k, n]) => `<button type="button" data-th="${k}" class="${th === k ? 'on' : ''}">${n}</button>`).join('')}</div>
      </div>
    </div>

    <div class="card">
      <div class="field">
        <label class="lbl" for="ml">Учить слова до уровня</label>
        <select id="ml">${[1, 2, 3, 4].map((l) => `<option value="${l}" ${st.maxLevel === l ? 'selected' : ''}>HSK ${l}</option>`).join('')}</select>
        <p class="hint-sub">Слова всё равно идут по порядку с HSK 1 — это просто потолок.</p>
      </div>
      <div class="field">
        <label class="lbl">Практичные наборы</label>
        ${deckRows}
      </div>
      <div class="field">
        <label class="lbl" for="np">Дополнительно новых карточек в день (сверх уроков)</label>
        <input type="number" id="np" min="0" max="100" value="${st.newPerDay}" style="width:110px">
      </div>
      <div class="field">
        <label class="lbl">Режим карточек</label>
        <div class="seg" id="mode">${[['voice', 'Слух и речь'], ['adaptive', 'Адаптивный'], ['type', 'Пишу ответ'], ['mixed', 'Смешанный'], ['read', 'Читаю'], ['listen', 'Слушаю'], ['speak', 'Говорю']].map(([k, n]) => `<button type="button" data-m="${k}" class="${st.mode === k ? 'on' : ''}">${n}</button>`).join('')}</div>
        <p class="hint-sub">«Слух и речь» (рекомендуется для разговорного): чередует «звук → смысл» и «скажи вслух → сверься с озвучкой». «Адаптивный» и «Пишу ответ» — для тренировки ввода иероглифов.</p>
      </div>
      <div class="field">
        <label class="lbl">Сложность грамматики (домашка и повтор)</label>
        <div class="seg" id="gdiffSet">${[['normal', 'Обычная'], ['hard', 'Глубокая']].map(([k, n]) => `<button type="button" data-gd="${k}" class="${(st.gramDiff || 'normal') === k ? 'on' : ''}">${n}</button>`).join('')}</div>
        <p class="hint-sub">В «Глубокой» больше активного ввода: вписывание конструкций, перевод предложений целиком и порядок слов с лишним словом.</p>
      </div>
      <label class="switch-row">
        <span class="sw-text"><b>Показывать пиньинь сразу</b><small>В режиме чтения карточек</small></span>
        <input type="checkbox" id="sp" ${st.showPinyin ? 'checked' : ''}>
      </label>
      <label class="switch-row">
        <span class="sw-text"><b>Автоматически озвучивать</b><small>Проигрывать слово при открытии карточки</small></span>
        <input type="checkbox" id="ap" ${st.autoplay ? 'checked' : ''}>
      </label>
      <label class="switch-row">
        <span class="sw-text"><b>Отвечать только иероглифами</b><small>Тренирует набор на китайской клавиатуре (как в WeChat). Выключите, чтобы принимался и пиньинь.</small></span>
        <input type="checkbox" id="ho" ${st.hanziOnly ? 'checked' : ''}>
      </label>
      <label class="switch-row">
        <span class="sw-text"><b>Требовать тоны при вводе пиньинем</b><small>Когда ввод иероглифами выключен — нужно писать тоны цифрами (например, ni3hao3).</small></span>
        <input type="checkbox" id="st" ${st.strictTones ? 'checked' : ''}>
      </label>
    </div>

    <div class="card">
      <label class="switch-row no-border" style="margin-bottom:14px">
        <span class="sw-text"><b>Живая нейро-озвучка (100% сайта)</b><small>Естественные голоса (Xiaoxiao и Yunxi) для всех слов, примеров, диалогов, историй, фраз и тонов; кэшируются для офлайна.</small></span>
        <input type="checkbox" id="na" ${st.neuralAudio !== false ? 'checked' : ''}>
      </label>
      <div class="field">
        <label class="lbl" for="vc">Резервный системный голос (для отдельных слов)</label>
        <div class="row">
          <select id="vc" style="flex:1;min-width:200px">${voices.length ? voices.map((v) => `<option ${v.name === st.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>Китайский голос не найден</option>'}</select>
          <button type="button" class="btn sm soft" data-say="你好，我叫阿尔乔姆。我在学汉语。">${ico('volume')} Проверить</button>
        </div>
      </div>
      <div class="field">
        <label class="lbl" for="rt">Скорость речи: <span id="rtv" class="tnum">${st.rate}×</span></label>
        <input type="range" id="rt" min="0.4" max="1.2" step="0.05" value="${st.rate}">
      </div>
    </div>

    <div class="card">
      <h3>Резервная копия прогресса</h3>
      <p class="muted small" style="margin:0 0 12px">Прогресс хранится локально в этом браузере. Чтобы перенести его на телефон или не потерять, сохраните файл и загрузите на другом устройстве.</p>
      <div class="row">
        <button type="button" class="btn sm soft" id="exp">${ico('download')} Сохранить в файл</button>
        <label class="btn sm soft">${ico('upload')} Загрузить из файла<input type="file" id="imp" accept=".json,application/json" hidden></label>
        <button type="button" class="btn sm danger" id="rst">Сбросить всё</button>
      </div>
    </div>`;
  app.querySelectorAll('#themeSeg [data-th]').forEach((b) => { b.onclick = () => { st.theme = b.dataset.th; save(); applyTheme(); renderSettings(); }; });
  app.querySelectorAll('[data-deck]').forEach((c) => { c.onchange = () => { st.decks[c.dataset.deck] = c.checked; session = null; save(); updateSideBadge(); }; });
  document.getElementById('ml').onchange = (e) => { st.maxLevel = +e.target.value; session = null; save(); updateSideBadge(); };
  document.getElementById('np').onchange = (e) => { st.newPerDay = Math.max(0, Math.min(100, +e.target.value || 0)); session = null; save(); updateSideBadge(); };
  app.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { st.mode = b.dataset.m; save(); renderSettings(); }; });
  app.querySelectorAll('#gdiffSet [data-gd]').forEach((b) => { b.onclick = () => { st.gramDiff = b.dataset.gd; save(); renderSettings(); }; });
  document.getElementById('sp').onchange = (e) => { st.showPinyin = e.target.checked; save(); };
  document.getElementById('ap').onchange = (e) => { st.autoplay = e.target.checked; save(); };
  document.getElementById('ho').onchange = (e) => { st.hanziOnly = e.target.checked; save(); };
  document.getElementById('st').onchange = (e) => { st.strictTones = e.target.checked; save(); };
  document.getElementById('na').onchange = (e) => { st.neuralAudio = e.target.checked; save(); };
  document.getElementById('vc').onchange = (e) => { st.voice = e.target.value; save(); };
  document.getElementById('rt').oninput = (e) => { st.rate = +e.target.value; document.getElementById('rtv').textContent = st.rate + '×'; save(); };
  document.getElementById('exp').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `chinese-progress-${todayKey()}.json`; a.click();
  };
  document.getElementById('imp').onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => { const d = JSON.parse(t); if (!d.cards) throw new Error(); localStorage.setItem(STORE_KEY, JSON.stringify(d)); S = load(); session = null; applyTheme(); updateSideBadge(); toast('Прогресс загружен'); renderSettings(); })
      .catch(() => toast('Не удалось прочитать файл'));
  };
  document.getElementById('rst').onclick = () => {
    if (confirm('Удалить весь прогресс? Это нельзя отменить.')) { localStorage.removeItem(STORE_KEY); S = load(); session = null; applyTheme(); updateSideBadge(); toast('Прогресс сброшен'); renderSettings(); }
  };
}

if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', () => { if (location.hash.startsWith('#/settings') || location.hash === '' || location.hash === '#/') router(); });

/* ================= Офлайн и установка ================= */
let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); installPrompt = e;
  const b = document.getElementById('installBtn'); if (b) b.hidden = false;
});
window.addEventListener('appinstalled', () => { installPrompt = null; toast('Приложение установлено'); });
function isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone; }
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => {
    try { if (!localStorage.getItem('zh-offline-ok')) { localStorage.setItem('zh-offline-ok', '1'); toast('Сайт сохранён для работы без интернета'); } } catch (e) { /* ничего */ }
  }).catch(() => {});
}
if ('serviceWorker' in navigator) {
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) { toast('Сайт обновлён'); setTimeout(() => location.reload(), 600); }
    hadController = true;
  });
}
document.addEventListener('click', (e) => {
  if (e.target.closest('#hideInstall')) { S.hideInstall = true; save(); e.target.closest('.install-card').remove(); return; }
  if (e.target.closest('#installBtn') && installPrompt) { installPrompt.prompt(); installPrompt.userChoice.finally(() => { installPrompt = null; router(); }); }
});

if (!S.gramMigrated && S.course && Object.keys(S.course).length && typeof gramTopics === 'function') {
  S.gram = S.gram || {};
  const now = Date.now();
  Object.keys(S.course).forEach((key) => {
    gramTopics().filter((g) => g.lessonKey === key).forEach((g) => {
      if (!S.gram[g.id]) S.gram[g.id] = { iv: 1, ef: 2.5, reps: 1, lapses: 0, due: now, added: S.course[key].date || todayKey(), last: S.course[key].date || todayKey() };
    });
  });
  S.gramMigrated = true;
  save();
}

router();
