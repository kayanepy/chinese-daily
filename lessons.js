'use strict';
// Уроки по структуре учебников HSK Standard Course 1–4 (данные — course-hsk*.js).
// Шаги: слова → диалог → грамматика → тоны (можно пропустить) → произношение → проверка слов → домашка → итог.
// Использует глобальные данные и функции из app.js (загружается раньше него, вызывается позже).

let _course = null;
function course() {
  if (_course) return _course;
  const byHz = {};
  ALL_WORDS.forEach((w) => { if (w.deck !== 'phr') (byHz[w.hz] = byHz[w.hz] || []).push(w); });
  _course = COURSE.map((L, i) => {
    const ids = [...new Set(L.words.map((hz) => {
      const c = byHz[hz]; if (!c) return null;
      return (c.find((w) => w.deck === 'hsk' + L.lvl) || c[0]).id;
    }).filter(Boolean))];
    return { ...L, n: i + 1, key: `${L.lvl}-${L.num}${L.part ? '-' + L.part : ''}`, ids };
  });
  return _course;
}
function lessonName(L) { return `HSK ${L.lvl} · Урок ${L.num}${L.part ? `, часть ${L.part}` : ''}`; }
function lessonState(L) { return (S.course || {})[L.key]; }
function nextLesson() { const c = course(); return c.find((L) => !lessonState(L)) || c[c.length - 1]; }
function speakerCls(dlg, who) {
  const uniqSpk = [];
  dlg.forEach((x) => { if (!uniqSpk.includes(x[0])) uniqSpk.push(x[0]); });
  const idx = uniqSpk.indexOf(who);
  return idx === 1 ? 'spk-b' : idx >= 2 ? 'spk-c' : 'spk-a';
}

/* ---------- Список уроков ---------- */
function nextLessonCard() {
  const L = nextLesson();
  const wm = [...L.zh].find((c) => /[\u4e00-\u9fff]/.test(c)) || '中';
  const preview = L.ids.slice(0, 6).map((id) => `<span>${esc(WORD_BY_ID[id].hz)}</span>`).join('');
  const extra = L.ids.length > 6 ? `<span>+${L.ids.length - 6}</span>` : '';
  const gram = L.gram.map((g) => `<b>${esc(g.t.split(' — ')[0])}</b>`).join(' · ');
  return `<div class="hero-lesson">
    <div class="hero-wm" aria-hidden="true">${esc(wm)}</div>
    <div class="hero-inner">
      <div class="hero-eyebrow">${ico('grad')} Следующий урок · ${lessonName(L)}</div>
      <h2 class="hero-title">${esc(L.zh)}</h2>
      <div class="hero-ru">${esc(L.ru)}</div>
      <div class="hero-words">${preview}${extra}</div>
      ${gram ? `<div class="hero-gram">Грамматика: ${gram}</div>` : ''}
      <div class="hero-actions">
        <a class="btn-hero" href="#/lessons/${L.n}">Начать урок <span class="arrow">${ico('arrowR')}</span></a>
        <a class="btn-hero-ghost" href="#/lessons/i${L.n}">Содержание</a>
      </div>
    </div>
  </div>`;
}
function wordStatus(id) {
  const c = S.cards[id];
  if (!c) return 'new';
  return c.iv >= 21 ? 'strong' : 'learning';
}
function levelStats(lv) {
  const list = course().filter((x) => x.lvl === lv);
  const ids = [...new Set(list.flatMap((x) => x.ids))];
  const done = list.filter(lessonState);
  return {
    list, total: list.length, done: done.length,
    words: ids.length, learning: ids.filter((id) => wordStatus(id) !== 'new').length, strong: ids.filter((id) => wordStatus(id) === 'strong').length,
    avg: done.length ? Math.round(done.reduce((a, L) => a + lessonState(L).score, 0) / done.length) : null,
  };
}
function bar(part, total, part2) {
  const w = (x) => total ? Math.round((x / total) * 100) : 0;
  return `<div class="progress two"><div class="p-in" style="width:${w(part)}%"></div>${part2 != null ? `<div class="p-solid" style="width:${w(part2)}%"></div>` : ''}</div>`;
}
function renderLessons(arg) {
  if (arg && /^\d+$/.test(arg)) return startLesson(+arg);
  if (arg && /^i\d+$/.test(arg)) return renderLessonInfo(+arg.slice(1));
  if (arg && /^f\d+$/.test(arg)) return startLesson(+arg.slice(1), true);
  if (arg === 'go' && ls) return drawLesson();
  const c = course();
  const next = nextLesson();
  const done = c.filter(lessonState);
  const stats = [1, 2, 3, 4].map(levelStats);
  const allWords = stats.reduce((a, x) => a + x.words, 0), allLearn = stats.reduce((a, x) => a + x.learning, 0);
  const last = done.map((L) => lessonState(L).date).sort().pop();
  app.innerHTML = `<h1>Уроки</h1>
    <p class="lead">Курс по учебникам <b>HSK Standard Course 1–4</b>: те же темы, слова и грамматика, объяснения на русском. Уроки HSK 4 разделены на две части по ~15 слов.</p>
    ${nextLessonCard()}
    <div class="card">
      <div class="row between" style="margin-bottom:12px">
        <h3 style="margin:0">Мой прогресс</h3>
        ${last ? `<span class="small muted">Последний: ${dayLabel(last).toLowerCase()}</span>` : ''}
      </div>
      <div class="grid grid-3" style="margin-bottom:16px">
        <div class="stat"><b>${done.length}/${c.length}</b><span>уроков</span></div>
        <div class="stat"><b>${allLearn}</b><span>слов из ${allWords}</span></div>
        <div class="stat"><b>${done.length ? Math.round(done.reduce((a, L) => a + lessonState(L).score, 0) / done.length) + '%' : '—'}</b><span>средний балл</span></div>
      </div>
      ${stats.map((st, k) => `<div class="lvl-prog">
        <div class="row between"><b>HSK ${k + 1}</b><span class="small muted tnum">уроки ${st.done}/${st.total} · слова ${st.learning}/${st.words}${st.avg != null ? ` · ${st.avg}%` : ''}</span></div>
        ${bar(st.learning, st.words, st.strong)}
      </div>`).join('')}
      <p class="muted small" style="margin:12px 0 0"><span class="dot accent-dot"></span>в изучении · <span class="dot strong"></span>выучены (повтор реже раза в 3 недели).</p>
    </div>
    <div class="sec-head">
      <h2>Все уровни</h2>
      <span class="sec-meta">${c.length} уроков</span>
    </div>
    ${[1, 2, 3, 4].map((lv) => {
      const st = stats[lv - 1];
      const open = next.lvl === lv;
      return `<details class="gram" ${open ? 'open' : ''}>
        <summary><span class="gram-title"><span class="gram-num">${lv}</span><span>HSK ${lv}</span></span><span class="small muted tnum" style="margin-right:4px">${st.done}/${st.total}</span></summary>
        <div class="inner" style="padding-top:8px">
          ${st.list.map((x) => {
            const s2 = lessonState(x);
            return `<a href="#/lessons/i${x.n}" class="lesson-row ${s2 ? 'done' : ''} ${x === next ? 'cur' : ''}">
              <b class="num">${x.num}${x.part ? '<small>.' + x.part + '</small>' : ''}</b>
              <span class="t"><span class="hz">${esc(x.zh)}</span><small>${esc(x.ru)}</small><small class="topics">${x.gram.map((g) => esc(g.t.split(' — ')[0])).join(' · ')}</small></span>
              <span class="st">${s2 ? '✓ ' + s2.score + '%' + (lessonGaps(x) ? '<small class="fixme">доделать</small>' : '') : x === next ? 'далее →' : ''}</span>
            </a>`;
          }).join('')}
        </div>
      </details>`;
    }).join('')}`;
}
function renderLessonInfo(n) {
  const L = course()[n - 1];
  if (!L) { location.hash = '#/lessons'; return; }
  const st = lessonState(L);
  const words = L.ids.map((id) => WORD_BY_ID[id]);
  const learn = words.filter((w) => wordStatus(w.id) !== 'new').length;
  const prev = course()[n - 2], nx = course()[n];
  const lbl = { new: 'новое', learning: 'в изучении', strong: 'выучено' };
  const gaps = lessonGaps(L);
  const dlgIdle = `${ico('play', 'fill')} Весь диалог`;
  app.innerHTML = `<div class="row between" style="margin-bottom:4px">
      <a href="#/lessons" class="back-link" style="margin:0">${ico('arrowL')} Все уроки</a>
      <span class="row" style="gap:10px">
        ${prev ? `<a href="#/lessons/i${prev.n}" class="small muted" style="text-decoration:none;font-weight:600">‹ Пред.</a>` : ''}
        ${nx ? `<a href="#/lessons/i${nx.n}" class="small muted" style="text-decoration:none;font-weight:600">След. ›</a>` : ''}
      </span>
    </div>
    <div class="card">
      <div class="eyebrow">${lessonName(L)} · урок ${L.n} из ${course().length}</div>
      <div class="row" style="gap:12px;margin:8px 0 4px">
        <h1 style="margin:0"><span class="hz">${esc(L.zh)}</span></h1>
        ${playBtn(L.zh, 'sm')}
      </div>
      <div class="muted">${esc(L.ru)}</div>
      <div style="margin-top:12px">
        ${st ? `<span class="pill ok tnum">${ico('check')} Пройден ${dayLabel(st.date).toLowerCase()} · ${st.score}% · слова ${st.quiz} · домашка ${st.hw}${st.speak != null ? ` · речь ${st.speak}%` : ''}</span>` : '<span class="pill">Ещё не пройден</span>'}
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px">
        ${gaps ? `<a class="btn primary big" href="#/lessons/f${L.n}">${ico('wrench')} Доделать: ${gapsLabel(gaps)}</a>` : ''}
        <a class="btn ${gaps ? '' : 'primary'} big" href="#/lessons/${L.n}">${st ? 'Пройти ещё раз' : 'Начать урок'} ${ico('arrowR')}</a>
        <button type="button" class="btn soft" id="rvl" style="width:100%">${ico('repeat')} Повторить слова этого урока</button>
      </div>
    </div>

    <div class="sec-head">
      <h2>Слова урока</h2>
      <span class="sec-meta">${learn}/${words.length} в карточках</span>
    </div>
    <div class="card flush">
      ${words.map((w) => `<div class="word-row">
        <div class="hz">${esc(w.hz)}</div>
        <div class="meta">
          <div class="py-line">${colorPinyin(w.py)}</div>
          <div class="ru-line">${esc(w.ru)}</div>
          <div class="lvl"><span class="dot ${wordStatus(w.id)}"></span>${lbl[wordStatus(w.id)]}</div>
        </div>
        ${playBtn(w.hz)}
      </div>`).join('')}
    </div>

    <div class="sec-head">
      <h2>Грамматика</h2>
      <span class="sec-meta">${L.gram.length} ${L.gram.length === 1 ? 'тема' : L.gram.length < 5 ? 'темы' : 'тем'}</span>
    </div>
    ${L.gram.map((g, k) => `<details class="gram" ${k === 0 ? 'open' : ''}>
      <summary><span class="gram-title"><span class="gram-num">${k + 1}</span><span>${esc(g.t)}</span></span></summary>
      <div class="inner">
        <p style="margin:12px 0 8px;color:var(--text-2)">${g.x}</p>
        ${g.ex.map((e) => `<div class="phrase"><div class="body"><div class="hz">${esc(e[0])}</div><div class="py">${colorPinyin(e[1])}</div><div class="ru">${esc(e[2])}</div></div><div class="tools">${playBtn(e[0])}</div></div>`).join('')}
      </div>
    </details>`).join('')}

    <div class="sec-head">
      <h2>Диалог</h2>
      <button type="button" class="btn sm primary" id="all">${dlgIdle}</button>
    </div>
    <div class="card">
      <div class="dlg-list" id="infoDlg">
        ${L.dlg.map((x) => `<div class="phrase dlg ${speakerCls(L.dlg, x[0])}">
          <span class="who">${esc(x[0])}</span>
          <div class="body"><div class="hz">${esc(x[1])}</div><div class="py">${colorPinyin(x[2])}</div><div class="ru">${esc(x[3])}</div></div>
          <div class="tools">${playBtn(x[1])}</div>
        </div>`).join('')}
      </div>
    </div>`;
  const allBtn = document.getElementById('all');
  allBtn.onclick = () => speakSequence(L.dlg.map((x) => x[1]), '#infoDlg .phrase.dlg', allBtn, dlgIdle);
  document.getElementById('rvl').onclick = () => startReview({ name: `${lessonName(L)} · ${L.zh}`, words });
}

/* ---------- Доделать урок: только то, что не получилось ---------- */
function frac(s) { const [a, b] = String(s || '0/0').split('/').map(Number); return [a || 0, b || 0]; }
function lessonGaps(L) {
  const st = lessonState(L); if (!st) return null;
  const [qa, qb] = frac(st.quiz), [ha, hb] = frac(st.hw);
  const q = qb - qa, h = hb - ha;
  return q > 0 || h > 0 ? { q, h } : null;
}
function gapsLabel(g) { return [g.q ? `слова ${g.q}` : '', g.h ? `домашка ${g.h}` : ''].filter(Boolean).join(', '); }
function setupFix() {
  const L = ls.L, st = lessonState(L), g = lessonGaps(L) || { q: 0, h: 0 };
  const fx = st.fix && (st.fix.quiz.length + st.fix.hw.length) >= g.q + g.h ? st.fix : {};
  let q = (fx.quiz || []).filter((id) => L.ids.includes(id));
  if (!fx.quiz) {
    q = (S.mistakes || []).filter((id) => L.ids.includes(id)).slice(0, g.q);
    q = [...q, ...shuffle(L.ids.filter((id) => !q.includes(id)))].slice(0, g.q);
  }
  const hw = fx.hw ? fx.hw.map((t) => ({ ...t, picked: [], pool: null, chosen: undefined, played: false })) : makeHomework(L).slice(0, g.h);
  Object.assign(ls, { fix: { qa: frac(st.quiz)[0], qb: frac(st.quiz)[1], ha: frac(st.hw)[0], hb: frac(st.hw)[1] }, quiz: shuffle(q), hw, step: q.length ? STEP.quiz : STEP.hw });
}
function cleanTask(t) { const { picked, pool, chosen, played, ...rest } = t; return rest; }

/* ---------- Прохождение урока ---------- */
let ls = null;
const STEPS = [
  ['words', 'book', 'Слова'],
  ['dialog', 'chat', 'Диалог'],
  ['grammar', 'layers', 'Грамматика'],
  ['tones', 'wave', 'Тоны'],
  ['speak', 'mic', 'Произношение'],
  ['quiz', 'pen', 'Проверка слов'],
  ['hw', 'checkSq', 'Домашка'],
  ['done', 'flag', 'Итог'],
];
const STEP = Object.fromEntries(STEPS.map(([k], i) => [k, i]));
function startLesson(n, fix) {
  const L = course()[n - 1];
  if (!L) { location.hash = '#/lessons'; return; }
  const words = L.ids.map((id) => WORD_BY_ID[id]);
  ls = {
    L, words, step: 0, i: 0, showRu: false, showPy: true,
    tones: makeToneQs(words), toneRight: 0,
    speak: makeSpeakQs(L, words), speakSkipped: false,
    quiz: shuffle(words.map((w) => w.id)), quizRight: 0, quizWrong: [], tries: 0, state: 'ask', retried: {},
    hw: makeHomework(L), hwRight: 0, hwState: null, errLog: [], hwFailed: [],
  };
  if (fix) setupFix();
  ls.qN = ls.quiz.length;
  location.hash = '#/lessons/go';
}
function stepBar() {
  const canGo = (i) => !ls.fix && i < ls.step && i <= STEP.grammar;
  const [, iconName, title] = STEPS[ls.step];
  return `<div class="stepper">
    <div class="segs">${STEPS.map(([, , name], i) => `<button type="button" class="${i < ls.step ? 'ok' : i === ls.step ? 'on' : ''}" ${canGo(i) ? `data-go="${i}"` : 'tabindex="-1"'} aria-label="${esc(name)}" title="${esc(name)}"></button>`).join('')}</div>
    <div class="step-name"><b>${ico(iconName)} ${title}</b><span class="muted small tnum">шаг ${ls.step + 1} из ${STEPS.length}</span></div>
  </div>`;
}
function goStep(s) { ls.step = s; ls.i = 0; stopSpeech(); drawLesson(); window.scrollTo(0, 0); }
function drawLesson() {
  if (!ls) { location.hash = '#/lessons'; return; }
  const key = STEPS[ls.step][0];
  const head = `<div class="lesson-head">${lessonName(ls.L)}${ls.fix ? ' · доделываем ошибки' : ''}</div>${stepBar()}`;
  ({ words: lsWords, dialog: lsDialog, grammar: lsGrammar, tones: lsTones, speak: lsSpeak, quiz: lsQuiz, hw: lsHomework, done: lsDone })[key](head);
  app.querySelectorAll('.segs [data-go]').forEach((b) => { b.onclick = () => goStep(+b.dataset.go); });
}
function exampleBox(ex, title) {
  return ex ? `<div class="example">${title ? `<div class="ex-lbl">${title}</div>` : ''}<div class="row" style="gap:12px;flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="hz">${esc(ex[0])}</div><div class="py small">${colorPinyin(ex[1])}</div><div class="small muted">${esc(ex[2])}</div></div>${playBtn(ex[0])}</div></div>` : '';
}

/* 1. Новые слова */
function lsWords(head) {
  const w = ls.words[ls.i];
  app.innerHTML = `${head}
    <div class="card flash">
      <span class="deck-tag">${ls.i + 1} / ${ls.words.length} · ${DECKS[w.deck].name}</span>
      ${hanziDisplay(w.hz)}
      <div class="py">${colorPinyin(w.py)}</div>
      <div class="ru">${esc(w.ru)}</div>
      <div class="row center" style="margin-top:4px">${playBtn(w.hz)}${slowBtn(w.hz)}${SR ? `<button type="button" class="btn sm soft" id="mic">${ico('mic')} Скажите</button>` : ''}</div>
      <div id="recres" class="rec-result"></div>
      ${exampleBox(exampleFor(w), 'Пример')}
      <p class="hint">Повторите вслух 2–3 раза${SR ? ', затем нажмите «Скажите» — сайт проверит произношение' : ''}.</p>
    </div>
    <div class="row actions">
      ${ls.i ? `<button type="button" class="btn soft" id="prev">${ico('arrowL')} Назад</button>` : ''}
      <button type="button" class="btn primary" id="next" style="flex:1">${ls.i < ls.words.length - 1 ? 'Дальше' : 'К диалогу'} ${ico('arrowR')}</button>
    </div>`;
  speak(w.hz);
  document.getElementById('next').onclick = () => {
    if (!S.cards[w.id]) grade(w.id, 2);
    if (ls.i < ls.words.length - 1) { ls.i++; drawLesson(); } else goStep(STEP.dialog);
  };
  const pv = document.getElementById('prev'); if (pv) pv.onclick = () => { ls.i--; drawLesson(); };
  const mic = document.getElementById('mic');
  if (mic) mic.onclick = () => micCheck(w.hz, document.getElementById('recres'), mic);
}

/* 2. Диалог */
function lsDialog(head) {
  const d = ls.L.dlg;
  const dlgIdle = `${ico('play', 'fill')} Весь диалог`;
  app.innerHTML = `${head}
    <div class="card">
      <div class="eyebrow">Диалог урока</div>
      <h2 style="margin:6px 0 2px"><span class="hz" style="font-size:24px">${esc(ls.L.zh)}</span></h2>
      <div class="muted small" style="margin-bottom:14px">${esc(ls.L.ru)}</div>
      <div class="row" style="margin-bottom:14px">
        <button type="button" class="btn sm primary" id="all">${dlgIdle}</button>
        <button type="button" class="btn sm soft" id="tpy">${ls.showPy ? 'Скрыть' : 'Показать'} пиньинь</button>
        <button type="button" class="btn sm soft" id="tru">${ls.showRu ? 'Скрыть' : 'Показать'} перевод</button>
      </div>
      <div class="dlg-list" id="lsDlg">
        ${d.map((x, k) => `<div class="phrase dlg ${speakerCls(d, x[0])}">
          <span class="who">${esc(x[0])}</span>
          <div class="body">
            <div class="hz">${esc(x[1])}</div>
            ${ls.showPy ? `<div class="py">${colorPinyin(x[2])}</div>` : ''}
            <div class="ru ${ls.showRu ? '' : 'blur'}">${esc(x[3])}</div>
            <div class="rec-result" id="dr${k}"></div>
          </div>
          <div class="tools">
            ${playBtn(x[1])}
            ${SR ? `<button type="button" class="play" data-mic="${k}" aria-label="Проверить произношение" title="Проверить произношение">${ico('mic')}</button>` : ''}
          </div>
        </div>`).join('')}
      </div>
      <p class="muted small" style="margin:14px 0 0">Сначала послушайте, не глядя в перевод: сколько поняли? Нажмите на размытую строку, чтобы проверить себя, и прочитайте реплики вслух.</p>
    </div>
    <div class="row actions">
      <button type="button" class="btn soft" id="prev">${ico('arrowL')} Слова</button>
      <button type="button" class="btn primary" id="next" style="flex:1">К грамматике ${ico('arrowR')}</button>
    </div>`;
  const allBtn = document.getElementById('all');
  allBtn.onclick = () => speakSequence(d.map((x) => x[1]), '#lsDlg .phrase.dlg', allBtn, dlgIdle);
  document.getElementById('tpy').onclick = () => { ls.showPy = !ls.showPy; drawLesson(); };
  document.getElementById('tru').onclick = () => { ls.showRu = !ls.showRu; drawLesson(); };
  app.querySelectorAll('.ru.blur').forEach((el) => { el.onclick = () => el.classList.remove('blur'); });
  app.querySelectorAll('[data-mic]').forEach((b) => { b.onclick = () => micCheck(d[+b.dataset.mic][1], document.getElementById('dr' + b.dataset.mic), b); });
  document.getElementById('prev').onclick = () => { ls.step = STEP.words; ls.i = ls.words.length - 1; drawLesson(); };
  document.getElementById('next').onclick = () => goStep(STEP.grammar);
}

/* 3. Грамматика */
function lsGrammar(head) {
  app.innerHTML = `${head}
    ${ls.L.gram.map((g, k) => `<div class="card">
      <div class="eyebrow">Тема ${k + 1} из ${ls.L.gram.length}</div>
      <h2 style="margin:6px 0 8px">${esc(g.t)}</h2>
      <p style="margin:0 0 8px;color:var(--text-2)">${g.x}</p>
      ${g.ex.map((e) => `<div class="phrase"><div class="body"><div class="hz">${esc(e[0])}</div><div class="py">${colorPinyin(e[1])}</div><div class="ru">${esc(e[2])}</div></div><div class="tools">${playBtn(e[0])}</div></div>`).join('')}
    </div>`).join('')}
    <p class="muted small">Прослушайте примеры и повторите их вслух. В конце урока будет домашнее задание по этим темам.</p>
    <div class="row actions">
      <button type="button" class="btn soft" id="prev">${ico('arrowL')} Диалог</button>
      <button type="button" class="btn primary" id="next" style="flex:1">К тонам ${ico('arrowR')}</button>
    </div>`;
  document.getElementById('prev').onclick = () => goStep(STEP.dialog);
  document.getElementById('next').onclick = () => goStep(STEP.tones);
}

/* 4. Тоны */
function makeToneQs(words) {
  const own = words.filter((w) => TONE_POOL.includes(w));
  const pool = shuffle([...own, ...shuffle(TONE_POOL.filter((w) => !own.includes(w))).slice(0, 5)]).slice(0, 5);
  return pool.map((w) => {
    const right = tonesOf(w.py).join('-');
    const len = [...w.hz].length;
    const allowed = len === 1 ? [1, 2, 3, 4] : [1, 2, 3, 4, 5];
    const opts = new Set([right]);
    let guard = 0;
    while (opts.size < 4 && guard++ < 50) {
      const t = tonesOf(w.py);
      const k = Math.floor(Math.random() * len);
      t[k] = pick(allowed.filter((a) => a !== t[k] && !(k === 0 && a === 5)));
      opts.add(t.join('-'));
    }
    return { w, right, opts: shuffle([...opts]), chosen: null };
  });
}
function lsTones(head) {
  const q = ls.tones[ls.i];
  const lbl = (s) => s.split('-').map((n) => `<span class="t${n}">${n === '5' ? '0' : n}</span>`).join(' ');
  app.innerHTML = `${head}
    <div class="card flash" style="min-height:auto;padding-top:26px">
      <span class="deck-tag">Вопрос ${ls.i + 1} / ${ls.tones.length}</span>
      <div class="muted small">Послушайте и выберите контур тонов (0 — нейтральный)</div>
      <div class="row center" style="margin:6px 0 8px">${playBtn(q.w.hz, 'big')}${slowBtn(q.w.hz, '')}</div>
      <div class="tones-opts">${q.opts.map((o) => {
        let c = ''; if (q.chosen) { if (o === q.right) c = 'right'; else if (o === q.chosen) c = 'wrong'; }
        return `<button type="button" data-opt="${o}" class="${c}" ${q.chosen ? 'disabled' : ''}><span>${lbl(o)}</span><span>${o.split('-').map((n) => toneSvg(+n, 28)).join('')}</span></button>`;
      }).join('')}</div>
      ${q.chosen ? `<div class="reveal-in" style="margin-top:10px">${hanziDisplay(q.w.hz, { sm: true })}<div class="py" style="margin-top:4px">${colorPinyin(q.w.py)}</div><div class="small muted">${esc(q.w.ru)}</div></div>` : ''}
    </div>
    <div class="row actions">
      <button type="button" class="btn soft" id="skip">Пропустить тоны</button>
      ${q.chosen ? `<button type="button" class="btn primary" id="next" style="flex:1">${ls.i < ls.tones.length - 1 ? 'Дальше' : 'К произношению'} ${ico('arrowR')}</button>` : ''}
    </div>`;
  if (!q.chosen) speak(q.w.hz);
  app.querySelectorAll('[data-opt]').forEach((b) => { b.onclick = () => {
    q.chosen = b.dataset.opt; if (q.chosen === q.right) ls.toneRight++;
    S.tones.total++; if (q.chosen === q.right) S.tones.right++; save();
    drawLesson(); speak(q.w.hz);
  }; });
  document.getElementById('skip').onclick = () => { ls.tonesSkipped = true; goStep(STEP.speak); };
  const nx = document.getElementById('next');
  if (nx) nx.onclick = () => { if (ls.i < ls.tones.length - 1) { ls.i++; drawLesson(); } else goStep(STEP.speak); };
}

/* 5. Произношение */
function makeSpeakQs(L, words) {
  const ws = shuffle([...words]).slice(0, 8).map((w) => ({ hz: w.hz, py: w.py, ru: w.ru }));
  const lines = shuffle(L.dlg.filter((x) => [...normHz(x[1])].length <= 12)).slice(0, 4).map((x) => ({ hz: x[1], py: x[2], ru: x[3], line: true }));
  return [...ws, ...lines];
}
function speakAvg() {
  const done = ls.speak.filter((q) => q.best != null);
  return done.length ? Math.round(done.reduce((a, q) => a + q.best, 0) / done.length) : null;
}
function lsSpeak(head) {
  if (!SR) {
    app.innerHTML = `${head}<div class="card empty">
      <div class="empty-badge accent">${ico('mic')}</div>
      <h2>Распознавание речи недоступно</h2>
      <p class="muted">Этот браузер не умеет распознавать речь. Откройте сайт в Chrome (Android) или Safari (iPhone) и разрешите доступ к микрофону.</p>
      <p class="muted small">Распознавание работает через сервис Google/Apple, поэтому нужен интернет (в Китае — с VPN).</p>
    </div>
    <div class="actions"><button type="button" class="btn primary big" id="next">К проверке слов ${ico('arrowR')}</button></div>`;
    document.getElementById('next').onclick = () => { ls.speakSkipped = true; goStep(STEP.quiz); };
    return;
  }
  const q = ls.speak[ls.i];
  const last = ls.i === ls.speak.length - 1;
  app.innerHTML = `${head}
    <div class="card flash">
      <span class="deck-tag">${ls.i + 1} / ${ls.speak.length} · ${q.line ? 'реплика из диалога' : 'слово'}</span>
      ${hanziDisplay(q.hz, { phrase: q.line })}
      <div class="py">${colorPinyin(q.py)}</div>
      <div class="ru">${esc(q.ru)}</div>
      <div class="row center">${playBtn(q.hz)}${slowBtn(q.hz, '')}</div>
      <button type="button" class="btn primary big" id="mic" style="margin-top:8px;max-width:360px">${ico('mic')} ${q.best != null ? 'Ещё раз' : 'Нажмите и скажите'}</button>
      <div id="recres" class="rec-result"></div>
      ${q.best != null ? `<div class="pill ok tnum">Лучший результат: ${q.best}%</div>` : ''}
      ${ls.i === 0 && q.best == null ? '<p class="hint">Послушайте образец, нажмите кнопку и скажите вслух. 80% и выше — отлично. Если распознаётся не то, говорите чуть медленнее и чётче выделяйте тоны.</p>' : ''}
    </div>
    <div class="row actions">
      <button type="button" class="btn soft" id="skip">Пропустить</button>
      <button type="button" class="btn ${q.best != null ? 'primary' : ''}" id="next" style="flex:1">${last ? 'К проверке слов' : q.best != null ? 'Дальше' : 'Следующее'} ${ico('arrowR')}</button>
    </div>`;
  const mic = document.getElementById('mic');
  mic.onclick = () => micCheck(q.hz, document.getElementById('recres'), mic, (pct) => {
    const first = q.best == null;
    q.best = Math.max(q.best || 0, pct);
    if (first || pct >= q.best) {
      mic.innerHTML = `${ico('mic')} Ещё раз`;
      const nx = document.getElementById('next');
      nx.classList.add('primary');
      nx.innerHTML = `${last ? 'К проверке слов' : 'Дальше'} ${ico('arrowR')}`;
    }
  });
  document.getElementById('skip').onclick = () => { ls.speakSkipped = true; goStep(STEP.quiz); };
  document.getElementById('next').onclick = () => { if (!last) { ls.i++; drawLesson(); } else goStep(STEP.quiz); };
}

/* 6. Проверка слов (ввод) */
function lsQuiz(head) {
  if (!ls.quiz.length) return goStep(STEP.hw);
  const w = WORD_BY_ID[ls.quiz[0]];
  const done = ls.state !== 'ask';
  const total = ls.qN;
  app.innerHTML = `${head}
    <div class="progress"><div style="width:${((total - ls.quiz.length) / total) * 100}%"></div></div>
    <div class="card flash">
      <div class="eyebrow">Напишите по-китайски</div>
      <div class="prompt">${esc(w.ru)}</div>
      ${done ? `
        <div class="answer reveal-in ${ls.state === 'right' ? 'ok' : 'bad'}">${ls.state === 'right' ? `${ico('check')} Верно!` : `${ico('book')} Правильный ответ`}</div>
        <div class="reveal-in">${hanziDisplay(w.hz)}</div>
        <div class="py reveal-in">${colorPinyin(w.py)}</div>
        ${ls.lastInput ? answerDiff(ls.lastInput, w) : ''}
        <div class="row center">${playBtn(w.hz)}${slowBtn(w.hz)}</div>
        ${exampleBox(exampleFor(w), 'Пример')}
      ` : `
        <input class="search answer-input" id="ans" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ansPlaceholder()}">
        <div id="fb" class="rec-result bad">${ls.tries ? 'Неверно, попробуйте ещё раз' : ''}</div>
        <div class="check-row"><button type="button" class="btn primary" id="check">Проверить</button><button type="button" class="btn soft" id="giveup">Не помню</button></div>
        <p class="hint">${ansHint()}</p>`}
    </div>
    ${done ? `<div class="actions"><button type="button" class="btn primary big" id="next">Дальше ${ico('arrowR')}</button></div>` : ''}`;
  if (!done) {
    const inp = document.getElementById('ans'); inp.focus();
    const check = () => {
      if (!inp.value.trim()) return;
      if (checkAnswer(inp.value, w) || ALL_WORDS.some((o) => o.ru === w.ru && o !== w && checkAnswer(inp.value, o))) {
        if (!ls.tries && !ls.retried[w.id]) ls.quizRight++;
        ls.state = 'right'; drawLesson();
      } else {
        ls.tries++; ls.lastInput = inp.value.trim();
        ls.errLog.push({ what: 'Слово «' + w.ru + '»', your: ls.lastInput, right: w.hz, py: w.py });
        document.getElementById('fb').innerHTML = wrongMsg(inp.value, w); inp.select();
      }
    };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); check(); } };
    document.getElementById('check').onclick = check;
    document.getElementById('giveup').onclick = () => { ls.tries++; ls.state = 'shown'; drawLesson(); };
  } else {
    speak(w.hz);
    const nx = document.getElementById('next'); nx.focus();
    nx.onclick = () => {
      const id = ls.quiz.shift();
      if (ls.tries) {
        if (!ls.quizWrong.includes(id)) ls.quizWrong.push(id);
        if (!ls.retried[id]) { ls.retried[id] = true; ls.quiz.push(id); }
        if (S.cards[id]) { S.cards[id].due = Math.min(S.cards[id].due, Date.now()); }
        S.mistakes = [id, ...(S.mistakes || []).filter((x) => x !== id)].slice(0, 200); save();
      }
      ls.tries = 0; ls.lastInput = ''; ls.state = 'ask'; drawLesson();
    };
  }
}

/* 7. Домашнее задание — в духе рабочей тетради HSK */
function hzOnly(s) { return [...s].filter((c) => /[一-鿿]/.test(c)); }
function chunkSentence(ex) {
  if (/[A-Za-z0-9]/.test(ex[0])) return null;
  const chars = hzOnly(ex[0]);
  const words = ex[1].replace(/[—–-]/g, ' ').split(/\s+/).map((x) => x.replace(/[.,!?;:"«»()…“”‘’]/g, '')).filter(Boolean);
  const out = []; let pos = 0;
  for (const wd of words) {
    const syl = syllables(wd);
    let n = syl.length + syl.filter((s) => /r$/.test(plain(s)) && plain(s) !== 'er').length;
    if (syl.length && /r$/.test(plain(wd)) && !/r$/.test(plain(syl[syl.length - 1]))) n++;
    if (!n) return null;
    out.push(chars.slice(pos, pos + n).join('')); pos += n;
  }
  if (pos !== chars.length || out.some((x) => !x)) return null;
  return out;
}
function makeHomework(L) {
  const sents = [...L.dlg.map((d) => d.slice(1)), ...L.gram.flatMap((g) => g.ex)].filter((e) => !e[0].includes('…') && hzOnly(e[0]).length > 1);
  const levelSents = COURSE.filter((x) => x.lvl === L.lvl && x !== L).flatMap((x) => x.dlg.map((d) => d.slice(1)));
  const used = new Set();
  const take = (arr, n, fn) => { const out = []; for (const e of shuffle([...arr])) { if (out.length >= n) break; if (used.has(e[0])) continue; const t = fn(e); if (t) { used.add(e[0]); out.push(t); } } return out; };
  const tasks = [];
  tasks.push(...take(L.dlg.map((d) => d.slice(1)), 2, (e) => {
    const others = shuffle(sents.filter((x) => x[2] !== e[2])).slice(0, 2);
    if (others.length < 2) return null;
    return { type: 'listen', ex: e, opts: shuffle([e, ...others]) };
  }));
  const lw = L.ids.map((id) => WORD_BY_ID[id]).filter((w) => !/[…]/.test(w.hz));
  tasks.push(...take(sents, 2, (e) => {
    const ch = chunkSentence(e) || [];
    const w = shuffle(lw.filter((x) => ch.includes(x.hz) || ([...x.hz].length > 1 && e[0].includes(x.hz))))[0];
    if (!w) return null;
    const opts = shuffle([w.hz, ...shuffle(lw.filter((x) => x !== w && !e[0].includes(x.hz))).slice(0, 3).map((x) => x.hz)]);
    if (opts.length < 3) return null;
    return { type: 'gap', ex: e, key: w.hz, text: e[0].replace(w.hz, '＿＿'), opts, title: 'Выберите подходящее слово' };
  }));
  const keys = [...new Set(COURSE.filter((x) => x.lvl <= L.lvl).flatMap((x) => x.gram.map((g) => g.k)).filter(Boolean))];
  L.gram.filter((g) => g.k).forEach((g) => {
    tasks.push(...take(g.ex, 1, (e) => {
      if (!e[0].includes(g.k)) return null;
      const opts = shuffle([g.k, ...shuffle(keys.filter((k) => k !== g.k && !e[0].includes(k) && !g.k.includes(k) && !k.includes(g.k))).slice(0, 3)]);
      return { type: 'gap', ex: e, key: g.k, text: e[0].replace(g.k, '＿＿'), opts, title: `Грамматика: ${g.t}` };
    }));
  });
  tasks.push(...take(sents, 2, (e) => {
    const ch = chunkSentence(e);
    if (!ch || ch.length < 3 || ch.length > 9) return null;
    return { type: 'order', ex: e, chunks: ch, picked: [] };
  }));
  tasks.push(...take(sents, 1, (e) => {
    const others = shuffle([...sents, ...levelSents].filter((x) => x[0] !== e[0])).slice(0, 2);
    return { type: 'pick', ex: e, opts: shuffle([e, ...others]) };
  }));
  return tasks;
}
function lsHomework(head) {
  const t = ls.hw[ls.i];
  if (!t) return goStep(STEP.done);
  const answered = ls.hwState !== null;
  const pct = Math.round((ls.i / Math.max(1, ls.hw.length)) * 100);
  let body = '';
  if (t.type === 'order') {
    if (!t.pool) t.pool = shuffle(t.chunks.map((c, i) => ({ c, i })));
    body = `<div class="eyebrow">Порядок слов</div>
      <div style="font-size:17px;font-weight:620;margin:6px 0 4px">«${esc(t.ex[2])}»</div>
      <div class="build">${t.picked.map((p, j) => `<button type="button" class="tok on ${answered && !ls.hwState ? (p.c === t.chunks[j] ? 'right' : 'wrong') : ''}" data-un="${j}" ${answered ? 'disabled' : ''}>${esc(p.c)}</button>`).join('') || '<span class="muted small">Нажимайте на слова ниже, чтобы собрать фразу</span>'}</div>
      <div class="build pool">${t.pool.map((p, j) => t.picked.includes(p) ? '' : `<button type="button" class="tok" data-pk="${j}" ${answered ? 'disabled' : ''}>${esc(p.c)}</button>`).join('')}</div>`;
  } else if (t.type === 'gap') {
    const gapHtml = esc(t.text).replace(/＿＿/, `<span class="gap-blank">${answered ? esc(t.key) : '&nbsp;'}</span>`);
    body = `<div class="eyebrow">${esc(t.title)}</div>
      <div class="hz gap-sent">${gapHtml}</div>
      <div class="muted small" style="text-align:center;margin-bottom:14px">${esc(t.ex[2])}</div>
      <div class="tones-opts">${t.opts.map((o) => `<button type="button" class="hz ${answered ? (o === t.key ? 'right' : o === t.chosen ? 'wrong' : '') : ''}" data-gap="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  } else if (t.type === 'listen') {
    body = `<div class="eyebrow" style="text-align:center">Аудирование</div>
      <div class="muted small" style="text-align:center;margin-top:4px">Послушайте фразу и выберите перевод</div>
      <div class="row center" style="margin:14px 0 16px">${playBtn(t.ex[0], 'big')}${slowBtn(t.ex[0])}</div>
      <div class="pick-opts">${t.opts.map((o, j) => `<button type="button" class="${answered ? (o === t.ex ? 'right' : j === t.chosen ? 'wrong' : '') : ''}" style="font-size:15.5px;font-weight:520" data-pick="${j}" ${answered ? 'disabled' : ''}>${esc(o[2])}</button>`).join('')}</div>`;
  } else {
    body = `<div class="eyebrow">Перевод</div>
      <div style="font-size:21px;font-weight:700;letter-spacing:-0.02em;margin:8px 0 14px">${esc(t.ex[2])}</div>
      <div class="pick-opts">${t.opts.map((o, j) => `<button type="button" class="hz ${answered ? (o === t.ex ? 'right' : j === t.chosen ? 'wrong' : '') : ''}" data-pick="${j}" ${answered ? 'disabled' : ''}>${esc(o[0])}</button>`).join('')}</div>`;
  }
  const solution = answered ? `<div class="example reveal-in" style="margin-top:16px">
    <div style="margin-bottom:8px"><span class="answer ${ls.hwState ? 'ok' : 'err'}">${ls.hwState ? `${ico('check')} Верно!` : `${ico('x')} Правильно так`}</span>${!ls.hwState && t.type === 'order' ? ' <span class="small muted">Красным — слова не на своём месте</span>' : ''}</div>
    <div class="row" style="gap:12px;flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="hz" style="font-size:21px">${esc(t.ex[0])}</div><div class="py small">${colorPinyin(t.ex[1])}</div><div class="small muted">${esc(t.ex[2])}</div></div>${playBtn(t.ex[0])}</div>
  </div>` : '';
  app.innerHTML = `${head}
    <div class="row between" style="margin-bottom:6px"><span class="muted small">Задание</span><span class="muted small tnum">${ls.i + 1} из ${ls.hw.length}</span></div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="card">${body}${solution}</div>
    <div class="row actions">${answered ? `<button type="button" class="btn primary big" id="next">Дальше ${ico('arrowR')}</button>`
      : t.type === 'order' ? `<button type="button" class="btn soft" id="reset">Сбросить</button><button type="button" class="btn primary" id="checkOrder" style="flex:1" ${t.picked.length === t.chunks.length ? '' : 'disabled'}>Проверить</button>` : ''}</div>`;
  if (t.type === 'listen' && !answered && !t.played) { t.played = true; speak(t.ex[0]); }
  const finish = (ok, your) => {
    ls.hwState = ok; if (ok) ls.hwRight++;
    else ls.hwFailed.push(cleanTask(t));
    if (!ok) ls.errLog.push({ what: { order: 'Порядок слов', gap: 'Пропуск', listen: 'Аудирование', pick: 'Перевод' }[t.type], your, right: t.type === 'listen' ? t.ex[2] : t.ex[0], py: t.type === 'listen' ? '' : t.ex[1], ru: t.type === 'listen' ? t.ex[0] : '', diff: t.type === 'gap', toks: t.type === 'order' ? t.picked.map((p) => p.c) : null, chunks: t.chunks });
    drawLesson(); speak(t.ex[0]);
  };
  app.querySelectorAll('[data-pk]').forEach((b) => { b.onclick = () => { t.picked.push(t.pool[+b.dataset.pk]); drawLesson(); }; });
  app.querySelectorAll('[data-un]').forEach((b) => { b.onclick = () => { t.picked.splice(+b.dataset.un, 1); drawLesson(); }; });
  const rs = document.getElementById('reset'); if (rs) rs.onclick = () => { t.picked = []; drawLesson(); };
  const co = document.getElementById('checkOrder'); if (co) co.onclick = () => finish(t.picked.map((p) => p.c).join('') === t.chunks.join(''), t.picked.map((p) => p.c).join(''));
  app.querySelectorAll('[data-gap]').forEach((b) => { b.onclick = () => { t.chosen = b.dataset.gap; finish(t.chosen === t.key, t.text.replace(/_+|＿+|（\s*）/, t.chosen)); }; });
  app.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => { t.chosen = +b.dataset.pick; finish(t.opts[t.chosen] === t.ex, t.type === 'listen' ? t.opts[t.chosen][2] : t.opts[t.chosen][0]); }; });
  const nx = document.getElementById('next'); if (nx) nx.onclick = () => { ls.hwState = null; ls.i++; drawLesson(); };
}

/* 8. Итог */
function errRow(e) {
  const hz = e.diff !== false && /[一-鿿]/.test(e.your) && /[一-鿿]/.test(e.right);
  if (e.toks) return `<div class="err-row"><div class="small muted">${esc(e.what)} · красным — не на своём месте</div>
    <div>Ваш ответ: <span class="hz diff">${e.toks.map((c, j) => c === e.chunks[j] ? esc(c) : `<mark class="x" style="text-decoration:none">${esc(c)}</mark>`).join(' ')}</span></div>
    <div>Правильно: <span class="hz diff">${e.chunks.map(esc).join(' ')}</span> <span class="py small">${colorPinyin(e.py)}</span></div></div>`;
  const d = hz ? charDiff(e.your, e.right) : null;
  return `<div class="err-row"><div class="small muted">${esc(e.what)}</div>
    <div>Ваш ответ: <span class="${hz ? 'hz ' : ''}diff">${hz ? d.a : `<mark class="x">${esc(e.your)}</mark>`}</span></div>
    <div>Правильно: <span class="${hz ? 'hz ' : ''}diff">${hz ? d.t : esc(e.right)}</span>${e.py ? ` <span class="py small">${colorPinyin(e.py)}</span>` : ''}${e.ru ? ` <span class="hz small">${esc(e.ru)}</span>` : ''}</div></div>`;
}
function lsDone(head) {
  const f = ls.fix;
  const qR = f ? f.qa + ls.quizRight : ls.quizRight, qT = f ? f.qb : ls.words.length;
  const hR = f ? f.ha + ls.hwRight : ls.hwRight, hT = f ? f.hb : ls.hw.length;
  const score = Math.round(((qR / (qT || 1)) * 0.5 + (hR / (hT || 1)) * 0.5) * 100);
  if (!ls.saved) {
    S.course = S.course || {};
    const prev = S.course[ls.L.key];
    const better = !prev || score >= prev.score;
    const rec = better ? { date: todayKey(), score, quiz: `${qR}/${qT}`, hw: `${hR}/${hT}` } : { ...prev };
    if (better) rec.fix = { quiz: [...ls.quizWrong], hw: ls.hwFailed };
    const sp = speakAvg(); rec.speak = sp != null ? Math.max(sp, (prev && prev.speak) || 0) : (prev ? prev.speak : undefined);
    S.course[ls.L.key] = rec;
    save(); ls.saved = true;
  }
  const gaps = lessonGaps(ls.L);
  const wrong = ls.quizWrong.map((id) => WORD_BY_ID[id]);
  const next = course()[ls.L.n];
  app.innerHTML = `${head}
    <div class="card empty">
      <div class="empty-badge ${score >= 80 ? '' : 'accent'}">${ico(score >= 80 ? 'trophy' : score >= 50 ? 'checkCircle' : 'spark')}</div>
      <h2 class="tnum">${lessonName(ls.L)} ${f ? 'доделан' : 'пройден'} — ${score}%</h2>
      <div class="row center" style="gap:6px;margin:4px 0 8px">
        <span class="pill tnum">Слова: ${qR}/${qT}</span>
        <span class="pill tnum">Домашка: ${hR}/${hT}</span>
        ${f || ls.tonesSkipped ? '' : `<span class="pill tnum">Тоны: ${ls.toneRight}/${ls.tones.length}</span>`}
        ${speakAvg() != null ? `<span class="pill ok tnum">Речь: ${speakAvg()}%</span>` : ''}
      </div>
      ${ls.errLog.length ? `<details class="gram err-log" open><summary>Где были ошибки (${ls.errLog.length})</summary><div class="inner">${ls.errLog.map(errRow).join('')}</div></details>` : ''}
      ${wrong.length ? `<p class="muted small">Повторите: ${wrong.map((w) => `<span class="hz">${esc(w.hz)}</span> (${esc(w.ru)})`).join(', ')}. Эти слова придут в карточки раньше.</p>` : ''}
      <p class="muted small">Слова урока добавлены в карточки — завтра загляните в «Карточки», чтобы их повторить. Перед следующим уроком перечитайте диалог вслух.</p>
      <div class="row center" style="margin-top:10px">
        ${gaps ? `<a class="btn primary" href="#/lessons/f${ls.L.n}">${ico('wrench')} Доделать ошибки (${gapsLabel(gaps)})</a>` : ''}
        <button type="button" class="btn soft" id="redo">Пройти ещё раз</button>
        ${next ? `<a class="btn primary" href="#/lessons/${next.n}">Следующий урок ${ico('arrowR')}</a>` : ''}
      </div>
    </div>`;
  document.getElementById('redo').onclick = () => { startLesson(ls.L.n); router(); };
}
document.addEventListener('keydown', (e) => {
  if (location.hash !== '#/lessons/go' || !ls || e.key !== 'Enter' || e.isComposing || e.target.matches('input,button,select,textarea')) return;
  const nx = document.getElementById('next'); if (nx) { e.preventDefault(); nx.click(); }
});
