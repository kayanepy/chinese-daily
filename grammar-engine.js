'use strict';
// Движок глубоких упражнений по грамматике, интервального повторения (SRS) и разбора ошибок.
// Зависит от глобальных данных/функций из data.js, course-hsk*.js, lessons.js, app.js (вызывается после загрузки).

/* ================= Матрица похожих конструкций (умные дистракторы) ================= */
const GRAM_CONFUSE = [
  ['不', '没', '没有', '别', '不是', '从来', '并'],
  ['了', '过', '着', '的', '得', '地', '完', '好', '起来', '出来', '回来'],
  ['会', '能', '可以', '想', '要', '可能', '敢', '值得'],
  ['什么', '怎么', '怎么样', '谁', '哪儿', '几', '多', '是不是', '是否', '难道', '到底', '究竟'],
  ['吗', '呢', '吧', '好吗', '什么的'],
  ['很', '真', '太', '最', '挺', '极了', '有点儿', '差不多', '左右', '大概', '尤其', '越来越', '越'],
  ['已经', '正在', '刚', '刚才', '就', '才', '先', '再', '又', '还', '接着', '往往', '偶尔', '仍然', '本来', '原来', '竟然', '正好', '来不及'],
  ['在', '从', '离', '往', '对', '对于', '关于', '和', '把', '被', '比', '让', '使', '由', '通过', '按照', '随着', '为了', '以', '连'],
  ['因为', '所以', '由于', '因此', '于是', '既然', '虽然', '但是', '可是', '不过', '却', '然而', '尽管', '即使', '如果', '要是', '只要', '只有', '不管', '无论', '否则'],
  ['不仅', '而且', '并且', '既', '一边', '除了', '除此以外', '另外', '同时', '再说', '甚至', '还是', '或者', '首先', '结果', '相反'],
  ['比', '一样', '有', '没有', '是', '倍'],
  ['前', '后', '上', '下', '的时候', '次', '趟', '个', '第', '每', '都', '差', '一下'],
  ['以为', '看来', '肯定', '估计', '恐怕', '确实', '实际', '来说', '可不是', '总的来说', '比如', '其中', '在于', '受不了', '千万', '倒'],
];

/* Парные конструкции: [часть1, часть2, уровень, подпись, правдоподобная ошибка для части2/части1] */
const GRAM_PAIRS = [
  { a: '因为', b: '所以', lvl: 2, wrongB: '但是', why: 'После 因为 («потому что») идёт 所以 («поэтому»), а не 但是 («но»).' },
  { a: '虽然', b: '但是', lvl: 2, wrongB: '所以', why: 'После 虽然 («хотя») идёт 但是 («но»), а не 所以 («поэтому»).' },
  { a: '虽然', b: '可是', lvl: 3, wrongB: '所以', why: 'После 虽然 («хотя») идёт 可是/但是 («но»), а не 所以.' },
  { a: '尽管', b: '但是', lvl: 4, wrongB: '所以', why: 'После 尽管 («несмотря на») нужно противительное 但是/却, а не 所以.' },
  { a: '尽管', b: '却', lvl: 4, wrongB: '所以', why: 'После 尽管 («несмотря на») ставится 却/但是, а не 所以.' },
  { a: '如果', b: '就', lvl: 3, wrongB: '但是', why: 'В условии 如果…就… («если…, то…») вторую часть связывает 就, а не 但是.' },
  { a: '要是', b: '就', lvl: 4, wrongB: '但是', why: 'В условии 要是…就… («если…, то…») нужна связка 就, а не 但是.' },
  { a: '只要', b: '就', lvl: 3, wrongB: '才', why: 'Достаточное условие: 只要…就… («стоит только…, как…»); 才 идёт только с 只有.' },
  { a: '只有', b: '才', lvl: 3, wrongB: '就', why: 'Необходимое условие: 只有…才… («только если…, тогда…»); 就 здесь неверно.' },
  { a: '不仅', b: '而且', lvl: 4, wrongB: '但是', why: 'Градация 不仅…而且… («не только…, но и…») усиливает мысль — 但是 здесь ломает смысл.' },
  { a: '不仅', b: '还', lvl: 4, wrongB: '但是', why: 'Конструкция 不仅…还… («не только…, но ещё и…») требует 还/也/而且, а не 但是.' },
  { a: '不仅', b: '也', lvl: 4, wrongB: '但是', why: 'Конструкция 不仅…也… («не только…, но и…») требует 也/还/而且, а не 但是.' },
  { a: '不但', b: '而且', lvl: 3, wrongB: '但是', why: 'После 不但 («не только») используется 而且/也/还, а не 但是.' },
  { a: '一边', b: '一边', lvl: 3, wrongB: '但是', why: 'Два одновременных действия передаются парным 一边…一边…' },
  { a: '越', b: '越', lvl: 3, wrongB: '很', why: '«Чем…, тем…» — всегда парное 越…越… (второе 越 нельзя заменить на 很).' },
  { a: '先', b: '再', lvl: 3, wrongB: '但是', why: 'Последовательность действий: 先…再… («сначала…, потом…»).' },
  { a: '除了', b: '以外', lvl: 3, wrongA: '因为', why: 'Рамка «кроме…» строится как 除了…以外, а не 因为…以外.' },
  { a: '既', b: '又', lvl: 4, wrongB: '但是', why: 'Два одновременных качества: 既…又… («и…, и…»), а не 既…但是…' },
  { a: '不管', b: '都', lvl: 4, wrongB: '但是', why: '«Независимо от…»: 不管…都… требует 都 (или 也), а не 但是.' },
  { a: '无论', b: '都', lvl: 4, wrongB: '但是', why: '«Как бы ни…»: 无论…都… требует 都 (или 也), а не 但是.' },
  { a: '连', b: '都', lvl: 4, wrongA: '因为', why: 'Усиление «даже…»: 连…都/也…, а не 因为…都…' },
  { a: '连', b: '也', lvl: 4, wrongA: '因为', why: 'Усиление «даже…»: 连…也/都…, а не 因为…也…' },
  { a: '既然', b: '就', lvl: 4, wrongB: '但是', why: '«Раз уж…, то…»: 既然…就…, а не 既然…但是…' },
  { a: '即使', b: '也', lvl: 4, wrongB: '所以', why: '«Даже если…, всё равно…»: 即使…也…, а не 即使…所以…' },
  { a: '对', b: '感兴趣', lvl: 3, wrongA: '在', why: '«Интересоваться чем-то» — 对……感兴趣 (с предлогом 对, а не 在).' },
  { a: '对', b: '来说', lvl: 4, wrongA: '在', why: '«Для кого-то / с точки зрения…» — 对……来说 (предлог 对, а не 在).' },
  { a: '从', b: '到', lvl: 2, wrongA: '离', why: 'Отрезок «от… до…» — 从……到……, а не 离……到……' },
];

/* Заведомо несовместимые замены для генерации упражнения «Найди ошибку» (нулевой риск ложной ошибки) */
const STRICT_WRONG = {
  把: ['被', 'Конструкция 把 выносит объект вперёд (актив), а 被 означает пассив («был подвергнут действию»).'],
  被: ['把', 'Для пассивного залога («кем-то сделано») нужен предлог 被, а не 把.'],
  离: ['从', 'Расстояние до места («далеко/близко от») передаётся через 离, а не 从.'],
  往: ['离', 'Направление движения («вперёд / налево») задаётся через 往, а не 离.'],
  因为: ['虽然', 'Причина вводится через 因为 («потому что»), а 虽然 означает уступку («хотя»).'],
  虽然: ['因为', 'Уступка вводится через 虽然 («хотя»), а 因为 означает причину («потому что»).'],
  尽管: ['因为', 'Несмотря на (уступка) — 尽管, а не 因为 («потому что»).'],
  即使: ['因为', 'Гипотетическая уступка («даже если») — 即使, а не 因为.'],
  如果: ['虽然', 'Условие («если») — 如果, а 虽然 («хотя») меняет логику на противоположную.'],
  要是: ['虽然', 'Условие («если») — 要是, а не 虽然 («хотя»).'],
  只要: ['虽然', 'Достаточное условие («стоит только») — 只要, а не 虽然.'],
  只有: ['虽然', 'Необходимое условие («только если») — 只有, а не 虽然.'],
  不仅: ['虽然', 'Усиление («не только…») — 不仅, а не 虽然 («хотя»).'],
  既然: ['虽然', '«Раз уж…» (причина-предпосылка) — 既然, а не 虽然.'],
  无论: ['因为', '«Независимо от…» — 无论, а не 因为.'],
  不管: ['因为', '«Неважно, …» — 不管, а не 因为.'],
  因此: ['但是', 'Следствие («поэтому») — 因此, а не противительное 但是.'],
  于是: ['虽然', 'Последовательный результат («и тогда») — 于是, а не 虽然.'],
  否则: ['因为', '«Иначе / в противном случае» — 否则, а не 因为.'],
  然而: ['所以', 'Противопоставление («однако») — 然而, а не следствие 所以.'],
  可是: ['所以', 'Противопоставление («но») — 可是, а не 所以 («поэтому»).'],
  不过: ['所以', 'Оговорка («однако / но») — 不过, а не 所以.'],
  却: ['所以', 'Наречие противопоставления 却 («тем не менее») ставится перед глаголом; 所以 здесь грамматически неверно.'],
  由于: ['虽然', 'Причина («вследствие / из-за того что») — 由于, а не 虽然.'],
  除了: ['因为', '«Кроме…» — 除了, а не 因为.'],
  按照: ['为了', '«Согласно / по (правилу)» — 按照, а не 为了 («ради»).'],
  随着: ['因为', '«По мере того как / с развитием» — 随着, а не 因为.'],
  通过: ['虽然', '«Через / посредством» — 通过, а не 虽然.'],
  对于: ['因为', '«Что касается / в отношении» — 对于, а не 因为.'],
  关于: ['为了', '«Относительно / насчёт темы» — 关于, а не 为了.'],
  为了: ['虽然', 'Цель («ради / чтобы») — 为了, а не 虽然.'],
  千万: ['已经', 'Настоятельное предупреждение («обязательно / ни в коем случае») — 千万, а не 已经 («уже»).'],
  难道: ['因为', 'Риторический вопрос («неужели?») вводится словом 难道, а не 因为.'],
  甚至: ['虽然', 'Усиление («даже») — 甚至, а не 虽然.'],
  另外: ['虽然', 'Добавление («кроме того / другой») — 另外, а не 虽然.'],
  首先: ['但是', '«Во-первых / прежде всего» — 首先, а не 但是.'],
  结果: ['虽然', '«В результате / в итоге» — 结果, а не 虽然.'],
  比如: ['虽然', '«Например» — 比如, а не 虽然.'],
  竟然: ['因为', 'Неожиданность («оказывается / даже!») — 竟然, а не 因为.'],
  倍: ['次', '«В N раз больше» — это счётное слово 倍, а 次 означает «раз (повтор действия)».'],
  趟: ['岁', 'Поездка туда-обратно считается словом 趟, а 岁 — это возраст («лет»).'],
};

const SAFE_ADJS = '好|忙|大|小|多|少|冷|热|贵|便宜|高|快|慢|累|饿|近|远|漂亮|高兴|开心|容易|难|好吃|好看|聪明|热情|认真|仔细|重要|方便|舒服|干净|安静|新鲜|流行|丰富|清楚|严格|紧张|满意|长|短|胖|瘦|帅|热心';
const SAFE_ADJ_RE = new RegExp(`^(我|你|他|她|它|我们|你们|他们|这[个件些]|那[个件些]|天气|今天|房间|菜|工作|汉语|衣服|房子|电影|苹果)很(${SAFE_ADJS})([。！]?)$`);
const PLACE_RE = /^(我|你|他|她|我们|你们|他们|妈妈|爸爸|老师|学生|大家)(在(?:家|学校|公司|医院|饭店|商店|机场|车站|中国|北京|上海|这儿|那儿|房间|教室|图书馆|办公室|超市|外面|里面|路上|网上|公园|银行))([\u4e00-\u9fff]{2,5})([。！]?)$/;
const TIME_RE = /^(我|你|他|她|我们|你们|他们)(明天|今天|昨天|晚上|上午|下午|中午|周末|明年|下个月)([\u4e00-\u9fff]{2,6})([。？!]?)$/;

/* Категории грамматики для сквозного повторения */
const GRAM_CATS = [
  { id: 'particles', name: 'Частицы (了, 过, 着, 的/得/地)' },
  { id: 'negation', name: 'Отрицание (不, 没, 别, 从来)' },
  { id: 'questions', name: 'Вопросы (吗, 呢, 什么, 怎么, 是不是)' },
  { id: 'conj', name: 'Союзы и сложные предложения' },
  { id: 'prep', name: 'Предлоги и порядок слов (把, 被, 比, 在, 对)' },
  { id: 'modals', name: 'Модальные и степень (会/能/要, 很/太/有点儿)' },
  { id: 'adverbs', name: 'Время и наречия (就/才, 又/再, 刚/已经)' },
];

function classifyGram(g) {
  const k = g.k || '', t = g.t || '';
  if (['了', '过', '着', '的', '得', '完', '好', '起来', '出来', '回来', '起', '上', '下'].includes(k) || /результат|направлен|удвоение|частиц|комплемент/i.test(t)) return 'particles';
  if (['不', '没', '没有', '别', '不是', '从来', '并', '千万'].includes(k) || /отрицан|запрет/i.test(t)) return 'negation';
  if (['吗', '呢', '吧', '什么', '谁', '哪儿', '几', '多', '怎么', '怎么样', '是不是', '好吗', '是否', '难道', '到底', '究竟'].includes(k) || /вопрос|риторич/i.test(t)) return 'questions';
  if (['因为', '所以', '虽然', '但是', '如果', '只要', '只有', '不仅', '即使', '尽管', '却', '而', '不管', '无论', '否则', '然而', '于是', '既然', '要是', '既', '因此', '可是', '不过', '由于', '同时', '并且', '另外', '再说', '甚至', '还是', '一边', '先', '除了', '除此以外', '首先', '结果', '相反', '接着', '连'].includes(k)) return 'conj';
  if (['在', '从', '离', '往', '对', '对于', '关于', '把', '被', '比', '让', '使', '由', '通过', '按照', '随着', '为了', '以', '和', '一样', '倍', '感兴趣', '来说', '前', '后', '的时候', '在于', '叫作'].includes(k) || /порядок|время ставится|место|сравнен|предлог/i.test(t)) return 'prep';
  if (['会', '能', '想', '要', '可能', '敢', '值得', '很', '真', '太', '最', '挺', '极了', '有点儿', '越来越', '越', '够', '受不了', '是', '有'].includes(k)) return 'modals';
  return 'adverbs';
}

/* ================= Индекс всех тем грамматики курса ================= */
let _gramTopics = null;
let _gramById = null;
function gramTopics() {
  if (_gramTopics) return _gramTopics;
  const list = [];
  course().forEach((L) => {
    L.gram.forEach((g, idx) => {
      const id = `${L.key}:${idx}`;
      // Базовый пул примеров темы: собственные примеры + реплики диалога этого урока с g.k
      const own = g.ex.filter((e) => e && e[0] && !e[0].includes('…') && hzOnly(e[0]).length >= 2);
      const seen = new Set(own.map((e) => e[0]));
      const extra = [];
      if (g.k && g.k.length >= 1) {
        L.dlg.map((d) => d.slice(1)).forEach((e) => {
          if (!seen.has(e[0]) && !e[0].includes('…') && e[0].includes(g.k) && hzOnly(e[0]).length >= 3) {
            seen.add(e[0]); extra.push(e);
          }
        });
      }
      // Добираем до 3 свежих примеров из корпуса для 2+ символьных и однозначных 1-символьных конструкций
      const UNAMBIG_1 = new Set(['把', '被', '比', '离', '往', '别', '越', '却', '既', '连', '每', '刚', '才', '让', '最', '太']);
      if (g.k && (g.k.length >= 2 || UNAMBIG_1.has(g.k)) && own.length + extra.length < 5 && typeof EX_CORPUS !== 'undefined') {
        const more = EX_CORPUS.filter((e) => !seen.has(e[0]) && !e[0].includes('…') && e[0].includes(g.k) && hzOnly(e[0]).length >= 4 && hzOnly(e[0]).length <= 16);
        more.sort((a, b) => a[0].length - b[0].length).slice(0, 4).forEach((e) => { seen.add(e[0]); extra.push(e); });
      }
      list.push({
        id, lvl: L.lvl, lesson: L, lessonN: L.n, lessonKey: L.key,
        t: g.t, k: g.k || '', x: g.x, ex: g.ex,
        pool: [...own, ...extra],
        cat: classifyGram(g),
      });
    });
  });
  _gramTopics = list;
  _gramById = Object.fromEntries(list.map((g) => [g.id, g]));
  return _gramTopics;
}
function gramById(id) { gramTopics(); return _gramById[id]; }

/* ================= Интервальное повторение грамматики (SRS) ================= */
function ensureLessonGramInSRS(L) {
  if (!S.gram) S.gram = {};
  const d = new Date(); d.setHours(4, 0, 0, 0);
  const tomorrow = d.getTime() + DAY;
  gramTopics().filter((g) => g.lessonKey === L.key).forEach((g) => {
    if (!S.gram[g.id]) {
      S.gram[g.id] = { iv: 1, ef: 2.5, reps: 1, lapses: 0, due: tomorrow, added: todayKey(), last: todayKey() };
    }
  });
}
function dueGram() {
  if (!S.gram) return [];
  const now = Date.now();
  return gramTopics().filter((g) => S.gram[g.id] && S.gram[g.id].due <= now);
}
function startedGram() {
  if (!S.gram) return [];
  const doneKeys = new Set(Object.keys(S.course || {}));
  return gramTopics().filter((g) => S.gram[g.id] || doneKeys.has(g.lessonKey));
}
function gradeGram(id, g) { // g: 0 снова, 1 трудно, 2 хорошо, 3 легко
  if (!S.gram) S.gram = {};
  const c = S.gram[id] || { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: 0 };
  if (g === 0) {
    c.reps = 0; c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2); c.iv = 0;
    c.due = Date.now() + 10 * 60 * 1000;
  } else {
    if (g === 1) { c.iv = c.reps === 0 ? 1 : Math.max(1, c.iv * 1.2); c.ef = Math.max(1.3, c.ef - 0.15); }
    if (g === 2) { c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.iv * c.ef; }
    if (g === 3) { c.iv = c.reps === 0 ? 4 : c.reps === 1 ? 6 : c.iv * c.ef * 1.3; c.ef += 0.15; }
    c.iv = Math.round(c.iv * 10) / 10;
    c.reps++;
    const d = new Date(); d.setHours(4, 0, 0, 0);
    c.due = d.getTime() + Math.round(c.iv) * DAY;
  }
  if (!c.added) c.added = todayKey();
  c.last = todayKey();
  S.gram[id] = c;
  const t = today(); t.rev++;
  save();
  updateSideBadge();
}
function recordGramResult(gId, ok) {
  if (!gId) return;
  if (!ok) {
    S.gramMistakes = [gId, ...(S.gramMistakes || []).filter((x) => x !== gId)].slice(0, 60);
    if (S.gram && S.gram[gId]) S.gram[gId].due = Math.min(S.gram[gId].due, Date.now());
  } else if (S.gramMistakes) {
    S.gramMistakes = S.gramMistakes.filter((x) => x !== gId);
  }
  save();
}

/* ================= Вспомогательные функции генерации ================= */
const INTERCHANGEABLE = [
  ['很', '真', '太', '非常', '挺', '有点儿', '最', '特别', '比较', '十分', '极了', '更', '越来越', '尤其', '左右', '大概', '差不多'],
  ['会', '能', '可以', '要', '想', '应该', '敢', '可能', '得', '值得', '愿意'],
  ['还', '再', '又', '也', '仍然', '往往', '偶尔'],
  ['就', '才', '刚', '刚才', '已经', '正在', '先', '接着', '本来', '原来'],
  ['吗', '吧', '呢', '好吗', '啊', '什么的'],
  ['如果', '要是', '只要', '只有', '假如', '无论', '不管', '即使'],
  ['不', '没', '没有', '别', '不是', '从来', '并'],
  ['往', '向', '朝', '对', '离', '在', '从', '到', '对于', '关于', '和', '跟', '给', '为了', '通过', '随着', '按照', '以', '由', '使', '让', '被', '把', '比'],
  ['因为', '由于', '所以', '于是', '虽然', '尽管', '但是', '可是', '不过', '然而', '而且', '或者', '还是'],
  ['什么', '哪儿', '谁', '几', '多少', '怎么', '怎么样', '多', '究竟', '到底', '是不是', '是否', '难道'],
  ['完', '好', '过', '了', '着', '起来', '出来', '回来', '得', '地', '的'],
  ['一下', '次', '趟', '遍', '下', '上', '个', '每', '第', '前', '的时候', '都'],
  ['是', '有', '比', '一样', '倍'],
];
function confusableKeys(key, maxLvl, sentence) {
  const out = [];
  const add = (k) => {
    if (!k || k === key || out.includes(k)) return;
    if (sentence && sentence.includes(k)) return;
    if (key.includes(k) || k.includes(key)) return;
    out.push(k);
  };
  // Слова из одной группы путаницы часто ОБА подходят по смыслу (很/真/太, 会/能/可以, 就/才…),
  // из-за чего верный ответ засчитывался как ошибка. Поэтому берём только явно другие по функции конструкции.
  const near = new Set();
  [...GRAM_CONFUSE, ...INTERCHANGEABLE].forEach((grp) => { if (grp.includes(key)) grp.forEach((x) => near.add(x)); });
  const add0 = add;
  const addFar = (k) => { if (!near.has(k)) add0(k); };
  {
    const lvlKeys = [...new Set(COURSE.filter((x) => x.lvl <= Math.max(1, maxLvl)).flatMap((x) => x.gram.map((g) => g.k)).filter(Boolean))];
    const sameLen = shuffle(lvlKeys.filter((k) => k.length === key.length));
    const rest = shuffle(lvlKeys.filter((k) => k.length !== key.length));
    [...sameLen, ...rest].forEach(addFar);
  }
  return out.slice(0, 3);
}

function findPairIn(sent, maxLvl) {
  for (const p of GRAM_PAIRS) {
    if (p.lvl > (maxLvl || 4) + 1) continue;
    if (p.a === '越' && p.b === '越' && sent.includes('越来越')) continue;
    const i = sent.indexOf(p.a);
    if (i < 0) continue;
    const j = sent.indexOf(p.b, i + p.a.length);
    if (j > i) return { pair: p, i, j };
  }
  return null;
}

/* Детерминированная генерация грамматически ошибочной фразы для «Найди ошибку» */
function makeGramTrap(ex, topic) {
  const s = ex[0];
  const k = topic ? topic.k : '';
  const lvl = topic ? topic.lvl : 4;
  // 1) Парные конструкции
  const pf = findPairIn(s, lvl);
  if (pf) {
    const { pair, i, j } = pf;
    if (pair.wrongB) {
      const bad = s.slice(0, j) + pair.wrongB + s.slice(j + pair.b.length);
      if (bad !== s) return { bad, why: pair.why };
    } else if (pair.wrongA) {
      const bad = s.slice(0, i) + pair.wrongA + s.slice(i + pair.a.length);
      if (bad !== s) return { bad, why: pair.why };
    }
  }
  // 2) Вопрос с вопросительным словом или 是不是 + лишняя 吗
  if (s.endsWith('？') && !s.includes('吗')) {
    const lastClause = s.split(/[，。？！]/).filter(Boolean).pop() || s;
    if (/(什么|谁|哪儿|哪里|怎么|怎么样|多少|几)/.test(lastClause)) {
      return { bad: s.slice(0, -1) + '吗？', why: 'С вопросительными словами (什么, 谁, 哪儿, 怎么, 几…) частица 吗 не ставится.' };
    }
    if (lastClause.includes('是不是')) {
      return { bad: s.slice(0, -1) + '吗？', why: 'В вопросе формата «A-не-A» (是不是…) частица 吗 в конце не ставится.' };
    }
  }
  // 3) 没有 → 不有
  if (s.includes('没有') && !s.includes('不有')) {
    return { bad: s.replace('没有', '不有'), why: 'Глагол 有 отрицается только через 没 (没有) — сказать 不有 нельзя.' };
  }
  // 4) 很 + прилагательное → 是 + прилагательное (калька с русского)
  const mAdj = s.match(SAFE_ADJ_RE);
  if (mAdj) {
    return { bad: `${mAdj[1]}是${mAdj[2]}${mAdj[3]}`, why: 'С прилагательными связка 是 не нужна — используется 很 (или другое наречие степени).' };
  }
  // 5) Место 在… переносится в конец предложения
  const mPl = s.match(PLACE_RE);
  if (mPl && !mPl[3].includes('在') && !mPl[3].includes('的')) {
    return { bad: `${mPl[1]}${mPl[3]}${mPl[2]}${mPl[4]}`, why: 'Место действия (在…) в китайском ставится перед глаголом, а не в конце фразы.' };
  }
  // 6) Время переносится в конец предложения
  const mTm = s.match(TIME_RE);
  if (mTm) {
    return { bad: `${mTm[1]}${mTm[3]}${mTm[2]}${mTm[4]}`, why: 'Время действия ставится перед глаголом (или в начале предложения), но не в конце.' };
  }
  // 7) 还是 vs 或者
  if (s.endsWith('？') && s.includes('还是') && !s.includes('或者')) {
    return { bad: s.replace('还是', '或者'), why: 'В вопросах «или» — это 还是, а 或者 используется только в утвердительных предложениях.' };
  }
  if (s.endsWith('。') && s.includes('或者') && !s.includes('还是')) {
    return { bad: s.replace('或者', '还是'), why: 'В утвердительных фразах «или» — это 或者, а 还是 ставится в вопросах.' };
  }
  // 8) 两 перед счётным словом → 二
  const mLiang = s.match(/两(个|点|本|杯|块|张|件|位|次|年|天|岁|百|千|万|条|辆|瓶)/);
  if (mLiang) {
    return { bad: s.replace(mLiang[0], '二' + mLiang[1]), why: 'Перед счётными словами и часами вместо 二 всегда используется 两.' };
  }
  // 9) Комплемент степени 得 → 的
  const mDe = s.match(/([\u4e00-\u9fff])得(很|非常|太|真|不错|不好|快|慢|早|晚|多|少|清楚|流利|开心|认真|高|好)/);
  if (mDe) {
    return { bad: s.replace(mDe[0], `${mDe[1]}的${mDe[2]}`), why: 'Для оценки качества действия после глагола ставится частица 得, а не 的.' };
  }
  // 10) Сравнение 比 + лишнее 很
  const mBi = s.match(new RegExp(`(比[\u4e00-\u9fff]{1,4})(${SAFE_ADJS})([。！]?)$`));
  if (mBi && !s.includes('很')) {
    return { bad: s.replace(mBi[0], `${mBi[1]}很${mBi[2]}${mBi[3]}`), why: 'В сравнении с 比 нельзя ставить 很 — только 更, 还 или конкретную разницу.' };
  }
  // 11) 有点儿 vs 一点儿
  if (s.includes('有点儿')) {
    return { bad: s.replace('有点儿', '一点儿'), why: 'Перед прилагательным («немного, слегка») ставится 有点儿, а 一点儿 — после прилагательного или перед существительным.' };
  }
  // 12) Послелоги 的时候 / 极了 / 左右 / 以后 / 以前 в начало
  const mSh = s.match(/([\u4e00-\u9fff]{2,5})的时候/);
  if (mSh) {
    return { bad: s.replace(mSh[0], '的时候' + mSh[1]), why: '«Когда…» (……的时候) ставится строго после действия, а не перед ним.' };
  }
  const mJl = s.match(/([\u4e00-\u9fff]{1,2})极了/);
  if (mJl) {
    return { bad: s.replace(mJl[0], '极了' + mJl[1]), why: '极了 («чрезвычайно») всегда ставится после прилагательного, а не перед ним.' };
  }
  const mZy = s.match(/([一二两三四五六七八九十百千万半\d]+[\u4e00-\u9fff]{1,2})左右/);
  if (mZy) {
    return { bad: s.replace(mZy[0], '左右' + mZy[1]), why: '左右 («около, примерно») всегда идёт после числа, а не перед ним.' };
  }
  // 13) 第 перед числом → после числа
  const mDi = s.match(/第([一二三四五六七八九十])/);
  if (mDi) {
    return { bad: s.replace(mDi[0], mDi[1] + '第'), why: 'Порядковый префикс 第 всегда ставится перед числительным.' };
  }
  // 14) 一下 после глагола → до глагола
  const mYx = s.match(/([看听想等问试说读坐用查找介绍休息])一下/);
  if (mYx) {
    return { bad: s.replace(mYx[0], '一下' + mYx[1]), why: '一下 («немного / разок») всегда ставится после глагола, а не перед ним.' };
  }
  // 15) 太…了 → 很…了 / перестановка 太
  const mTai = s.match(/太([\u4e00-\u9fff]{1,2})了/);
  if (mTai) {
    return { bad: s.replace(mTai[0], mTai[1] + '太了'), why: 'В конструкции 太 + прил. + 了 наречие 太 стоит строго перед прилагательным.' };
  }
  // 16) Строго несовместимая подмена ключа конструкции
  if (k && STRICT_WRONG[k] && s.includes(k) && !s.includes(STRICT_WRONG[k][0])) {
    return { bad: s.replace(k, STRICT_WRONG[k][0]), why: STRICT_WRONG[k][1] };
  }
  return null;
}

/* Лишнее слово-ловушка для усложнённого «Порядка слов» */
function pickOrderTrap(chunks, ex, topic) {
  const s = ex[0];
  const has = (x) => chunks.includes(x) || s.includes(x);
  if (s.endsWith('？') && !has('吗') && /(什么|谁|哪儿|怎么|几|多少)/.test(s)) return '吗';
  if (SAFE_ADJ_RE.test(s) && !has('是')) return '是';
  if (has('没有') && !has('不')) return '不';
  if (has('比') && !has('很')) return '很';
  if (has('把') && !has('被')) return '被';
  if (has('被') && !has('把')) return '把';
  if (has('因为') && !has('但是')) return '但是';
  if (has('虽然') && !has('所以')) return '所以';
  if (has('只有') && !has('就')) return '就';
  if (has('只要') && !has('才')) return '才';
  if (has('还是') && s.endsWith('？') && !has('或者')) return '或者';
  if (has('或者') && s.endsWith('。') && !has('还是')) return '还是';
  if (has('离') && !has('从')) return '从';
  if (/两(个|点|本|杯|块|张|件|位|次|年|天)/.test(s) && !has('二')) return '二';
  if ((has('正在') || has('常常') || has('每天') || has('天天')) && !has('了')) return '了';
  if (/[\u4e00-\u9fff]得(很|非常|太|真|不错|不好|快|慢|好|清楚)/.test(s) && !has('的')) return '的';
  if (has('一点儿') && !has('有点儿')) return '有点儿';
  if (has('有点儿') && !has('一点儿')) return '一点儿';
  const k = topic && topic.k;
  if (k && STRICT_WRONG[k] && !has(STRICT_WRONG[k][0])) return STRICT_WRONG[k][0];
  return null;
}

/* Анти-спойлер заголовка темы: скрываем ключевое слово, если оно и есть ответ */
function safeRuleLabel(topic, hideKey) {
  if (!topic) return 'Грамматика';
  if (!hideKey || !topic.k) return topic.t;
  if (topic.lesson) return `${lessonName(topic.lesson)}`;
  return `HSK ${topic.lvl || ''}`.trim() || 'Грамматика';
}

/* ================= Фабрика упражнений по одной теме ================= */
function makeTopicTasks(topic, opts = {}) {
  const { diff = 'normal', count = 2, used = new Set() } = opts;
  const pool = shuffle([...(topic.pool || topic.ex || [])].filter((e) => e && e[0] && !e[0].includes('…') && hzOnly(e[0]).length >= 2));
  const tasks = [];
  const meta = { gId: topic.id || null, ruleTitle: topic.t, ruleHtml: topic.x, key: topic.k || '', lvl: topic.lvl || 2, lesson: topic.lesson || null };

  const take = (pred, build, typeTag) => {
    for (const e of pool) {
      if (used.has(e[0])) continue;
      if (pred && !pred(e)) continue;
      const t = build(e);
      if (t) { used.add(e[0]); tasks.push({ ...meta, ...t }); return true; }
    }
    // Если свежие примеры кончились — разрешаем другой формат на том же примере (но не повторяем одинаковую пару формат+фраза)
    for (const e of pool) {
      if (tasks.some((x) => x.ex[0] === e[0] && x.type === typeTag)) continue;
      if (pred && !pred(e)) continue;
      const t = build(e);
      if (t) { tasks.push({ ...meta, ...t }); return true; }
    }
    return false;
  };

  // Фабрики по типам
  const tryPairGap = () => take((e) => !!findPairIn(e[0], topic.lvl), (e) => {
    const pf = findPairIn(e[0], topic.lvl);
    const { pair, i, j } = pf;
    const masked = e[0].slice(0, i) + '＿＿' + e[0].slice(i + pair.a.length, j) + '＿＿' + e[0].slice(j + pair.b.length);
    const right = `${pair.a} … ${pair.b}`;
    const others = shuffle(GRAM_PAIRS.filter((p) => `${p.a} … ${p.b}` !== right && p.lvl <= (topic.lvl || 4) + 1)).slice(0, 3).map((p) => `${p.a} … ${p.b}`);
    if (others.length < 2) return null;
    return { type: 'pair_gap', ex: e, key: right, text: masked, opts: shuffle([right, ...others]), title: 'Парные конструкции' };
  }, 'pair_gap');

  const trySpotErr = () => take(null, (e) => {
    const tr = makeGramTrap(e, topic);
    if (!tr) return null;
    const opts = shuffle([{ text: e[0], ok: true }, { text: tr.bad, ok: false }]);
    return { type: 'spot_err', ex: e, opts, why: tr.why, title: 'Какой вариант грамматически верный?' };
  }, 'spot_err');

  const tryGapPick = () => {
    if (!topic.k) return false;
    return take((e) => e[0].split(topic.k).length === 2, (e) => {
      const dist = confusableKeys(topic.k, topic.lvl || 2, e[0]);
      if (dist.length < 2) return null;
      return { type: 'gap', ex: e, key: topic.k, text: e[0].replace(topic.k, '＿＿'), opts: shuffle([topic.k, ...dist]), title: safeRuleLabel(topic, true) };
    }, 'gap');
  };

  const tryGapType = () => {
    if (!topic.k) return false;
    return take((e) => e[0].split(topic.k).length === 2, (e) => {
      const wObj = ALL_WORDS.find((w) => w.hz === topic.k);
      return {
        type: 'gap_type', ex: e, key: topic.k, keyPy: wObj ? wObj.py : '',
        text: e[0].replace(topic.k, '＿＿'),
        title: safeRuleLabel(topic, true),
      };
    }, 'gap_type');
  };

  const tryOrder = (withTrap) => take((e) => {
    const ch = chunkSentence(e);
    return ch && ch.length >= 3 && ch.length <= 10;
  }, (e) => {
    const ch = chunkSentence(e);
    const trap = withTrap ? pickOrderTrap(ch, e, topic) : null;
    return { type: 'order', ex: e, chunks: ch, trap: trap || null, picked: [] };
  }, 'order');

  const tryTranslate = () => take((e) => {
    const n = hzOnly(e[0]).length;
    return n >= 3 && n <= (diff === 'hard' ? 16 : 12);
  }, (e) => {
    const ch = chunkSentence(e);
    const hintWords = ch ? shuffle([...ch]) : null;
    return { type: 'translate', ex: e, hintWords, showHint: false, tries: 0, lastInput: '' };
  }, 'translate');

  // Прогрессия по сложности внутри темы:
  // normal: 1) узнавание/анализ (парные / ошибка / умный пропуск), 2) активный ввод конструкции или порядок слов с ловушкой, 3) перевод предложения целиком
  // hard: 1) ввод конструкции или ошибка, 2) перевод предложения целиком, 3) порядок слов с ловушкой или парные союзы, 4) ещё перевод / ввод
  const pickOne = (fns) => { for (const fn of fns) if (fn()) return true; return false; };
  if (diff === 'hard') {
    if (tasks.length < count) pickOne([tryGapType, tryPairGap, trySpotErr]);
    if (tasks.length < count) pickOne([tryTranslate, () => tryOrder(true), tryGapType]);
    if (tasks.length < count) pickOne([trySpotErr, () => tryOrder(true), tryPairGap, tryTranslate]);
    if (tasks.length < count) pickOne([tryTranslate, tryGapType, () => tryOrder(true), tryGapPick]);
  } else {
    // Обычный режим — просто и однозначно: выбор конструкции → сборка фразы из плиток → найди ошибку.
    // Свободный ввод перевода только в «Сложном» режиме.
    if (tasks.length < count) pickOne([tryGapPick, tryPairGap, trySpotErr]);
    if (tasks.length < count) pickOne([() => tryOrder(false), tryGapPick, trySpotErr]);
    if (tasks.length < count) pickOne([trySpotErr, tryGapPick, () => tryOrder(false)]);
    if (tasks.length < count) pickOne([() => tryOrder(false), tryGapPick]);
  }
  return tasks;
}

/* Построение тренировки по массиву тем (для Повтора и вкладки Грамматика) */
function buildGramDrill(topics, opts = {}) {
  const { diff = 'normal', size = 15, srsMode = false } = opts;
  const list = shuffle([...topics]);
  const used = new Set();
  const tasks = [];
  const perTopic = list.length <= 2 ? 4 : list.length <= 5 ? 3 : diff === 'hard' ? 2 : 2;
  for (const tp of list) {
    const chunk = makeTopicTasks(tp, { diff, count: perTopic, used });
    tasks.push(...chunk);
    if (size > 0 && tasks.length >= size * 1.4 && !srsMode) break;
  }
  // В SRS группируем чуть равномернее, в свободном режиме — перемешиваем
  const out = srsMode ? tasks : shuffle(tasks);
  return size > 0 ? out.slice(0, size) : out;
}

/* Генерация тренировки прямо для темы из справочника ALL_GRAMMAR (вкладка «Грамматика») */
function topicsForRefGrammar(g) {
  const titleHz = [...g.title].filter((c) => /[\u4e00-\u9fff]/.test(c));
  const matched = gramTopics().filter((tp) => tp.k && g.title.includes(tp.k));
  const ownEx = g.ex.filter((e) => e && e[0] && !e[0].includes('…'));
  const synthKey = (matched[0] && matched[0].k) || (titleHz.length ? titleHz[0] : '');
  const synth = {
    id: null, lvl: g.lvl || 2, t: g.title, k: synthKey, x: g.text, ex: ownEx, pool: [...ownEx],
  };
  return [synth, ...matched.slice(0, 4)];
}

/* Проверка ввода конструкции / перевода предложения */
// Слова, которые русский перевод часто «теряет» (очень, тоже, все, частицы, местоимение-подлежащее)
const SOFT_HZ = ['非常', '很', '真', '太', '都', '也', '啊', '吧', '呀', '呢', '我', '你', '他', '她', '们'];
function softNorm(s, keep) {
  let x = normHz(s).replace(/[\s，。！？、,.!?；;：:"“”«»…—-]/g, '');
  for (const w of SOFT_HZ) if (!(keep && keep.includes(w))) x = x.split(w).join('');
  return x;
}
function checkGramTyping(input, targetHz, targetPy, keep) {
  const raw = input.trim();
  if (!raw) return false;
  if (/[\u4e00-\u9fff]/.test(raw)) {
    if (normHz(raw).replace(/[\s，。！？、,.!?]/g, '') === normHz(targetHz).replace(/[\s，。！？、,.!?]/g, '')) return true;
    // Полное предложение: прощаем пропуск/добавление «очень», «тоже», частиц и местоимений, если ключ темы на месте
    if (hzOnly(targetHz).length >= 3) return softNorm(raw, keep) === softNorm(targetHz, keep) && (!keep || raw.includes(keep));
    return false;
  }
  if (S.settings.hanziOnly) return false;
  if (!targetPy) return false;
  const inp = raw.toLowerCase().replace(/v/g, 'u').replace(/ü/g, 'u').replace(/[\s'’.,!?。，！？…—-]/g, '');
  if (/\d/.test(inp)) return inp.replace(/[05]/g, '') === numberedPinyin(targetPy);
  return plain(inp) === plain(targetPy).replace(/[\s'’.,!?。，！？…—-]/g, '');
}

/* ================= Рендерер одного задания по грамматике (общий для Уроков и Повтора) ================= */
const TASK_BADGE = {
  pair_gap: { label: 'Парные союзы', cls: 't-plum' },
  spot_err: { label: 'Найди ошибку', cls: 't-amber' },
  gap: { label: 'Выбор конструкции', cls: 't-indigo' },
  gap_type: { label: 'Впишите конструкцию', cls: 't-rose' },
  order: { label: 'Порядок слов', cls: 't-teal' },
  translate: { label: 'Перевод предложения', cls: 't-jade' },
  listen: { label: 'Аудирование', cls: 't-indigo' },
  pick: { label: 'Перевод', cls: 't-slate' },
};

function renderGramTaskCard(t, state, opts = {}) {
  const answered = state !== null;
  const tb = TASK_BADGE[t.type] || { label: 'Задание', cls: 't-slate' };
  const ruleBadge = `<div class="row between" style="margin-bottom:10px">
    <span class="task-pill ${tb.cls}">${tb.label}${t.trap ? ' · 1 лишнее' : ''}</span>
    ${!answered && t.ruleHtml ? `<button type="button" class="btn-link-sm" id="toggleRule">${t.showRule ? 'Скрыть правило' : 'Подсказка: правило'}</button>` : ''}
  </div>`;
  const ruleHintBox = !answered && t.showRule && t.ruleHtml
    ? `<div class="rule-hint reveal-in"><div class="small" style="color:var(--text-2)">${t.ruleHtml}</div></div>` : '';

  let body = '';
  if (t.type === 'order' && t.pool && t.picked) {
    // после восстановления черновика (JSON) ссылки теряются — восстанавливаем по содержимому
    t.picked = t.picked.map((p) => t.pool.find((q) => q.c === p.c && q.i === p.i) || p);
  }
  if (t.type === 'order') {
    if (!t.pool) {
      const base = t.chunks.map((c, i) => ({ c, i }));
      if (t.trap) base.push({ c: t.trap, i: -1, trap: true });
      t.pool = shuffle(base);
    }
    body = `<div style="font-size:17.5px;font-weight:640;margin:4px 0 4px">«${esc(t.ex[2])}»</div>
      ${t.trap ? '<div class="muted small" style="margin-bottom:4px">Соберите верную фразу — одно из слов ниже лишнее.</div>' : ''}
      <div class="build">${t.picked.map((p, j) => `<button type="button" class="tok on ${answered && !state ? (p.c === t.chunks[j] ? 'right' : 'wrong') : ''}" data-un="${j}" ${answered ? 'disabled' : ''}>${esc(p.c)}</button>`).join('') || '<span class="muted small">Нажимайте на слова ниже, чтобы собрать предложение</span>'}</div>
      <div class="build pool">${t.pool.map((p, j) => t.picked.includes(p) ? '' : `<button type="button" class="tok ${answered && p.trap ? 'trap-left' : ''}" data-pk="${j}" ${answered ? 'disabled' : ''}>${esc(p.c)}</button>`).join('')}</div>`;
  } else if (t.type === 'pair_gap') {
    const parts = answered ? t.key.split(' … ') : ['\u00a0', '\u00a0'];
    let idx = 0;
    const html = esc(t.text).replace(/＿＿/g, () => `<span class="gap-blank">${parts[idx++] || '\u00a0'}</span>`);
    body = `<div class="hz gap-sent">${html}</div>
      <div class="muted small" style="text-align:center;margin-bottom:14px">${esc(t.ex[2])}</div>
      <div class="tones-opts">${t.opts.map((o) => `<button type="button" class="hz ${answered ? (o === t.key ? 'right' : o === t.chosen ? 'wrong' : '') : ''}" style="font-size:17px" data-gap="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  } else if (t.type === 'spot_err') {
    body = `<div style="font-size:16px;font-weight:620;margin:2px 0 4px">${esc(t.title)}</div>
      <div class="muted small" style="margin-bottom:14px">Перевод: «${esc(t.ex[2])}»</div>
      <div class="pick-opts">${t.opts.map((o, j) => `<button type="button" class="hz ${answered ? (o.ok ? 'right' : j === t.chosen ? 'wrong' : '') : ''}" data-spot="${j}" ${answered ? 'disabled' : ''}>${esc(o.text)}</button>`).join('')}</div>`;
  } else if (t.type === 'gap') {
    const gapHtml = esc(t.text).replace(/＿＿/, `<span class="gap-blank">${answered ? esc(t.key) : '&nbsp;'}</span>`);
    body = `<div class="muted small" style="text-align:center">${esc(t.title)}</div>
      <div class="hz gap-sent">${gapHtml}</div>
      <div class="muted small" style="text-align:center;margin-bottom:14px">${esc(t.ex[2])}</div>
      <div class="tones-opts">${t.opts.map((o) => `<button type="button" class="hz ${answered ? (o === t.key ? 'right' : o === t.chosen ? 'wrong' : '') : ''}" data-gap="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  } else if (t.type === 'gap_type') {
    const gapHtml = esc(t.text).replace(/＿＿/, `<span class="gap-blank">${answered ? esc(t.key) : '？'}</span>`);
    body = `<div class="muted small" style="text-align:center">${esc(t.title)}</div>
      <div class="hz gap-sent">${gapHtml}</div>
      <div class="muted small" style="text-align:center;margin-bottom:12px">${esc(t.ex[2])}</div>
      ${answered ? '' : `<div class="gtype-wrap">
        <input class="search answer-input" id="gans" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ansPlaceholder()}">
        <div id="gfb" class="rec-result bad">${t.tries ? 'Неверно, попробуйте ещё раз' : ''}</div>
        <div class="check-row"><button type="button" class="btn primary" id="gcheck">Проверить</button><button type="button" class="btn soft" id="ggiveup">Не помню</button></div>
        <p class="hint" style="text-align:center">${ansHint()}</p>
      </div>`}`;
  } else if (t.type === 'translate') {
    body = `${t.ruleTitle ? `<div class="muted small" style="text-align:center">Используйте: <b>${esc(t.ruleTitle.split(' — ')[0])}</b></div>` : ''}
      <div class="prompt" style="text-align:center;margin:8px 0 12px">${esc(t.ex[2])}</div>
      ${answered ? '' : `<div class="gtype-wrap">
        ${t.hintWords ? `<div style="text-align:center;margin-bottom:8px"><button type="button" class="btn-link-sm" id="toggleWords">${t.showHint ? 'Скрыть слова' : 'Подсказка: слова'}</button>
          ${t.showHint ? `<div class="hint-words reveal-in">${t.hintWords.map((w) => `<span class="hz">${esc(w)}</span>`).join('')}</div>` : ''}</div>` : ''}
        <input class="search answer-input" id="gans" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ansPlaceholder()}">
        <div id="gfb" class="rec-result bad">${t.tries ? 'Проверьте порядок слов и иероглифы' : ''}</div>
        <div class="check-row"><button type="button" class="btn primary" id="gcheck">Проверить</button><button type="button" class="btn soft" id="ggiveup">Не помню</button></div>
        <p class="hint" style="text-align:center">${ansHint()}</p>
      </div>`}`;
  } else if (t.type === 'listen') {
    body = `<div class="muted small" style="text-align:center">Послушайте фразу и выберите перевод</div>
      <div class="row center" style="margin:14px 0 16px">${playBtn(t.ex[0], 'big')}${slowBtn(t.ex[0])}</div>
      <div class="pick-opts">${t.opts.map((o, j) => `<button type="button" class="${answered ? (o[0] === t.ex[0] ? 'right' : j === t.chosen ? 'wrong' : '') : ''}" style="font-size:15.5px;font-weight:520" data-pick="${j}" ${answered ? 'disabled' : ''}>${esc(o[2])}</button>`).join('')}</div>`;
  } else {
    body = `<div class="muted small">Как сказать по-китайски?</div>
      <div style="font-size:21px;font-weight:700;letter-spacing:-0.02em;margin:8px 0 14px">${esc(t.ex[2])}</div>
      <div class="pick-opts">${t.opts.map((o, j) => `<button type="button" class="hz ${answered ? (o[0] === t.ex[0] ? 'right' : j === t.chosen ? 'wrong' : '') : ''}" data-pick="${j}" ${answered ? 'disabled' : ''}>${esc(o[0])}</button>`).join('')}</div>`;
  }

  let diffHtml = '';
  if (answered && t.lastInput && (t.type === 'gap_type' || t.type === 'translate')) {
    const tgt = t.type === 'gap_type' ? { hz: t.key, py: t.keyPy || '' } : { hz: t.ex[0], py: t.ex[1] };
    diffHtml = answerDiff(t.lastInput, tgt);
  }
  const whyHtml = answered && t.why ? `<div class="rule-why">${esc(t.why)}</div>` : '';
  const ruleExpHtml = answered && t.ruleHtml
    ? `<details class="rule-exp" ${!state ? 'open' : ''}><summary>Правило: ${esc(t.ruleTitle || 'Грамматика')}</summary><div class="small" style="color:var(--text-2);margin-top:6px">${t.ruleHtml}</div></details>`
    : '';
  const solution = answered ? `<div class="example reveal-in" style="margin-top:16px">
    <div style="margin-bottom:8px">
      <span class="answer ${state ? 'ok' : 'err'}">${state ? `${ico('check')} Верно!` : `${ico('x')} Правильно так`}</span>
      ${!state && t.type === 'order' ? ' <span class="small muted">Красным — слова не на своём месте</span>' : ''}
      ${t.trap && state ? ` <span class="small muted">Лишнее слово: <span class="hz">${esc(t.trap)}</span></span>` : ''}
    </div>
    ${diffHtml}
    <div class="row" style="gap:12px;flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="hz" style="font-size:21px">${esc(t.ex[0])}</div><div class="py small">${colorPinyin(t.ex[1])}</div><div class="small muted">${esc(t.ex[2])}</div></div>${playBtn(t.ex[0])}</div>
    ${whyHtml}
    ${ruleExpHtml}
  </div>` : '';

  const actionsHtml = answered
    ? (opts.customActions || `<button type="button" class="btn primary big" id="next">Дальше ${ico('arrowR')}</button>`)
    : t.type === 'order'
      ? `<button type="button" class="btn soft" id="reset">Сбросить</button><button type="button" class="btn primary" id="checkOrder" style="flex:1" ${t.picked.length === t.chunks.length ? '' : 'disabled'}>Проверить</button>`
      : '';

  return { cardHtml: `${ruleBadge}${ruleHintBox}${body}${solution}`, actionsHtml };
}

// Время можно ставить и до, и после подлежащего: 我今天去 = 今天我去
const TIME_CHUNK = /^(今天|明天|昨天|现在|晚上|早上|上午|下午|中午|每天|今年|明年|去年|刚才|以后|以前|周末|星期[一二三四五六日天]|[一二三四五六七八九十两\d]+点(半|[一二三四五六七八九十]+分)?)$/;
function orderOk(seq, target) {
  if (seq.join('') === target.join('')) return true;
  const strip = (a) => a.filter((c) => !TIME_CHUNK.test(c)).join('');
  if (strip(seq) !== strip(target) || strip(seq) === seq.join('')) return false;
  return seq.every((c, i) => !TIME_CHUNK.test(c) || i <= 1 || target[i] === c);
}
function bindGramTaskEvents(t, answered, callbacks) {
  const { onRedraw, onFinish } = callbacks;
  const tr = document.getElementById('toggleRule');
  if (tr) tr.onclick = () => { t.showRule = !t.showRule; onRedraw(); };
  const tw = document.getElementById('toggleWords');
  if (tw) tw.onclick = () => { t.showHint = !t.showHint; onRedraw(); };

  if (answered) return;
  if (t.type === 'listen' && !t.played) { t.played = true; speak(t.ex[0]); }

  app.querySelectorAll('[data-pk]').forEach((b) => { b.onclick = () => { t.picked.push(t.pool[+b.dataset.pk]); onRedraw(); }; });
  app.querySelectorAll('[data-un]').forEach((b) => { b.onclick = () => { t.picked.splice(+b.dataset.un, 1); onRedraw(); }; });
  const rs = document.getElementById('reset');
  if (rs) rs.onclick = () => { t.picked = []; onRedraw(); };
  const co = document.getElementById('checkOrder');
  if (co) co.onclick = () => onFinish(orderOk(t.picked.map((p) => p.c), t.chunks), t.picked.map((p) => p.c).join(''));

  app.querySelectorAll('[data-gap]').forEach((b) => {
    b.onclick = () => {
      t.chosen = b.dataset.gap;
      let your = t.chosen;
      if (t.type === 'gap') your = t.text.replace(/_+|＿+|（\s*）/, t.chosen);
      onFinish(t.chosen === t.key, your);
    };
  });
  app.querySelectorAll('[data-spot]').forEach((b) => {
    b.onclick = () => {
      t.chosen = +b.dataset.spot;
      onFinish(t.opts[t.chosen].ok, t.opts[t.chosen].text);
    };
  });
  app.querySelectorAll('[data-pick]').forEach((b) => {
    b.onclick = () => {
      t.chosen = +b.dataset.pick;
      onFinish(t.opts[t.chosen][0] === t.ex[0], t.type === 'listen' ? t.opts[t.chosen][2] : t.opts[t.chosen][0]);
    };
  });

  if (t.type === 'gap_type' || t.type === 'translate') {
    const inp = document.getElementById('gans');
    if (inp) {
      inp.focus();
      const targetHz = t.type === 'gap_type' ? t.key : t.ex[0];
      const targetPy = t.type === 'gap_type' ? t.keyPy : t.ex[1];
      const check = () => {
        if (!inp.value.trim()) return;
        if (checkGramTyping(inp.value, targetHz, targetPy, t.type === 'translate' ? t.key : null)) {
          onFinish(true, inp.value.trim());
        } else {
          t.tries = (t.tries || 0) + 1;
          t.lastInput = inp.value.trim();
          const fb = document.getElementById('gfb');
          if (fb) fb.innerHTML = wrongMsg(inp.value, { hz: targetHz, py: targetPy || '' }) + (t.type === 'translate' ? ` <div style="margin-top:8px">Эталон: <span class="hz">${esc(targetHz)}</span> <button type="button" class="btn-link-sm" id="gmine">Мой вариант тоже верный</button></div>` : '');
          const mine = document.getElementById('gmine');
          if (mine) mine.onclick = () => { t.tries = 0; onFinish(true, t.lastInput); };
          inp.select();
        }
      };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); check(); } };
      document.getElementById('gcheck').onclick = check;
      document.getElementById('ggiveup').onclick = () => { t.tries = (t.tries || 0) + 1; onFinish(false, t.lastInput || '—'); };
    }
  }
}

/* ================= Сессия повторения грамматики (#/review/gram) ================= */
let grv = null;

function startGramDrill(opts) {
  const { name, topics, srsMode = false, diff = S.settings.gramDiff || 'normal', size = S.settings.gramSize ?? 15 } = opts;
  const tasks = buildGramDrill(topics, { diff, size, srsMode });
  if (!tasks.length) { toast('Нет подходящих заданий для этого набора'); return; }
  grv = {
    name, tasks, i: 0, state: null, right: 0,
    srsMode, topicStats: {}, failed: [], errLog: [],
  };
  saveGramDraft();
  location.hash = '#/review/gram';
}

function renderGramSession() {
  if (!grv) { location.hash = '#/review'; return; }
  if (grv.i >= grv.tasks.length) return renderGramDone();
  const t = grv.tasks[grv.i];
  const answered = grv.state !== null;
  const pct = Math.round((grv.i / Math.max(1, grv.tasks.length)) * 100);
  const { cardHtml, actionsHtml } = renderGramTaskCard(t, grv.state);
  app.innerHTML = `
    <div class="row between" style="margin-bottom:6px">
      <b class="small">${esc(grv.name)}</b>
      <span class="muted small tnum">${grv.i + 1} из ${grv.tasks.length}</span>
    </div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="card">${cardHtml}</div>
    <div class="row actions">${actionsHtml}</div>`;

  bindGramTaskEvents(t, answered, {
    onRedraw: renderGramSession,
    onFinish: (ok, your) => {
      const cleanOk = ok && !(t.tries > 0);
      grv.state = ok;
      if (cleanOk) grv.right++;
      else grv.failed.push(t);
      if (t.gId) {
        const st = grv.topicStats[t.gId] || (grv.topicStats[t.gId] = { right: 0, total: 0 });
        st.total++;
        if (cleanOk) st.right++;
        recordGramResult(t.gId, cleanOk);
      }
      if (!cleanOk) {
        const rightTxt = t.type === 'gap_type' ? t.key : t.type === 'pair_gap' ? t.key : t.ex[0];
        grv.errLog.push({
          what: `${(TASK_BADGE[t.type] || {}).label || 'Грамматика'}${t.ruleTitle ? ' · ' + t.ruleTitle.split(' — ')[0] : ''}`,
          your: your || '—',
          right: rightTxt,
          py: t.type === 'pair_gap' ? '' : t.ex[1],
          toks: t.type === 'order' ? t.picked.map((p) => p.c) : null,
          chunks: t.chunks,
          diff: t.type !== 'pair_gap',
        });
      }
      renderGramSession();
      speak(t.ex[0]);
    },
  });

  const nx = document.getElementById('next');
  if (nx) {
    nx.focus();
    nx.onclick = () => { grv.state = null; grv.i++; saveGramDraft(); renderGramSession(); window.scrollTo(0, 0); };
  }
}

function renderGramDone() {
  if (S.gramDraft) { delete S.gramDraft; save(); }
  if (!grv.saved) {
    // Обновляем интервалы SRS по каждой затронутой теме курса
    Object.entries(grv.topicStats).forEach(([gId, st]) => {
      const ratio = st.right / Math.max(1, st.total);
      const g = ratio >= 1 ? (grv.srsMode ? 3 : 2) : ratio >= 0.5 ? 1 : 0;
      gradeGram(gId, g);
    });
    grv.saved = true;
  }
  const pct = Math.round((grv.right / Math.max(1, grv.tasks.length)) * 100);
  const weakIds = Object.entries(grv.topicStats).filter(([, st]) => st.right < st.total).map(([id]) => id);
  const weakTopics = weakIds.map(gramById).filter(Boolean);
  app.innerHTML = `<div class="card empty">
    <div class="empty-badge ${pct >= 80 ? '' : 'accent'}">${ico(pct >= 80 ? 'trophy' : pct >= 50 ? 'checkCircle' : 'spark')}</div>
    <h2>${esc(grv.name)}: ${pct}%</h2>
    <p>С первой попытки: <b class="tnum">${grv.right}</b> из <span class="tnum">${grv.tasks.length}</span></p>
    ${weakTopics.length ? `<div class="pill accent" style="margin-bottom:8px">Стоит повторить тем: ${weakTopics.length}</div>` : '<div class="pill ok" style="margin-bottom:8px">Отличный результат! Интервалы повторения увеличены.</div>'}
    ${grv.errLog.length ? `<details class="gram err-log" open><summary>Разбор ошибок (${grv.errLog.length})</summary><div class="inner">${grv.errLog.map(errRow).join('')}</div></details>` : ''}
    <div class="row center" style="margin-top:10px">
      ${grv.failed.length ? `<button type="button" class="btn primary" id="gagain">${ico('repeat')} Повторить ошибки (${grv.failed.length})</button>` : ''}
      <a class="btn soft" href="#/review">К повтору</a>
    </div>
  </div>`;
  const ag = document.getElementById('gagain');
  if (ag) {
    ag.onclick = () => {
      const retryTasks = grv.failed.map((t) => ({ ...t, picked: [], pool: null, chosen: undefined, played: false, tries: 0, lastInput: '', showHint: false, showRule: false }));
      grv = { name: 'Ошибки по грамматике', tasks: shuffle(retryTasks), i: 0, state: null, right: 0, srsMode: false, topicStats: {}, failed: [], errLog: [] };
      saveGramDraft();
      renderGramSession();
    };
  }
}

document.addEventListener('keydown', (e) => {
  if (location.hash === '#/review/gram' && grv && grv.state !== null && e.key === 'Enter' && !e.target.matches('button,input')) {
    e.preventDefault();
    const nx = document.getElementById('next');
    if (nx) nx.click();
  }
});
