'use strict';

const L = (s, h, name, room = '') => ({ s, h, name, room });

const FIZ = L(1, 1, 'Физ-ра', 'с/з');
const IST = L(2, 2, 'Ист. Бел. Государственности', '310');
const MAT = L(3, 2, 'Матем. в проф. деят.', '302');

const MON = [
  FIZ,
  L(2, 2, 'Иностранный язык', '119, 168'),
  L(3, 2, 'Инженерная графика', '317, 319'),
  L(4, 2, 'Тех. Электроника', '110'),
];
const FRI = [
  L(3, 2, 'Сетевые технологии', '104'),
  L(1, 0, 'Астрономия', '311'),
  FIZ,
  L(2, 2, 'Общая физика', '311'),
];

// 1-я неделя: пн–сб
const WEEK_A = [
  MON,
  [L(0, 2, 'Общая физика', '216'), L(1, 2, 'ТЭЦ', '206'), IST, MAT],
  [L(0, 2, 'Иностранный язык', '213, 216'), L(1, 0, 'Охрана труда', '219'), FIZ, L(2, 2, 'Матем. в проф. деят.', '302')],
  [L(1, 2, 'Охрана труда', '201'), L(2, 2, 'ТЭЦ', '206'), L(3, 2, 'Ист. Бел. Государственности', '310')],
  FRI,
  [L(1, 2, 'Астрономия', '309'), L(2, 2, 'Инф. Технологии', '321, 318'), L(3, 2, 'Охрана окр. сред.', '311')],
];
// 2-я неделя: пн–сб
const WEEK_B = [
  MON,
  [L(0, 2, 'Общая физика', '216'), L(1, 2, 'ТЭЦ', '206'), IST, MAT],
  [L(1, 0, 'Охрана труда', '219'), FIZ, L(2, 2, 'Матем. в проф. деят.', '302'), L(3, 2, 'Тех. Электроника', '110')],
  [L(0, 2, 'Инф. Технологии', '321, 318'), L(1, 2, 'Охрана труда', '201'), L(2, 2, 'ТЭЦ', '206')],
  FRI,
  [L(2, 2, 'Инф. Технологии', '321, 318'), L(3, 2, 'Охрана окр. сред.', '311')],
];

const TEACH = {
  'Физ-ра': 'Аврамова Т. П., Воропаев И. В.',
  'Иностранный язык': 'Соколова А. А., Филосенко О. В.',
  'Инженерная графика': 'Влас Л. П., Кот М. А.',
  'Тех. Электроника': 'Кот Л. М.',
  'Общая физика': 'Василевский Г. В., Шило П. Н.',
  'ТЭЦ': 'Позняк А. В., Семёнова Д. В.',
  'Ист. Бел. Государственности': 'Ведерникова Л. Э.',
  'Матем. в проф. деят.': 'Щасная А. В.',
  'Охрана труда': 'Жигадло Т. В.',
  'Сетевые технологии': 'Шиян-Фролова А. П.',
  'Астрономия': 'Василевский Г. В., Шило П. Н.',
  'Инф. Технологии': 'Юган О. Г., Винькова Т. И.',
  'Охрана окр. сред.': 'Прадун Т. А.',
};

// Отменённые пары: 'дд.мм': 'начало названия предмета'
const DEL = { '27.10': 'Ист.', '29.10': 'Ист.' };

// Последнее занятие по предмету: 'начало названия': 'дд.мм' (этот день ещё включительно).
const LAST = {
  'Астрономия': '04.12',
  'Общая физика': '15.12',
  'Инф. Технологии': '17.12',
  'Сетевые технологии': '18.12',
  'Охрана окр. сред.': '19.12',
  'Тех. Электроника': '21.12',
  'ТЭЦ': '22.12',
  'Охрана труда': '24.12',
  'Ист. Бел. Государственности': '29.12',
  'Инженерная графика': '29.12',
  'Матем. в проф. деят.': '30.12',
};

// Доставленные пары: 'дд.мм': [пары]
const HIST5 = L(4, 2, 'Ист. Бел. Государственности', '310');
const OT = (h, room) => L(3, h, 'Охрана труда', room);
const ADD = {
  '21.10': [L(4, 2, 'Охрана окр. сред.', '311')],
  '27.10': [L(2, 2, 'Матем. в проф. деят.', '310')],
  '29.10': [L(3, 2, 'Тех. Электроника', '110')],
  '11.11': [OT(0, '211')],
  '18.11': [L(4, 2, 'Сетевые технологии', '104')],
  '19.11': [OT(2, '308')],
  '20.11': [HIST5],
  '25.11': [OT(0, '211'), L(4, 2, 'Сетевые технологии', '104')],
  '27.11': [HIST5],
  '03.12': [OT(2, '308')],
  '08.12': [L(4, 2, 'Охрана окр. сред.', '311')],
  '09.12': [OT(0, '211')],
  '11.12': [HIST5],
  '16.12': [L(4, 2, 'Сетевые технологии', '104')],
  '17.12': [OT(2, '308')],
  '18.12': [L(2, 2, 'Инженерная графика', '317, 319')],
  '23.12': [OT(0, '211')],
  '29.12': [L(1, 2, 'Инженерная графика', '317, 319')],
};

/* --- Экзамены и консультации --- 
   Формат: E('Предмет', 'Время начала – Время конца', 'Аудитория')
*/
const E = (name, time, room = '') => ({ name, time, room, st: 'exam' });
const C = (name, time, room = '') => ({ name, time, room, st: 'consult' });
const EXAM = {
  '05.01': [C('Консультация по ТЭЦ', '10:00', '210')],
  '06.01': [E('ТЭЦ', '11:00 - 14:00', '207')],
  '09.01': [C('Консультация по Охране труда', '10:00', '201')],
  '11.01': [E('Охрана труда', '08:00 - 13:00', '119')],
};

// Праздничные дни Беларуси (img – необязательная картинка на фон)
const HOLIDAYS = {
  '07.11': { name: 'День Октябрьской революции', img: 'img/lenin.jpg' },
  '25.12': { name: 'Рождество Христово (католическое)' },
  '01.01': { name: 'Новый год', img: 'img/ded-moroz.jpg' },
  '02.01': { name: 'Новый год', img: 'img/snegurochka.jpg' },
  '07.01': { name: 'Рождество Христово (православное)' },
};

const SESSION_FROM = new Date(2027, 0, 5);
const SESSION_TO = new Date(2027, 0, 11);

const START = new Date(2026, 9, 12);
const END = new Date(2027, 0, 11); 

const TIMES = [
  ['08:00', '08:45', '08:55', '09:40'],
  ['09:55', '10:40', '10:50', '11:35'],
  ['12:15', '13:00', '13:10', '13:55'],
  ['14:10', '14:55', '15:05', '15:50'],
  ['16:20', '17:05', '17:15', '18:00'],
];
const BREAKS = [
  ['11:35', '12:15', '🍴', 'Обед'],
  ['15:50', '16:20', '☕', 'Большой перерыв'],
];

/* ===================================================== */

const DAY = 864e5;
const MONTHS = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];
const DOW = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const DOW_FULL = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
const PLURAL = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'занятие' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'занятия' : 'занятий');

const $ = (id) => document.getElementById(id);
const p2 = (n) => String(n).padStart(2, '0');
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const idx = (d) => Math.round((d - START) / DAY);
const key = (d) => p2(d.getDate()) + '.' + p2(d.getMonth() + 1);
const fromKey = (k) => { const [dd, mm] = k.split('.').map(Number); return new Date(mm >= 7 ? 2026 : 2027, mm - 1, dd); };
const ended = (name, d) => Object.keys(LAST).some((p) => name.startsWith(p) && d > fromKey(LAST[p]));
const isLast = (name, d) => Object.keys(LAST).some((p) => name.startsWith(p) && LAST[p] === key(d));
const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const same = (a, b) => a.getTime() === b.getTime();
const clamp = (d) => (d < START ? START : d > END ? END : d);
const inSession = (d) => d >= SESSION_FROM && d <= SESSION_TO;
const hm = (s) => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const todayDate = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };

function span(l) {
  const t = TIMES[l.s];
  return l.h === 2 ? [t[0], t[3]] : l.h === 0 ? [t[0], t[1]] : [t[2], t[3]];
}

function getTime(l) {
  if (l.time) {
    const parts = l.time.split(/[-–]/).map(s => s.trim());
    return [parts[0], parts[1] || ''];
  }
  return span(l);
}

function lessonsFor(d) {
  const n = idx(d), w = Math.floor(n / 7), dow = n % 7;
  const k = key(d);
  if (EXAM[k]) return EXAM[k].map(x => ({ ...x, st: x.st || 'exam' })).sort((a, b) => hm(getTime(a)[0]) - hm(getTime(b)[0]));
  if (dow === 6 || inSession(d)) return [];
  
  const list = (w % 2 ? WEEK_B : WEEK_A)[dow].filter((x) => !ended(x.name, d)).map((x) => ({ ...x, st: '' }));
  const del = DEL[k];
  if (del) list.forEach((x) => { if (x.name.startsWith(del)) x.st = 'del'; });
  (ADD[k] || []).forEach((x) => list.push({ ...x, st: 'add' }));
  if (HOLIDAYS[k]) list.forEach((x) => { x.st = 'hol'; });
  return list.sort((a, b) => hm(getTime(a)[0]) - hm(getTime(b)[0]));
}

let date = null;

function parseHash() {
  const m = /^#(\d{4})-(\d\d)-(\d\d)$/.exec(location.hash);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return isNaN(d) ? null : d;
}

function go(d, dir) {
  d = clamp(d);
  if (date && same(d, date)) return;
  if (dir === undefined) dir = date ? Math.sign(d - date) : 0;
  date = d;
  try { history.replaceState(null, '', '#' + iso(d)); } catch (e) {}
  render(dir);
}

function stepDay(step) {
  let d = addDays(date, step);
  if (idx(d) % 7 === 6) d = addDays(d, step);
  if (d < START || d > END) return;
  go(d, step);
}

function stepWeek(step) { go(addDays(date, 7 * step), step); }

function renderDays() {
  const w = Math.floor(idx(date) / 7);
  const mon = addDays(START, w * 7);
  const now = todayDate();
  $('days').innerHTML = [...Array(7)].map((_, i) => {
    const d = addDays(mon, i), k = key(d);
    const out = d < START || d > END;
    let dot = '';
    if (!out) {
      if (HOLIDAYS[k]) dot = 'bad';
      else if (inSession(d) && !EXAM[k]) dot = 'ses';
      else {
        const ls = lessonsFor(d);
        if (ls.some((x) => x.st === 'add' || x.st === 'exam' || x.st === 'consult')) dot = 'ok';
        else if (ls.some((x) => x.st === 'del')) dot = 'bad';
      }
    }
    const cls = ['chip', same(d, now) ? 'now' : ''].join(' ');
    return `<button class="${cls}" data-t="${d.getTime()}" aria-pressed="${same(d, date)}" ${out ? 'disabled' : ''}>` +
      `<small>${DOW[i]}</small><b>${d.getDate()}</b>${dot ? `<i class="${dot}"></i>` : ''}</button>`;
  }).join('');
}

function isNow(l) {
  if (!date || !same(date, todayDate())) return false;
  const t = new Date().getHours() * 60 + new Date().getMinutes();
  const [a, b] = getTime(l);
  const start = hm(a);
  const end = b ? hm(b) : start + 90;
  return t >= start && t <= end;
}

function card(l, i) {
  const [a, b] = getTime(l);
  const room = l.room === 'с/з' ? 'Спортзал' : l.room ? 'Ауд. ' + l.room : l.st === 'add' ? 'Аудитория не указана' : '';
  const meta = [room, l.time || l.h === 2 ? '' : '45 мин'].filter(Boolean).join(' · ');
  
  const badge = { add: '<span class="badge ok">доставлено</span>', del: '<span class="badge bad">отмена</span>', hol: '<span class="badge bad">праздник</span>', exam: '<span class="badge ses">экзамен</span>', consult: '<span class="badge consult">консультация</span>' }[l.st] || '';
  const teach = TEACH[l.name];
  const now = isNow(l) && (l.st === '' || l.st === 'add' || l.st === 'exam' || l.st === 'consult') ? ' now' : '';
  
  const isLastLesson = isLast(l.name, date) && (l.st === '' || l.st === 'add');
  const lastBadge = isLastLesson ? '<span class="badge last">последняя</span>' : '';

  const timeStr = b ? `${a} – ${b}` : a;

  return `<div class="timeline-item ${l.st}${now}" style="--i:${i}">
    <div class="node"></div>
    <div class="card">
      <div class="card-header">
        <h3>${l.name}</h3>
        <span class="time-label">${timeStr}</span>
      </div>
      <div class="card-meta">
        ${meta ? `<div>${meta}</div>` : ''}
        ${teach ? `<div class="card-teach">${teach}</div>` : ''}
        <div class="badges">${lastBadge}${badge}</div>
      </div>
    </div>
  </div>`;
}

function renderList(dir) {
  const k = key(date), dow = idx(date) % 7;
  const ls = lessonsFor(date);
  
  // Заголовок дня
  $('dayTitle').textContent = DOW_FULL[dow];
  $('daySub').textContent = `${date.getDate()} ${MONTHS[date.getMonth()]}, ${date.getFullYear()}`;
  
  // Сводка дня
  const active = ls.filter((x) => x.st === '' || x.st === 'add' || x.st === 'exam' || x.st === 'consult');
  let summaryHtml = '';
  if (active.length) {
    const first = Math.min(...active.map((x) => hm(getTime(x)[0])));
    const last = Math.max(...active.map((x) => {
      const [a, b] = getTime(x);
      return b ? hm(b) : hm(a) + 90;
    }));
    const f = (m) => p2(Math.floor(m / 60)) + ':' + p2(m % 60);
    summaryHtml = `${active.length} ${PLURAL(active.length)} · ${f(first)}–${f(last)}`;
  }
  $('daySummary').textContent = summaryHtml;
  $('daySummary').style.display = summaryHtml ? 'flex' : 'none';

  let html = '';
  const hol = HOLIDAYS[k];
  if (hol) html += `<div class="banner hol${hol.img ? ' img' : ''}" ${hol.img ? `style="--img:url('${hol.img}')"` : ''}><b>Праздник</b><span>${hol.name}</span></div>`;
  if (inSession(date) && !EXAM[k]) html += `<div class="banner ses"><b>Сессия</b><span>5–11 января, обычных занятий нет</span></div>`;
  else if (inSession(date) && EXAM[k]) html += `<div class="banner ses"><b>Сессия</b><span>5–11 января, экзамены и консультации</span></div>`;

  if (!ls.length && !hol && !inSession(date)) {
    html += `<div class="empty">На этот день занятий нет</div>`;
  }

  let prevEnd = null, i = 0;
  ls.forEach((l) => {
    const [a, b] = getTime(l);
    if (prevEnd) {
      BREAKS.forEach(([f, t, icon, label]) => {
        if (hm(prevEnd) <= hm(f) && hm(a) >= hm(t)) {
          html += `<div class="break-item"><span>${icon}</span><b>${label}</b> ${f} – ${t}</div>`;
        }
      });
    }
    html += card(l, i++);
    if (!prevEnd || hm(b) > hm(prevEnd)) prevEnd = b;
  });

  const el = $('list');
  el.classList.remove('l', 'r');
  void el.offsetWidth;
  if (dir) el.classList.add(dir > 0 ? 'l' : 'r');
  el.innerHTML = html;
}

function render(dir) {
  const w = Math.floor(idx(date) / 7);
  const mon = addDays(START, w * 7), sun = addDays(mon, 6);
  $('wnum').innerHTML = `Неделя ${w % 2 + 1} <span>${p2(mon.getDate())}.${p2(mon.getMonth() + 1)} – ${p2(sun.getDate())}.${p2(sun.getMonth() + 1)}</span>`;
  
  const opt = `${date.getFullYear()}-${date.getMonth()}`;
  if ([...$('month').options].some((o) => o.value === opt)) $('month').value = opt;
  
  $('today').hidden = same(clamp(todayDate()), date);
  $('prevW').disabled = w === 0;
  $('nextW').disabled = w >= Math.floor(idx(END) / 7);
  
  renderDays();
  renderList(dir);
  if (dir) window.scrollTo({ top: 0 });
}

function swipe(el, cb) {
  let x = 0, y = 0;
  el.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    cb(dx < 0 ? 1 : -1);
  }, { passive: true });
}

$('days').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (b && !b.disabled) go(new Date(+b.dataset.t));
});
$('prevW').onclick = () => stepWeek(-1);
$('nextW').onclick = () => stepWeek(1);
$('today').onclick = () => go(todayDate());
$('month').onchange = (e) => {
  const [y, m] = e.target.value.split('-').map(Number);
  let d = new Date(y, m, 1);
  if (d < START) d = START;
  if (idx(d) % 7 === 6) d = addDays(d, 1);
  go(d);
};

swipe($('list'), stepDay);
swipe($('days'), stepWeek);

const sheet = $('sheet');
const sheetBody = sheet.querySelector('.sheet-body');
let startY = 0, currentY = 0, isDragging = false;

function closeSheet() {
  sheet.hidden = true;
  sheetBody.style.transform = '';
  sheetBody.style.transition = '';
  sheet.style.opacity = '';
  sheet.style.transition = '';
}

sheetBody.addEventListener('touchstart', (e) => {
  if (sheetBody.scrollTop > 0) return;
  startY = e.touches[0].clientY;
  isDragging = true;
  sheetBody.style.transition = 'none'; 
}, { passive: true });

sheetBody.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  currentY = e.touches[0].clientY;
  const delta = currentY - startY;
  if (delta > 0) {
    if (e.cancelable) e.preventDefault(); 
    sheetBody.style.transform = `translateY(${delta}px)`;
    sheet.style.opacity = 1 - (delta / 300); 
  }
}, { passive: false });

sheetBody.addEventListener('touchend', () => {
  if (!isDragging) return;
  isDragging = false;
  const delta = currentY - startY;
  sheetBody.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.7, 0.3, 1)';
  sheet.style.transition = 'opacity 0.25s ease';
  
  if (delta > 100) {
    sheetBody.style.transform = 'translateY(100%)';
    sheet.style.opacity = '0';
    setTimeout(closeSheet, 250);
  } else {
    sheetBody.style.transform = 'translateY(0)';
    sheet.style.opacity = '1';
  }
});

$('close').onclick = closeSheet;
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
document.addEventListener('keydown', (e) => { 
  if (e.key === 'Escape') closeSheet(); 
  if (sheet.hidden && e.target.tagName !== 'SELECT') {
    if (e.key === 'ArrowLeft') stepDay(-1);
    if (e.key === 'ArrowRight') stepDay(1);
  }
});

$('info').onclick = () => { $('sheet').hidden = false; };
window.addEventListener('hashchange', () => { const d = parseHash(); if (d) go(d); });

go(parseHash() || todayDate(), 0);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}