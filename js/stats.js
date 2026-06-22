// 통계 페이지 — 전 영화 cross-comparison.
//   - 요약: 합계, 평균
//   - 차트 1: Runtime vs Story-span ratio (scatter)
//   - 차트 2: Point density (bar)
//   - 표: 정렬 가능

import { films as sourceFilms } from '../data/films.js';

const STORAGE_KEY = 'plot-archive-edits';
function loadEdits() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
const edits = loadEdits();
const films = sourceFilms.map(f => {
  const patched = edits[f.id];
  return patched ? structuredClone(patched) : structuredClone(f);
});

const TYPE_LABEL = {
  'closed-loop': 'Closed Loop',
  'double-line': 'Double Timeline',
  'reverse': 'Pure Reverse',
  'realtime': 'Real-time',
  'frame-compressed': 'Frame+Compr',
  'multi-perspective': 'Multi-PoV',
  'reverse-memory': 'Rev. Memory',
  'fragmented': 'Fragmented',
  'branching': 'Branching',
  'memory-essay': 'Memory Essay',
  'dream-loop': 'Dream Loop',
  'nested-dreams': 'Nested Dreams',
  'chronological-long': 'Chrono-Long',
  'temporal-pincer': 'Pincer',
  'photo-montage': 'Photo Montage',
  'non-linear-perception': 'Non-linear',
};

// ─── 요약 ───
function renderSummary() {
  const totals = {
    films: films.length,
    points: films.reduce((s, f) => s + (f.points?.length || 0), 0),
    periods: films.reduce((s, f) => s + (f.periods?.length || 0), 0),
    runtime: films.reduce((s, f) => s + (f.runtime || 0), 0),
    shots: films.reduce((s, f) => s + (f.totalShots || 0), 0),
  };
  const cards = [
    { label: 'Films',       value: totals.films,   unit: '' },
    { label: 'Time Points', value: totals.points,  unit: '' },
    { label: 'Periods',     value: totals.periods, unit: '' },
    { label: 'Total Run',   value: (totals.runtime / 60).toFixed(1), unit: 'HRS' },
    { label: 'Total Shots', value: totals.shots.toLocaleString(),    unit: '' },
  ];
  const root = document.getElementById('summary');
  root.innerHTML = cards.map(c => `
    <div class="summary-card">
      <div class="label">${c.label}</div>
      <div class="value">${c.value}<span class="unit">${c.unit}</span></div>
    </div>
  `).join('');
}

// ─── 차트 1: Scatter (Runtime × Story Span) ───
function renderScatter() {
  const root = document.getElementById('chart-scatter');
  const w = root.clientWidth, h = root.clientHeight;
  const M = { l: 40, r: 16, t: 16, b: 28 };
  const pw = w - M.l - M.r, ph = h - M.t - M.b;

  const data = films.map(f => {
    const span = f.storyTime.max - f.storyTime.min;
    // 정규화: span / runtime (분당 스토리 시간 단위)
    return {
      id: f.id,
      title: f.titleEn,
      x: f.runtime,
      y: span / Math.max(f.runtime, 1),
    };
  });
  const xMin = 0, xMax = Math.max(...data.map(d => d.x)) * 1.05;
  const yMin = 0, yMax = Math.max(...data.map(d => d.y)) * 1.1;
  const xs = v => M.l + (v - xMin) / (xMax - xMin) * pw;
  const ys = v => M.t + ph - (v - yMin) / (yMax - yMin) * ph;

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  // 축
  const axisG = document.createElementNS(NS, 'g');
  axisG.setAttribute('class', 'axis');
  // X
  appendLine(axisG, M.l, M.t + ph, M.l + pw, M.t + ph, '#444');
  // Y
  appendLine(axisG, M.l, M.t, M.l, M.t + ph, '#444');
  // X ticks
  for (let i = 0; i <= 4; i++) {
    const v = xMin + (xMax - xMin) * i / 4;
    const x = xs(v);
    appendLine(axisG, x, M.t + ph, x, M.t + ph + 4, '#444');
    appendText(axisG, x, M.t + ph + 16, `${Math.round(v)}`, 'middle');
  }
  // Y ticks
  for (let i = 0; i <= 3; i++) {
    const v = yMin + (yMax - yMin) * i / 3;
    const y = ys(v);
    appendLine(axisG, M.l - 4, y, M.l, y, '#444');
    appendText(axisG, M.l - 8, y + 3, v.toFixed(2), 'end');
  }
  svg.appendChild(axisG);

  // 점
  for (const d of data) {
    const a = document.createElementNS(NS, 'a');
    a.setAttribute('href', `./index.html#${d.id}`);
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', xs(d.x));
    c.setAttribute('cy', ys(d.y));
    c.setAttribute('r', 4);
    c.setAttribute('fill', '#F4D300');
    c.setAttribute('class', 'dot');
    const title = document.createElementNS(NS, 'title');
    title.textContent = `${d.title} — ${d.x} min, span ratio ${d.y.toFixed(2)}`;
    c.appendChild(title);
    a.appendChild(c);
    svg.appendChild(a);
  }
  root.innerHTML = '';
  root.appendChild(svg);
}

// ─── 차트 2: Density bar (points / totalShots) ───
function renderDensity() {
  const root = document.getElementById('chart-density');
  const w = root.clientWidth, h = root.clientHeight;
  const M = { l: 8, r: 16, t: 16, b: 28 };
  const pw = w - M.l - M.r, ph = h - M.t - M.b;

  const data = films.map(f => ({
    id: f.id,
    title: f.titleEn,
    short: f.titleEn.split(' ').slice(0, 2).join(' '),
    points: f.points?.length || 0,
    shots: Math.max(f.totalShots || 0, f.points?.length || 0),
  })).sort((a, b) => (b.points / b.shots) - (a.points / a.shots));

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  const barH = Math.max((ph - data.length * 2) / data.length, 6);
  const maxRatio = Math.max(...data.map(d => d.points / d.shots));

  data.forEach((d, i) => {
    const ratio = d.points / d.shots;
    const barW = (ratio / maxRatio) * (pw * 0.75);
    const y = M.t + i * (barH + 2);
    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('x', M.l);
    rect.setAttribute('y', y);
    rect.setAttribute('width', barW);
    rect.setAttribute('height', barH);
    rect.setAttribute('fill', '#F4D300');
    rect.setAttribute('class', 'bar');
    const title = document.createElementNS(NS, 'title');
    title.textContent = `${d.title}: ${d.points}/${d.shots} (${(ratio * 100).toFixed(1)}%)`;
    rect.appendChild(title);
    svg.appendChild(rect);
    // 라벨
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', M.l + barW + 6);
    t.setAttribute('y', y + barH * 0.72);
    t.setAttribute('class', 'label');
    t.textContent = d.short;
    svg.appendChild(t);
  });
  root.innerHTML = '';
  root.appendChild(svg);
}

function appendLine(g, x1, y1, x2, y2, stroke) {
  const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', x1); l.setAttribute('y1', y1);
  l.setAttribute('x2', x2); l.setAttribute('y2', y2);
  l.setAttribute('stroke', stroke || '#444');
  g.appendChild(l);
}
function appendText(g, x, y, str, anchor) {
  const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  t.setAttribute('x', x); t.setAttribute('y', y);
  if (anchor) t.setAttribute('text-anchor', anchor);
  t.textContent = str;
  g.appendChild(t);
}

// ─── 표 ───
let sortKey = 'idx';
let sortDir = 1;

function renderTable() {
  const tbody = document.querySelector('#film-table tbody');
  const rows = films.map((f, i) => ({
    idx: i + 1,
    titleEn: f.titleEn,
    director: f.directorEn || f.director,
    year: f.year,
    runtime: f.runtime,
    type: TYPE_LABEL[f.type] || f.type || '',
    points: f.points?.length || 0,
    periods: f.periods?.length || 0,
    events: f.events?.length || 0,
    span: (f.storyTime.max - f.storyTime.min).toFixed(1) + ' ' + f.storyTime.unit,
    spanNum: f.storyTime.max - f.storyTime.min,
    totalShots: f.totalShots || 0,
    id: f.id,
  }));
  rows.sort((a, b) => {
    let A = a[sortKey], B = b[sortKey];
    if (sortKey === 'span') { A = a.spanNum; B = b.spanNum; }
    if (typeof A === 'string') return A.localeCompare(B) * sortDir;
    return (A - B) * sortDir;
  });
  tbody.innerHTML = rows.map(r => `
    <tr>
      <td class="idx">${String(r.idx).padStart(2, '0')}</td>
      <td><a href="./index.html#${r.id}">${r.titleEn}</a></td>
      <td>${r.director}</td>
      <td>${r.year}</td>
      <td>${r.runtime} min</td>
      <td class="muted">${r.type}</td>
      <td>${r.points}</td>
      <td>${r.periods}</td>
      <td>${r.events}</td>
      <td>${r.span}</td>
      <td>${r.totalShots.toLocaleString()}</td>
    </tr>
  `).join('');
  // 헤더 표시
  document.querySelectorAll('#film-table th').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
    if (th.dataset.sort === sortKey) {
      th.classList.add(sortDir > 0 ? 'sort-asc' : 'sort-desc');
    }
  });
}

document.querySelectorAll('#film-table th').forEach(th => {
  th.addEventListener('click', () => {
    const key = th.dataset.sort;
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = 1; }
    renderTable();
  });
});

// ─── 초기 + 리사이즈 ───
function renderAll() {
  renderSummary();
  renderScatter();
  renderDensity();
  renderTable();
}

renderAll();
window.addEventListener('resize', () => {
  renderScatter();
  renderDensity();
});
