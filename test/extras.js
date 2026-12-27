'use strict';
// Надстройка над app.js: шкала дня, статус пары, колонка времени
(() => {
  const FROM = 480, TO = 1080;
  const pos = (m) => Math.max(0, Math.min(100, (m - FROM) / (TO - FROM) * 100));
  const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
  const dur = (m) => (m >= 60 ? Math.floor(m / 60) + ' ч ' : '') + (m % 60) + ' мин';
  function update() {
    if (calOpen && shown !== date.getTime()) { month = new Date(date.getFullYear(), date.getMonth(), 1); drawCal(); }
    const ls = lessonsFor(date), t = nowMin(), today = same(date, todayDate());
    const times = ls.map((l) => { const [a, b] = getTime(l); return { name: l.name, a, b, s: hm(a), e: b ? hm(b) : hm(a) + 90, off: l.st === 'del' || l.st === 'hol' }; });
    document.querySelectorAll('#list .timeline-item').forEach((el, i) => {
      const x = times[i];
      el.dataset.a = x.a; el.dataset.b = x.b;
      el.style.setProperty('--p', (t - x.s) / (x.e - x.s));
    });
    const on = times.filter((x) => !x.off);
    $('board').classList.toggle('open', on.length > 0 && !calOpen);
    if (on.length) $('track').innerHTML = on.map((x) => `<i class="${today && t > x.e ? 'past' : ''}" style="left:${pos(x.s)}%;width:${pos(x.e) - pos(x.s)}%"></i>`).join('') +
      (today && t >= FROM && t <= TO ? `<b style="left:${pos(t)}%"></b>` : '');
    let msg = '';
    if (!today && on.length) msg = 'Начало в ' + on[0].a;
    if (today && on.length) {
      const cur = on.find((x) => t >= x.s && t < x.e), next = on.find((x) => x.s > t);
      msg = cur ? cur.name + ', ещё ' + dur(cur.e - t) : next ? 'Начало через ' + dur(next.s - t) : 'На сегодня всё';
    }
    if (on.length) $('status').textContent = msg;
  }
  let calOpen = false, month, timer, shown;
  function turn(step) {
    const next = new Date(month.getFullYear(), month.getMonth() + step, 1);
    if (next > END || next < new Date(START.getFullYear(), START.getMonth(), 1)) return;
    month = next;
    drawCal();
    box.querySelector('.cal-grid').className = 'cal-grid ' + (step > 0 ? 'fl' : 'fr');
  }
  const box = $('cal').firstElementChild;
  function drawCal() {
    shown = date.getTime();
    const y = month.getFullYear(), m = month.getMonth(), shift = (month.getDay() + 6) % 7;
    const names = 'Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ');
    let html = `<div class="cal-head"><button data-m="-1" ${month <= START ? 'disabled' : ''}>‹</button><b>${names[m]} ${y}</b><button data-m="1" ${new Date(y, m + 1, 1) > END ? 'disabled' : ''}>›</button></div><div class="cal-grid">` +
      DOW.map((d) => `<small>${d}</small>`).join('') + '<span></span>'.repeat(shift);
    for (let d = new Date(y, m, 1); d.getMonth() === m; d = addDays(d, 1)) {
      const mark = HOLIDAYS[key(d)] ? 'hol' : EXAM[key(d)] ? 'exam' : '';
      html += `<button class="${mark}${same(d, todayDate()) ? ' today' : ''}" data-d="${d.getTime()}" aria-pressed="${same(d, date)}" ${d < START || d > END || d.getDay() === 0 ? 'disabled' : ''}>${d.getDate()}</button>`;
    }
    box.innerHTML = html + '</div>';
  }
  function setCal(v) {
    calOpen = v;
    if (v) { month = new Date(date.getFullYear(), date.getMonth(), 1); drawCal(); }
    $('cal').classList.toggle('open', v);
    $('calBtn').setAttribute('aria-expanded', v);
    update();
  }
  // быстрая перемотка: не больше 8 кадров до выбранной даты
  function fly(target) {
    clearInterval(timer);
    const from = date, diff = Math.round((target - from) / 864e5), n = Math.min(8, Math.abs(diff));
    let i = 0;
    if (n) timer = setInterval(() => {
      let d = addDays(from, Math.round(diff * ++i / n));
      if (i < n && d.getDay() === 0) d = addDays(d, Math.sign(diff));
      go(d, Math.sign(diff));
      if (i >= n) clearInterval(timer);
    }, 70);
  }
  swipe(box, turn);
  $('calBtn').onclick = () => setCal(!calOpen);
  box.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.m) { turn(+b.dataset.m); return; }
    setCal(false);
    setTimeout(() => fly(new Date(+b.dataset.d)), 300);
  };
  const order = ['news', 'home', 'settings'];
  let tab = 'home';
  document.querySelector('.tabs').onclick = (ev) => {
    const b = ev.target.closest('[data-tab]');
    if (!b || b.dataset.tab === tab) return;
    const next = b.dataset.tab, view = $('view-' + next);
    $('view-' + tab).hidden = true;
    view.hidden = false;
    if (next === 'news') { row.scrollLeft = row.scrollWidth; mark(); }
    view.dataset.from = order.indexOf(next) > order.indexOf(tab) ? 'right' : 'left';
    tab = next;
    document.querySelectorAll('.tabs button').forEach((x) => x.toggleAttribute('aria-current', x === b));
    if (calOpen) setCal(false);
    scrollTo(0, 0);
  };
  const row = $('news'), dots = $('dots');
  const list = [...NEWS].reverse(); // старые слева, свежая справа
  const flower = [0, 60, 120].map((r) => `<rect x="38" y="2" width="24" height="96" rx="12" transform="rotate(${r} 50 50)"/>`).join('');
  const shapes = [flower, '<path d="M50 2l11 33 37 15-37 15-11 33-11-33L2 50l37-15z"/>', '<circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="22"/>'];
  row.innerHTML = list.map((x, i) => `<button class="news c${i % 3}" aria-expanded="false"><svg viewBox="0 0 100 100">${shapes[i % 3]}</svg><b>${x.title}</b><span class="more"><span><small>${x.date}</small>${x.text}</span></span></button>`).join('') || '<p class="empty">Новостей пока нет</p>';
  dots.innerHTML = list.length > 1 ? list.map((x, i) => `<button aria-label="${x.title}" data-i="${i}"></button>`).join('') : '';
  const mark = () => {
    const i = Math.round(row.scrollLeft / (row.clientWidth + 10));
    [...dots.children].forEach((d, j) => d.toggleAttribute('aria-current', i === j));
    row.querySelectorAll('.news').forEach((c, j) => { if (i !== j) c.setAttribute('aria-expanded', false); });
    $('newest').hidden = i >= list.length - 1;
  };
  $('newest').onclick = () => row.scrollTo({ left: row.scrollWidth, behavior: 'smooth' });
  row.onscroll = mark;
  row.onclick = (ev) => { const c = ev.target.closest('.news'); if (c) c.setAttribute('aria-expanded', c.getAttribute('aria-expanded') !== 'true'); };
  dots.onclick = (ev) => { if (ev.target.dataset.i) row.scrollTo({ left: ev.target.dataset.i * (row.clientWidth + 10), behavior: 'smooth' }); };
  const line = ([x, y, cls = '']) => `<span class="line ${cls}"><span>${x}</span><b>${y}</b></span>`;
  const last = Object.entries(LAST).sort((x, y) => fromKey(x[1]) - fromKey(y[1])).map(([name, d]) => [name, d, fromKey(d) < todayDate() ? 'done' : '']);
  const left = last.filter((x) => !x[2]);
  const legend = [['ok', 'доставлено', 'добавленная пара'], ['bad', 'отмена', 'пара отменена'], ['bad', 'праздник', 'занятий нет'], ['ses', 'экзамен', 'в период сессии'], ['consult', 'консультация', 'перед экзаменом'], ['', '45 мин', 'половина пары'], ['last', 'последняя', 'завершающая пара']];
  const tiles = [
    ['Время пар', `с ${TIMES[0][0]}`, TIMES.map((t, i) => line([`${i + 1} пара`, `${t[0]} – ${t[3]}`])).join('')],
    ['Последние пары', left.length ? left[0][1] : 'прошли', last.map(line).join('')],
    ['Экзамены', Object.keys(EXAM)[0], Object.entries(EXAM).flatMap(([d, l]) => l.map((x) => line([`${d} в ${x.time}, ауд. ${x.room}`, x.name, fromKey(d) < todayDate() ? 'done' : '']))).join('')],
    ['Значки', legend.length, legend.map(([c, n, t]) => line([`<i class="badge ${c}">${n}</i>`, t])).join('')],
    ...INFO.map((x) => [x.title, x.rows.length, x.rows.map(line).join('')]),
  ];
  const now = todayDate(), days = (d) => Math.round((d - now) / 864e5);
  const done = Math.round(Math.max(0, Math.min(1, (now - START) / (SESSION_FROM - START))) * 100);
  const hol = Object.keys(HOLIDAYS).map((k) => [fromKey(k), k]).filter(([d]) => d >= now).sort((x, y) => x[0] - y[0])[0];
  $('blocks').innerHTML = `<div class="sem"><b>Семестр пройден на ${done}%</b><div class="bar"><i style="width:${done}%"></i></div><small>Сессия с 5 января</small></div>
    <div class="stat t1"><strong>${days(SESSION_FROM) > 0 ? days(SESSION_FROM) : '—'}</strong><span>дней до сессии</span></div>
    <div class="stat t2"><strong>${hol ? hol[1] : '—'}</strong><span>ближайший праздник</span></div>` +
    tiles.map(([t, v, body], i) => `<button class="tile t${[0, 3, 3, 3][i % 4]}" aria-expanded="false"><span class="tname">${t}</span><em>${v}</em><span class="arrow">↓</span><span class="more"><span><span class="sheetlet">${body}</span></span></span></button>`).join('');
  $('blocks').onclick = (ev) => { const t = ev.target.closest('.tile'); if (t) t.setAttribute('aria-expanded', t.getAttribute('aria-expanded') !== 'true'); };
  const opts = { teach: true, breaks: true, motion: true };
  try { Object.assign(opts, JSON.parse(localStorage.getItem('opts'))); } catch (err) {}
  document.querySelectorAll('[data-opt]').forEach((x) => {
    const k = x.dataset.opt, set = () => document.documentElement.classList.toggle('no-' + k, !opts[k]);
    x.checked = opts[k]; set();
    x.onchange = () => { opts[k] = x.checked; set(); try { localStorage.setItem('opts', JSON.stringify(opts)); } catch (err) {} };
  });
  $('share').onclick = async () => {
    const url = 'https://v1naend.github.io/grrraspisanie/';
    try { await navigator.clipboard.writeText(url); $('share').textContent = 'Ссылка скопирована'; }
    catch (err) { $('share').textContent = url; }
    setTimeout(() => { $('share').textContent = 'Скопировать ссылку'; }, 2000);
  };
  $('reset').onclick = () => { try { localStorage.removeItem('prefs2'); localStorage.removeItem('opts'); } catch (err) {} location.reload(); };
  $('version').textContent = 'Версия ' + VERSION + ', расписание от ' + UPDATED;
  document.querySelectorAll('.sum').forEach((x) => { x.onclick = () => x.setAttribute('aria-expanded', x.getAttribute('aria-expanded') !== 'true'); });
  const icon = (d) => `<svg class="bi" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  BREAKS[0][2] = icon('M7 3v18M4 3v5a3 3 0 006 0V3M17 21V3c-3 2-4 5-4 10h4');
  BREAKS[1][2] = icon('M4 9h13v5a6 6 0 01-6 6h-1a6 6 0 01-6-6zM17 11h1a3 3 0 010 6h-2M8 3v3M12 3v3');
  new MutationObserver(update).observe($('list'), { childList: true });
  update();
  render(0);
  setInterval(() => { if (same(date, todayDate()) && sheet.hidden) render(0); }, 30000);
})();
