'use strict';

// ---------- Программа ----------
const EX = {
  pullup: { name: 'Подтягивания прямым хватом', type: 'bw', sets: 3, min: 3, max: 10,
    how: ['Хват чуть шире плеч, ладони от себя, старт из полного виса.',
          'Сначала опусти и сведи лопатки, потом тянись грудью к перекладине — подбородок выше турника.',
          'Опускайся медленно (2–3 сек) до прямых рук. Без раскачки и рывков ногами.'],
    easier: 'Если меньше 3 раз: негативы — запрыгни в верхнюю точку и медленно опускайся 3–5 сек. 3 подхода по 4–5 раз, в поле «повторы» пиши число негативов.',
    harder: 'Когда 3×10 даётся легко: пауза 2 сек наверху и медленный спуск 3 сек.' },
  chinup: { name: 'Подтягивания обратным хватом', type: 'bw', sets: 3, min: 3, max: 10,
    how: ['Хват на ширине плеч, ладони к себе.',
          'Тянись грудью к турнику, локти идут вниз вдоль корпуса.',
          'Опускайся медленно до прямых рук.'],
    easier: 'Негативы: запрыгни наверх, опускайся 3–5 сек.',
    harder: 'Пауза 2 сек наверху, спуск 3 сек.' },
  pushup: { name: 'Отжимания', type: 'bw', sets: 3, min: 8, max: 25,
    how: ['Руки чуть шире плеч, тело — прямая линия от головы до пяток (пресс и ягодицы напряжены).',
          'Локти под углом ~45° к корпусу, а не в стороны.',
          'Опускайся, пока грудь почти не коснётся пола, и выжимайся до прямых рук.'],
    easier: 'Руками от дивана или стула — чем выше опора, тем легче.',
    harder: 'После 3×25: ноги на стуле, или пауза 2 сек внизу, или узкая постановка рук.' },
  goblet: { name: 'Гоблет-присед с гантелью', type: 'db1', sets: 3, min: 8, max: 12, start: 8,
    how: ['Держи одну гантель вертикально у груди за верхний край, локти вниз.',
          'Ноги на ширине плеч, носки чуть врозь. Садись вниз, колени идут по направлению носков.',
          'Спина прямая, пятки не отрываются. Вниз — до параллели бедра с полом или ниже, если спина остаётся ровной.'],
    easier: 'Без веса или с пустой ручкой, пока не освоишь технику.',
    harder: 'Когда 20 кг на одной гантели станет мало: пауза 3 сек внизу или присед на одной ноге на стул.' },
  row: { name: 'Тяга гантели одной рукой в наклоне', type: 'db1', sets: 3, min: 8, max: 12, start: 8, note: 'повторы — на каждую руку',
    how: ['Колено и ладонь одной стороны упираются в диван или стул, спина ровная, почти параллельна полу.',
          'Тяни гантель к поясу, локоть уходит назад-вверх вдоль корпуса.',
          'Не разворачивай корпус, опускай медленно до прямой руки.'],
    easier: 'Меньше вес.',
    harder: 'Пауза 1 сек в верхней точке, спуск 3 сек.' },
  ohp: { name: 'Жим гантелей стоя', type: 'db2', sets: 3, min: 8, max: 12, start: 4,
    how: ['Стоя, ноги на ширине плеч, пресс и ягодицы напряжены.',
          'Гантели у плеч, выжми вверх до прямых рук.',
          'Не прогибайся в пояснице: если прогиб растёт, значит вес слишком большой.'],
    easier: 'Сидя с опорой спиной.',
    harder: 'Медленный спуск 3 сек.' },
  floorpress: { name: 'Жим гантелей лёжа на полу', type: 'db2', sets: 3, min: 8, max: 12, start: 6,
    how: ['Ляг на пол, колени согнуты, стопы на полу.',
          'Гантели над грудью, опускай, пока локти (под ~45° к телу) мягко не коснутся пола.',
          'Выжми вверх до прямых рук.'],
    easier: 'Меньше вес.',
    harder: 'Когда 10 кг в каждой руке станет мало: пауза 2 сек внизу, спуск 3 сек.' },
  rdl: { name: 'Румынская тяга со штангой', type: 'bar', sets: 3, min: 8, max: 12, start: 10,
    how: ['Штанга в руках хватом на ширине плеч, колени чуть согнуты и дальше не меняются.',
          'Отводи таз назад, штанга скользит вдоль бёдер. Спина ПРЯМАЯ, никогда не круглая.',
          'Опускай, пока спина ровная (обычно до колен или середины голени), почувствуй растяжение задней поверхности бедра и вернись, толкая таз вперёд.'],
    easier: 'Сначала с пустым грифом или палкой, перед зеркалом.',
    harder: 'Спуск 3 сек, пауза внизу.' },
  lunge: { name: 'Выпады назад с гантелями', type: 'db2', sets: 3, min: 8, max: 12, start: 4, note: 'повторы — на каждую ногу',
    how: ['Гантели в опущенных руках, корпус ровно.',
          'Шагни одной ногой назад и опустись, пока заднее колено почти не коснётся пола.',
          'Переднее колено над стопой. Вернись, оттолкнувшись передней ногой.'],
    easier: 'Без гантелей.',
    harder: 'Болгарские выпады: задняя нога на диване.' },
  curl: { name: 'Сгибания рук с гантелями', type: 'db2', sets: 2, min: 10, max: 15, start: 4, small: true,
    how: ['Локти прижаты к корпусу и не двигаются.',
          'Сгибай руки без раскачки корпусом.',
          'Опускай медленно до почти прямых рук.'],
    easier: 'Меньше вес.',
    harder: 'Медленный спуск 3 сек.' },
  legraise: { name: 'Подъём коленей в висе', type: 'bw', sets: 3, min: 8, max: 15, small: true,
    how: ['Вис на турнике, плечи напряжены.',
          'Поднимай колени к груди, подкручивая таз.',
          'Опускай медленно, без раскачки.'],
    easier: 'Лёжа на полу: подъём согнутых ног.',
    harder: 'Подъём прямых ног до турника.' },
  plank: { name: 'Планка', type: 'time', sets: 3, min: 30, max: 90, small: true,
    how: ['Локти под плечами, тело прямое.',
          'Не проваливай таз и не задирай его вверх.',
          'Дыши ровно. В поле «повторы» — секунды.'],
    easier: 'С колен.',
    harder: 'Поднять одну руку или ногу.' },
};

const DAYS = {
  A: { name: 'Силовая A', list: ['pullup', 'goblet', 'floorpress', 'row', 'legraise'] },
  B: { name: 'Силовая B', list: ['chinup', 'rdl', 'ohp', 'lunge', 'pushup', 'curl', 'plank'] },
};
// индекс = Date.getDay(): 0 — воскресенье
const WEEK = ['rest', 'S', 'C', 'S', 'rest', 'S', 'C'];
const WEEK_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

const PRESETS = {
  rope: { name: 'Скакалка', rounds: 10, work: 60, rest: 30, combos: false },
  shadow: { name: 'Бой с тенью', rounds: 4, work: 120, rest: 60, combos: true },
  tabata: { name: 'Табата (бёрпи / прыжки)', rounds: 8, work: 20, rest: 10, combos: false },
};
const PUNCH = { 1: 'джеб', 2: 'прямой', 3: 'левый боковой', 4: 'правый боковой', 5: 'левый апперкот', 6: 'правый апперкот' };
const COMBOS = ['1', '1-1', '1-2', '1-2', '1-1-2', '1-2-3', '1-2-3-2', '2-3-2', '3-2', '1-6-3-2', '1-2-5-2',
  '1-2 уклон 2', '1 нырок 3', '1-2-3 нырок 3-2', '1-2 шаг назад', '5-6', '3-4', '1-1-2-3'];

// ---------- Состояние ----------
const LS_KEY = 'kachalka.v1';
const defaultSettings = () => ({
  handleDb: 0, handleBar: 0, restMain: 120, restSmall: 75, speak: false,
  plates: [{ kg: 2, n: 8 }, { kg: 1, n: 4 }, { kg: 0, n: 0 }],
});
const defaultState = () => ({ settings: defaultSettings(), history: [], body: [], nextStrength: 'A', session: null });

function loadState(store) {
  try {
    const s = JSON.parse(store.getItem(LS_KEY));
    if (s && typeof s === 'object' && Array.isArray(s.history)) {
      const d = defaultState();
      return Object.assign(d, s, { settings: Object.assign(d.settings, s.settings || {}) });
    }
  } catch (e) { /* битые данные — стартуем с нуля */ }
  return defaultState();
}
const store = typeof localStorage !== 'undefined' ? localStorage : { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = v; } };
let S = loadState(store);
function save() { store.setItem(LS_KEY, JSON.stringify(S)); }

// ---------- Веса и блины ----------
const r2 = x => Math.round(x * 100) / 100;
const fmt = x => (x == null || !isFinite(x)) ? '—' : String(r2(x)).replace('.', ',');
const sidesFor = type => type === 'db2' ? 4 : 2; // две гантели = 4 стороны
const handleFor = type => +(type === 'bar' ? S.settings.handleBar : S.settings.handleDb) || 0;

function loadOptions(type) {
  const sides = sidesFor(type), h = handleFor(type);
  const plates = S.settings.plates.filter(p => +p.kg > 0 && +p.n > 0).map(p => ({ kg: +p.kg, n: Math.min(40, Math.floor(+p.n)) }))
    .sort((a, b) => b.kg - a.kg).slice(0, 3);
  const res = new Map();
  (function rec(i, per, counts) {
    if (i === plates.length) {
      const total = r2(h + per * 2), pc = counts.reduce((a, b) => a + b, 0), prev = res.get(total);
      if (!prev || pc < prev.pc) res.set(total, { total, counts: counts.slice(), pc });
      return;
    }
    const max = Math.floor(plates[i].n / sides);
    for (let c = 0; c <= max; c++) { counts.push(c); rec(i + 1, per + plates[i].kg * c, counts); counts.pop(); }
  })(0, 0, []);
  return { plates, list: [...res.values()].sort((a, b) => a.total - b.total) };
}

function plateText(type, w) {
  const { plates, list } = loadOptions(type);
  const o = list.find(x => Math.abs(x.total - w) < 1e-6);
  if (!o) return 'этот вес не собрать из твоих блинов';
  if (o.pc === 0) return type === 'bar' ? 'пустой гриф' : 'пустая ручка';
  const parts = plates.map((p, i) => o.counts[i] ? `${fmt(p.kg)} кг × ${o.counts[i]}` : '').filter(Boolean).join(' + ');
  return `на каждую сторону: ${parts}` + (type === 'db2' ? ' (обе гантели одинаково)' : '');
}
function nearestOption(type, w) {
  const { list } = loadOptions(type);
  let best = list[0];
  for (const o of list) if (Math.abs(o.total - w) < Math.abs(best.total - w)) best = o;
  return best ? best.total : 0;
}
const typeLabel = { db1: 'одна гантель', db2: 'вес каждой гантели', bar: 'штанга', bw: 'свой вес', time: 'на время' };

// ---------- Прогрессия ----------
function lastFor(id) {
  for (let i = S.history.length - 1; i >= 0; i--) {
    const h = S.history[i];
    if (!Array.isArray(h.ex)) continue;
    const e = h.ex.find(x => x.id === id && x.sets.some(s => s.done));
    if (e) return e;
  }
  return null;
}
function suggest(id) {
  const d = EX[id], last = lastFor(id);
  const done = last ? last.sets.filter(s => s.done && isFinite(s.r)) : [];
  if (d.type === 'bw' || d.type === 'time') {
    const step = d.type === 'time' ? 5 : 1;
    if (!done.length) return { w: null, r: d.min, msg: 'Первый раз: сделай сколько получится с чистой техникой и запиши.' };
    const minR = Math.min(...done.map(s => s.r));
    if (done.length >= d.sets && minR >= d.max) return { w: null, r: d.max, msg: 'Верх диапазона достигнут — переходи на усложнённый вариант (см. «Как делать»).' };
    return { w: null, r: Math.min(d.max, Math.max(d.min, minR + step)), msg: `Прошлый раз: ${done.map(s => s.r).join(', ')}. Цель — добавить ${step === 5 ? '5 сек' : '1 повтор'}.` };
  }
  const opts = loadOptions(d.type).list;
  if (!done.length) {
    return { w: nearestOption(d.type, d.start + handleFor(d.type)), r: d.min,
      msg: 'Стартовый вес примерный. Подбери такой, чтобы последние 2 повтора были тяжёлыми, но техника оставалась чистой.' };
  }
  const w = Math.max(...done.map(s => +s.w || 0)), minR = Math.min(...done.map(s => s.r));
  if (done.length >= d.sets && minR >= d.max) {
    const next = opts.find(o => o.total > w + 1e-6);
    if (next) return { w: next.total, r: d.min, msg: `Все подходы по ${d.max} — повышаем вес: ${fmt(next.total)} кг.` };
    return { w, r: d.max, msg: 'Это максимум из твоих блинов. Усложняй: спуск 3 сек, пауза внизу (см. «Как делать»).' };
  }
  return { w, r: Math.min(d.max, Math.max(d.min, minR + 1)), msg: `Прошлый раз ${fmt(w)} кг: ${done.map(s => s.r).join(', ')}. Цель — +1 повтор.` };
}

// ---------- Звук, вибрация, экран ----------
let actx = null;
function unlockAudio() {
  try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { actx = null; }
}
function beep(freq = 880, dur = 0.2) {
  if (!actx) return;
  try {
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = freq; o.connect(g); g.connect(actx.destination);
    g.gain.setValueAtTime(0.3, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
    o.start(); o.stop(actx.currentTime + dur);
  } catch (e) { /* звук недоступен */ }
}
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } };
let wakeLock = null;
async function wakeOn() { try { if ('wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } } catch (e) { wakeLock = null; } }
function wakeOff() { try { wakeLock && wakeLock.release(); } catch (e) { } wakeLock = null; }
function speak(t) {
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.replace(/-/g, ', ')); u.lang = 'ru-RU'; u.rate = 1.2; speechSynthesis.speak(u);
  } catch (e) { }
}
const mmss = sec => { sec = Math.max(0, Math.ceil(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };

// ---------- Отдых между подходами ----------
const R = { endsAt: 0, active: false, lastBeep: null };
function restStart(sec) { unlockAudio(); R.endsAt = Date.now() + sec * 1000; R.active = true; R.lastBeep = null; restUpd(); }
function restStop() { R.active = false; restUpd(); }
function restUpd() {
  const bar = document.getElementById('restbar');
  if (!R.active) { bar.hidden = true; return; }
  const left = (R.endsAt - Date.now()) / 1000;
  if (left <= 0) { R.active = false; bar.hidden = true; beep(1000, 0.4); vib([200, 100, 200]); return; }
  const s = Math.ceil(left);
  if (s <= 3 && R.lastBeep !== s) { R.lastBeep = s; beep(600, 0.08); }
  bar.hidden = false;
  document.getElementById('restT').textContent = mmss(left);
}

// ---------- Интервальный таймер ----------
const T = { cfg: null, phase: 'idle', round: 0, endsAt: 0, left: 0, paused: false, lastBeep: null, combo: '', comboAt: 0, preset: 'rope' };
function readCfg() {
  const g = id => Math.max(0, Math.min(3600, Math.floor(+document.getElementById(id).value || 0)));
  const p = PRESETS[T.preset];
  return { name: p.name, rounds: Math.max(1, Math.min(50, g('tRounds'))), work: Math.max(5, g('tWork')), rest: g('tRest'), combos: p.combos };
}
function setPhase(p, sec) { T.phase = p; T.endsAt = Date.now() + sec * 1000; T.lastBeep = null; }
function timerToggle() {
  unlockAudio();
  if (T.phase === 'idle' || T.phase === 'done') { T.cfg = readCfg(); T.round = 1; T.paused = false; T.combo = ''; setPhase('prep', 10); wakeOn(); }
  else if (T.paused) { T.paused = false; T.endsAt = Date.now() + T.left; wakeOn(); }
  else { T.paused = true; T.left = T.endsAt - Date.now(); }
  timerUpd();
}
function timerReset() { T.phase = 'idle'; T.paused = false; T.combo = ''; wakeOff(); if (app.tab === 'timer') render(); }
function timerTick() {
  if (T.paused || T.phase === 'idle' || T.phase === 'done') return;
  const left = T.endsAt - Date.now(), s = Math.ceil(left / 1000);
  if (s >= 1 && s <= 3 && T.lastBeep !== s) { T.lastBeep = s; beep(600, 0.08); }
  if (left <= 0) {
    if (T.phase === 'prep') { setPhase('work', T.cfg.work); beep(1000, 0.35); vib(300); T.comboAt = Date.now() + 1500; }
    else if (T.phase === 'work') {
      if (T.round >= T.cfg.rounds) {
        T.phase = 'done'; T.combo = ''; beep(1200, 0.7); vib([300, 100, 300, 100, 300]); wakeOff();
        S.history.push({ date: new Date().toISOString(), day: 'C', name: T.cfg.name, rounds: T.cfg.rounds, work: T.cfg.work, rest: T.cfg.rest });
        save();
      } else if (T.cfg.rest > 0) { setPhase('rest', T.cfg.rest); T.combo = ''; beep(500, 0.35); vib(200); }
      else { T.round++; setPhase('work', T.cfg.work); beep(1000, 0.35); }
    } else if (T.phase === 'rest') { T.round++; setPhase('work', T.cfg.work); beep(1000, 0.35); vib(300); T.comboAt = Date.now() + 1500; }
  }
  if (T.phase === 'work' && T.cfg.combos && Date.now() >= T.comboAt) {
    T.combo = COMBOS[Math.floor(Math.random() * COMBOS.length)];
    T.comboAt = Date.now() + 3500 + Math.random() * 3000;
    if (S.settings.speak) speak(T.combo);
  }
  timerUpd();
}
function timerUpd() {
  const el = id => document.getElementById(id);
  if (!el('tBig')) return;
  const names = { idle: 'Готов', prep: 'Приготовься', work: 'РАБОТА', rest: 'Отдых', done: 'Готово! 💪' };
  const left = T.paused ? T.left / 1000 : (T.endsAt - Date.now()) / 1000;
  el('tPhase').textContent = names[T.phase] + (T.paused ? ' (пауза)' : '');
  el('tPhase').className = 'phase ph-' + T.phase;
  el('tBig').textContent = (T.phase === 'idle' || T.phase === 'done') ? '0:00' : mmss(left);
  el('tRound').textContent = T.cfg && T.phase !== 'idle' ? `Раунд ${Math.min(T.round, T.cfg.rounds)} из ${T.cfg.rounds}` : '';
  el('tCombo').textContent = T.combo;
  el('tComboName').textContent = T.combo ? T.combo.split(/[- ]/).map(x => PUNCH[x] || x).join(' · ') : '';
  el('tGo').textContent = (T.phase === 'idle' || T.phase === 'done') ? '▶ Старт' : (T.paused ? '▶ Продолжить' : '⏸ Пауза');
}

// ---------- Экраны ----------
const app = { tab: 'today', open: {} };
const $ = s => document.querySelector(s);
const dateStr = iso => new Date(iso).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' });

function go(tab) { app.tab = tab; render(); window.scrollTo(0, 0); }
function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === app.tab));
  const titles = { today: 'Сегодня', workout: 'Тренировка', timer: 'Таймер', history: 'История', more: 'Ещё' };
  $('#title').textContent = titles[app.tab];
  ({ today: renderToday, workout: renderWorkout, timer: renderTimer, history: renderHistory, more: renderMore })[app.tab]($('#view'));
}

function exInfo(id) {
  const d = EX[id];
  return `<details><summary>Как делать</summary><ul>${d.how.map(x => `<li>${x}</li>`).join('')}</ul>
    <p class="mut"><b>Легче:</b> ${d.easier}</p><p class="mut"><b>Сложнее:</b> ${d.harder}</p></details>`;
}
function targetStr(id) {
  const d = EX[id];
  const unit = d.type === 'time' ? ' сек' : '';
  return `${d.sets} × ${d.min}–${d.max}${unit}`;
}

function renderToday(v) {
  const dow = new Date().getDay(), kind = WEEK[dow], next = S.nextStrength;
  let h = '';
  if (S.session) h += `<div class="card hl"><b>Тренировка не закончена</b> — ${DAYS[S.session.day].name}<br><button class="btn" data-act="tab" data-tab="workout">Продолжить</button></div>`;
  const plan = {
    S: `По плану сегодня: <b>${DAYS[next].name}</b> (≈ 45–60 мин)`,
    C: 'По плану сегодня: <b>скакалка + бой с тенью</b> (≈ 30 мин)',
    rest: 'По плану сегодня: <b>отдых</b>. Мышцы растут именно во время отдыха. Можно погулять или сделать растяжку.',
  }[kind];
  h += `<div class="card"><p>${plan}</p>
    <button class="btn" data-act="start" data-day="${next}">▶ ${DAYS[next].name}</button>
    <button class="btn sec" data-act="start" data-day="${next === 'A' ? 'B' : 'A'}">${next === 'A' ? 'B' : 'A'}</button>
    <button class="btn sec" data-act="tab" data-tab="timer">🥊 Кардио / бокс</button></div>`;
  h += `<div class="card"><h2>Разминка (каждый раз, 7–10 мин)</h2><ul>
    <li>3–5 мин скакалка в лёгком темпе</li><li>Вращения: шея, плечи, локти, кисти, таз, колени, голеностоп</li>
    <li>10 приседаний без веса, 10 отжиманий от дивана, 20 сек вис на турнике</li>
    <li>В первом упражнении — 1 лёгкий подход на 50% веса</li></ul></div>`;
  h += `<div class="card"><h2>${DAYS[next].name}: что будет</h2><table>`;
  for (const id of DAYS[next].list) {
    const sg = suggest(id), d = EX[id];
    h += `<tr><td>${d.name}${d.note ? `<br><span class="mut">${d.note}</span>` : ''}</td><td>${targetStr(id)}${sg.w != null ? `<br><b>${fmt(sg.w)} кг</b>` : ''}</td></tr>`;
  }
  h += `</table></div>`;
  h += `<div class="card"><h2>Неделя</h2><table><tr>${WEEK_NAMES.map((n, i) => `<th class="${i === dow ? 'today' : ''}">${n}</th>`).join('')}</tr><tr>`;
  const wk = { S: '🏋️', C: '🥊', rest: '😴' };
  h += WEEK_NAMES.map((n, i) => `<td class="${i === dow ? 'today' : ''}">${wk[WEEK[i]]}</td>`).join('');
  h += `</tr></table><p class="mut">🏋️ силовая (A и B по очереди) · 🥊 скакалка + бой с тенью · 😴 отдых. Если пропустил день — просто делай следующую тренировку, ничего не догоняй.</p></div>`;
  v.innerHTML = h;
}

function startSession(day) {
  if (S.session && !confirm('Есть незаконченная тренировка. Начать новую вместо неё?')) return;
  S.session = { day, started: Date.now(), ex: DAYS[day].list.map(id => {
    const sg = suggest(id);
    return { id, msg: sg.msg, sets: Array.from({ length: EX[id].sets }, () => ({ w: sg.w, r: sg.r, done: false })) };
  }) };
  save(); go('workout');
}

function renderWorkout(v) {
  const s = S.session;
  if (!s) {
    v.innerHTML = `<div class="card"><p>Сейчас нет активной тренировки.</p>
      <button class="btn" data-act="start" data-day="A">▶ Силовая A</button>
      <button class="btn" data-act="start" data-day="B">▶ Силовая B</button></div>`;
    return;
  }
  let h = `<div class="card"><h2>${DAYS[s.day].name}</h2><p class="mut">Отметь ✓ после каждого подхода — запустится таймер отдыха. Вес и повторы можно поправить.</p></div>`;
  s.ex.forEach((e, i) => {
    const d = EX[e.id];
    if (!d) return;
    const weighted = d.type === 'db1' || d.type === 'db2' || d.type === 'bar';
    const opts = weighted ? loadOptions(d.type).list.map(o => o.total) : [];
    const cur = e.sets.find(x => !x.done) || e.sets[e.sets.length - 1];
    h += `<div class="card"><h2>${i + 1}. ${d.name}</h2>
      <span class="tag">${targetStr(e.id)}</span><span class="tag">${typeLabel[d.type]}</span>${d.note ? `<span class="tag">${d.note}</span>` : ''}
      <p class="mut">${e.msg}</p>
      ${weighted && cur ? `<p class="mut">🔩 ${fmt(cur.w)} кг: ${plateText(d.type, cur.w)}</p>` : ''}
      <div class="sethead"><span>#</span><span>${weighted ? 'Вес, кг' : ''}</span><span>${d.type === 'time' ? 'Секунды' : 'Повторы'}</span><span></span></div>`;
    e.sets.forEach((st, j) => {
      let wcell = '<span class="mut">—</span>';
      if (weighted) {
        const list = opts.includes(st.w) ? opts : [...opts, st.w].sort((a, b) => a - b);
        wcell = `<select data-f="w" data-e="${i}" data-s="${j}">${list.map(w => `<option value="${w}" ${w === st.w ? 'selected' : ''}>${fmt(w)}</option>`).join('')}</select>`;
      }
      h += `<div class="set ${st.done ? 'done' : ''}"><span>${j + 1}</span>${wcell}
        <input type="number" inputmode="numeric" min="0" max="999" value="${st.r}" data-f="r" data-e="${i}" data-s="${j}">
        <button class="chk" data-act="setDone" data-e="${i}" data-s="${j}">✓</button></div>`;
    });
    h += `<button class="btn sec small" data-act="addSet" data-e="${i}">+ подход</button>
      ${e.sets.length > 1 ? `<button class="btn sec small" data-act="delSet" data-e="${i}">− подход</button>` : ''}
      ${exInfo(e.id)}</div>`;
  });
  h += `<button class="btn ok block" data-act="finish">✅ Завершить тренировку</button>
    <button class="btn bad block" data-act="cancel">Отменить без сохранения</button>`;
  v.innerHTML = h;
}

function finishSession() {
  const s = S.session;
  if (!s) return;
  const ex = s.ex.map(e => ({ id: e.id, sets: e.sets.filter(x => x.done).map(x => ({ w: x.w, r: +x.r || 0, done: true })) })).filter(e => e.sets.length);
  if (!ex.length && !confirm('Ни один подход не отмечен. Всё равно завершить?')) return;
  if (ex.length) S.history.push({ date: new Date().toISOString(), day: s.day, min: Math.round((Date.now() - s.started) / 60000), ex });
  S.nextStrength = s.day === 'A' ? 'B' : 'A';
  S.session = null; restStop(); save(); go('history');
}

function renderTimer(v) {
  const p = PRESETS[T.preset], running = T.phase !== 'idle' && T.phase !== 'done';
  const cfg = running && T.cfg ? T.cfg : p;
  v.innerHTML = `<div class="card">
    <div class="row">${Object.entries(PRESETS).map(([k, x]) => `<button class="btn ${k === T.preset ? '' : 'sec'} small" data-act="preset" data-p="${k}" ${running ? 'disabled' : ''}>${x.name}</button>`).join('')}</div>
    <div class="row"><div><label>Раунды</label><input id="tRounds" type="number" inputmode="numeric" value="${cfg.rounds}" ${running ? 'disabled' : ''}></div>
    <div><label>Работа, сек</label><input id="tWork" type="number" inputmode="numeric" value="${cfg.work}" ${running ? 'disabled' : ''}></div>
    <div><label>Отдых, сек</label><input id="tRest" type="number" inputmode="numeric" value="${cfg.rest}" ${running ? 'disabled' : ''}></div></div></div>
    <div class="card"><div id="tPhase" class="phase"></div><div id="tBig" class="big">0:00</div><div id="tRound" class="mut" style="text-align:center"></div>
    <div id="tCombo" class="combo"></div><div id="tComboName" class="mut" style="text-align:center;min-height:20px"></div>
    <div class="row"><button id="tGo" class="btn" data-act="tGo">▶ Старт</button><button class="btn sec" data-act="tReset">Сброс</button></div></div>
    ${p.combos ? `<div class="card"><label><input type="checkbox" data-act="speakToggle" ${S.settings.speak ? 'checked' : ''}> Озвучивать комбинации голосом</label>
      <p class="mut">Цифры: 1 — джеб, 2 — прямой, 3 — левый боковой, 4 — правый боковой, 5 — левый апперкот, 6 — правый апперкот (для правши). Бей в перчатках, не выпрямляй локоть до щелчка, после удара руку сразу возвращай к лицу, двигайся на ногах.</p></div>` : ''}
    <div class="card"><h2>Кардио-день (🥊)</h2><ol><li>Разминка 5 мин</li><li>Скакалка: 10 × (1 мин / 30 сек отдых)</li><li>Бой с тенью в перчатках: 4 × (2 мин / 1 мин)</li><li>Пресс: планка 3 × макс</li><li>Растяжка 5 мин</li></ol>
    <p class="mut">Новичку на скакалке: прыгай невысоко, на носках, вращай кистями, а не руками. Если сбился — сразу продолжай.</p></div>`;
  timerUpd();
}

function renderHistory(v) {
  if (!S.history.length) { v.innerHTML = '<div class="card"><p>Пока пусто. Заверши первую тренировку — она появится здесь.</p></div>'; return; }
  let h = '';
  const strength = S.history.filter(x => x.day === 'A' || x.day === 'B').length, cardio = S.history.filter(x => x.day === 'C').length;
  h += `<div class="card"><p>Всего: <b>${strength}</b> силовых и <b>${cardio}</b> кардио.</p></div>`;
  for (let i = S.history.length - 1; i >= 0; i--) {
    const x = S.history[i];
    h += `<div class="card"><div class="row"><h2>${x.day === 'C' ? '🥊 ' + (x.name || 'Кардио') : '🏋️ ' + (DAYS[x.day] ? DAYS[x.day].name : x.day)}</h2>
      <button class="btn sec small" style="flex:0" data-act="delHist" data-i="${i}">🗑</button></div><p class="mut">${dateStr(x.date)}${x.min ? ` · ${x.min} мин` : ''}</p>`;
    if (x.day === 'C') h += `<p>${x.rounds} × (${mmss(x.work)} / ${mmss(x.rest)})</p>`;
    else if (Array.isArray(x.ex)) {
      h += '<table>' + x.ex.map(e => {
        const d = EX[e.id]; if (!d) return '';
        const parts = e.sets.map(s => (s.w != null ? fmt(s.w) + '×' : '') + s.r + (d.type === 'time' ? 'с' : '')).join(', ');
        return `<tr><td>${d.name}</td><td>${parts}</td></tr>`;
      }).join('') + '</table>';
    }
    h += '</div>';
  }
  v.innerHTML = h;
}

function renderMore(v) {
  const st = S.settings;
  const body = S.body.slice(-10).reverse();
  let h = `<div class="card"><h2>Вес тела</h2><div class="row"><input id="bw" type="number" inputmode="decimal" step="0.1" placeholder="например 55,2"><button class="btn" style="flex:0" data-act="addBody">Записать</button></div>`;
  if (S.body.length) {
    const first = S.body[0].kg, lastKg = S.body[S.body.length - 1].kg, diff = r2(lastKg - first);
    h += `<p>Сейчас: <b>${fmt(lastKg)} кг</b> (${diff >= 0 ? '+' : ''}${fmt(diff)} кг с ${dateStr(S.body[0].date)})</p><table>${body.map(b => `<tr><td>${dateStr(b.date)}</td><td>${fmt(b.kg)} кг</td></tr>`).join('')}</table>`;
  }
  h += `<p class="mut">Взвешивайся утром натощак 1–2 раза в неделю. Цель на массу: +0,25–0,5 кг в месяц.</p></div>`;

  h += `<div class="card"><h2>Калькулятор блинов</h2><div class="row">
    ${['db2', 'db1', 'bar'].map(t => `<button class="btn ${app.open.calc === t ? '' : 'sec'} small" data-act="calc" data-t="${t}">${{ db2: 'Две гантели', db1: 'Одна гантель', bar: 'Штанга' }[t]}</button>`).join('')}</div>`;
  if (app.open.calc) {
    const t = app.open.calc;
    h += '<table>' + loadOptions(t).list.map(o => `<tr><td><b>${fmt(o.total)} кг</b></td><td>${plateText(t, o.total)}</td></tr>`).join('') + '</table>';
    h += `<p class="mut">${t === 'db2' ? 'Вес указан для КАЖДОЙ гантели.' : ''} В весе учтена ручка/гриф из настроек ниже.</p>`;
  }
  h += '</div>';

  h += `<div class="card"><h2>Советы</h2><ul>
    <li><b>Техника важнее веса.</b> Повышай вес только когда все подходы сделаны с верхним числом повторов и чисто.</li>
    <li>Последние 1–2 повтора в подходе должны быть тяжёлыми, но не «через не могу» с кривой техникой. Разовых максимумов не делай.</li>
    <li>Резкая боль в суставе или спине — сразу стоп. Обычная ломота в мышцах на 1–2 день — нормально.</li>
    <li><b>Еда решает.</b> Чтобы расти, ешь больше, чем тратишь: 3 нормальных приёма пищи + 2 перекуса. Белок: мясо, курица, яйца, творог, рыба, молоко — примерно 90–110 г белка в день.</li>
    <li><b>Сон 8–10 часов.</b> Без сна роста не будет.</li>
    <li>Пей воду: 2+ литра в день, в день тренировки больше.</li>
    <li>Через 8–10 недель прогресс по весам упрётся в 20 кг — тогда переходи на усложнённые варианты или докупи блины (добавь их в настройках).</li></ul></div>`;

  h += `<div class="card"><h2>Настройки</h2>
    <label>Вес одной пустой ручки гантели, кг (взвесь на весах; 0 — если не учитывать)</label><input data-set="handleDb" type="number" inputmode="decimal" step="0.1" value="${st.handleDb}">
    <label>Вес пустого грифа штанги, кг</label><input data-set="handleBar" type="number" inputmode="decimal" step="0.1" value="${st.handleBar}">
    <label>Отдых в базовых упражнениях, сек</label><input data-set="restMain" type="number" inputmode="numeric" value="${st.restMain}">
    <label>Отдых в мелких упражнениях (руки, пресс), сек</label><input data-set="restSmall" type="number" inputmode="numeric" value="${st.restSmall}">
    <label>Блины (вес × количество штук)</label>
    ${st.plates.map((p, i) => `<div class="row"><input data-plate="${i}" data-k="kg" type="number" inputmode="decimal" step="0.25" value="${p.kg}" placeholder="кг"><span style="flex:0">×</span><input data-plate="${i}" data-k="n" type="number" inputmode="numeric" value="${p.n}" placeholder="шт"></div>`).join('')}
    <p class="mut">По умолчанию: 8 блинов по 2 кг и 4 блина по 1 кг. Купишь ещё — допиши сюда.</p></div>`;

  h += `<div class="card"><h2>Резервная копия</h2><p class="mut">Данные хранятся только на телефоне, в этом браузере. Иногда сохраняй копию.</p>
    <button class="btn sec" data-act="export">⬇ Сохранить в файл</button>
    <label class="btn sec" style="display:inline-block;color:#fff">⬆ Загрузить из файла<input id="imp" type="file" accept=".json,application/json" hidden></label>
    <button class="btn bad" data-act="wipe">Стереть всё</button></div>`;
  v.innerHTML = h;
}

// ---------- События ----------
function onClick(e) {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act, ds = b.dataset;
  const s = S.session;
  switch (a) {
    case 'tab': go(ds.tab); break;
    case 'start': startSession(ds.day); break;
    case 'setDone': {
      const ex = s.ex[+ds.e], st = ex.sets[+ds.s];
      st.done = !st.done;
      if (st.done) restStart(EX[ex.id].small ? S.settings.restSmall : S.settings.restMain);
      save(); render(); break;
    }
    case 'addSet': { const ex = s.ex[+ds.e], l = ex.sets[ex.sets.length - 1]; ex.sets.push({ w: l.w, r: l.r, done: false }); save(); render(); break; }
    case 'delSet': { const ex = s.ex[+ds.e]; ex.sets.pop(); save(); render(); break; }
    case 'finish': finishSession(); break;
    case 'cancel': if (confirm('Удалить эту тренировку без сохранения?')) { S.session = null; restStop(); save(); go('today'); } break;
    case 'restAdd': R.endsAt += 15000; restUpd(); break;
    case 'restStop': restStop(); break;
    case 'preset': T.preset = ds.p; render(); break;
    case 'tGo': timerToggle(); break;
    case 'tReset': timerReset(); break;
    case 'speakToggle': S.settings.speak = b.checked; save(); break;
    case 'delHist': if (confirm('Удалить эту запись?')) { S.history.splice(+ds.i, 1); save(); render(); } break;
    case 'addBody': {
      const kg = parseFloat(String($('#bw').value).replace(',', '.'));
      if (!(kg >= 25 && kg <= 200)) { alert('Введи вес в килограммах, например 55,2'); break; }
      S.body.push({ date: new Date().toISOString(), kg: r2(kg) }); save(); render(); break;
    }
    case 'calc': app.open.calc = app.open.calc === ds.t ? null : ds.t; render(); break;
    case 'export': {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const url = URL.createObjectURL(blob), link = document.createElement('a');
      link.href = url; link.download = `kachalka-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      break;
    }
    case 'wipe': if (confirm('Точно стереть ВСЮ историю и настройки?') && confirm('Восстановить будет нельзя. Стереть?')) { S = defaultState(); save(); go('today'); } break;
  }
}
function onChange(e) {
  const t = e.target, ds = t.dataset;
  if (ds.f && S.session) {
    const ex = S.session.ex[+ds.e], j = +ds.s;
    if (ds.f === 'w') {
      const w = +t.value;
      ex.sets.forEach((st, k) => { if (k === j || (k > j && !st.done)) st.w = w; });
      save(); render();
    } else { ex.sets[j].r = Math.max(0, Math.min(999, Math.floor(+t.value || 0))); save(); }
  } else if (ds.set) {
    const n = parseFloat(String(t.value).replace(',', '.'));
    S.settings[ds.set] = isFinite(n) && n >= 0 ? Math.min(n, ds.set.startsWith('rest') ? 900 : 50) : 0;
    save();
  } else if (ds.plate) {
    const n = parseFloat(String(t.value).replace(',', '.'));
    S.settings.plates[+ds.plate][ds.k] = isFinite(n) && n >= 0 ? (ds.k === 'n' ? Math.min(40, Math.floor(n)) : Math.min(50, n)) : 0;
    save();
  } else if (t.id === 'imp' && t.files && t.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result);
        if (!d || !Array.isArray(d.history) || !Array.isArray(d.body)) throw new Error('bad');
        if (!confirm('Заменить текущие данные данными из файла?')) return;
        const def = defaultState();
        S = Object.assign(def, d, { settings: Object.assign(def.settings, d.settings || {}) });
        save(); go('today');
      } catch (err) { alert('Это не файл резервной копии этого приложения.'); }
    };
    fr.readAsText(t.files[0]);
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  setInterval(() => { timerTick(); if (R.active) restUpd(); }, 200);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && T.phase !== 'idle' && T.phase !== 'done' && !T.paused) wakeOn(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
  render();
}
