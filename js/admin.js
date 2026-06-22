// 영화 데이터 편집기.
//
// 동작:
//   - data/films.js 로 원본 영화 로드
//   - localStorage('plot-archive-edits')에 변경분 저장
//   - 폼 입력 → state 즉시 업데이트 + 저장
//   - Export → 현재 영화 데이터를 .js 모듈 텍스트로 직렬화해 다운로드
//   - Reset → localStorage 해당 영화만 제거하고 원본 복원
//
// 한계: 브라우저는 디스크에 직접 쓸 수 없음 → 다운로드된 .js를 작가가 data/에 덮어쓰는 흐름.

import { films as sourceFilms } from '../data/films.js';

const STORAGE_KEY = 'plot-archive-edits';

// ─── 모델 ───
function loadEdits() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function saveEdits(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

const edits = loadEdits();
const films = sourceFilms.map(f => {
  const patched = edits[f.id];
  return patched ? deepMerge(structuredClone(f), patched) : structuredClone(f);
});
const filmsById = Object.fromEntries(films.map(f => [f.id, f]));

function deepMerge(target, patch) {
  if (Array.isArray(patch)) return patch;  // 배열은 통째로 교체
  if (patch && typeof patch === 'object') {
    for (const k of Object.keys(patch)) {
      target[k] = deepMerge(target[k], patch[k]);
    }
    return target;
  }
  return patch;
}

let activeId = null;

// ─── DOM ───
const $list      = document.getElementById('film-list');
const $count     = document.getElementById('film-count');
const $formEmpty = document.getElementById('form-empty');
const $formBody  = document.getElementById('form-body');
const $exportBtn = document.getElementById('export-btn');
const $resetBtn  = document.getElementById('reset-btn');
const $applyBtn  = document.getElementById('apply-btn');
const $stamp     = document.getElementById('updated-stamp');

const SHAPES = ['circle', 'square', 'diamond', 'triangle', 'pentagon', 'hexagon'];
const KINDS  = ['emphasis', 'default', 'omitted'];
const CONN_KINDS = ['progress', 'jump', 'flashback'];

// ─── 영화 리스트 ───
function renderList() {
  $count.textContent = String(films.length);
  $list.innerHTML = '';
  films.forEach((f, i) => {
    const li = document.createElement('li');
    li.dataset.id = f.id;
    li.classList.toggle('active', f.id === activeId);
    li.innerHTML = `<span class="idx">${String(i + 1).padStart(2, '0')}</span>${escapeHtml(f.titleEn)}`;
    li.addEventListener('click', () => selectFilm(f.id));
    $list.appendChild(li);
  });
}

function selectFilm(id) {
  activeId = id;
  renderList();
  renderForm();
  updateStamp();
  // ← Back to Sjuzhet 링크 — 현재 편집 중인 영화의 분석창으로 직행
  const __backLink = document.getElementById('back-to-analysis');
  if (__backLink && id) __backLink.href = `./index.html#${id}`;
}

function updateStamp() {
  if (!activeId) { $stamp.textContent = ''; return; }
  const film = filmsById[activeId];
  if (!film?.updatedAt) {
    $stamp.textContent = 'NOT YET APPLIED';
    $stamp.classList.remove('fresh');
    return;
  }
  const d = new Date(film.updatedAt);
  const fmt = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
            + ` ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  $stamp.textContent = `LAST APPLIED ${fmt}`;
  // 5분 이내면 fresh 표시
  const fresh = (Date.now() - d.getTime()) < 5 * 60 * 1000;
  $stamp.classList.toggle('fresh', fresh);
}
function pad2(n) { return String(n).padStart(2, '0'); }

// ─── 폼 ───
function renderForm() {
  const film = filmsById[activeId];
  if (!film) {
    $formEmpty.hidden = false;
    $formBody.hidden  = true;
    return;
  }
  $formEmpty.hidden = true;
  $formBody.hidden  = false;

  // 기본 필드 binding
  $formBody.querySelectorAll('[data-bind]').forEach(el => {
    const path = el.dataset.bind;
    const v = getPath(film, path);
    if (el.tagName === 'SELECT') {
      el.value = v ?? '';
    } else {
      el.value = v ?? '';
    }
    el.oninput = () => {
      setPath(film, path, coerce(el, el.value));
      persist(film);
    };
  });

  renderEvents(film);
  renderPeriods(film);
  renderPoints(film);
  renderConnections(film);
}

function renderEvents(film) {
  const tbody = document.querySelector('#tbl-events tbody');
  tbody.innerHTML = '';
  (film.events || []).forEach((ev, i) => {
    tbody.appendChild(rowTr([
      input(ev, 'id', film),
      input(ev, 'label', film),
      input(ev, 'color', film, { type: 'color' }),
      delBtn(film.events, i, film),
    ]));
  });
}
function renderPeriods(film) {
  const tbody = document.querySelector('#tbl-periods tbody');
  tbody.innerHTML = '';
  (film.periods || []).forEach((p, i) => {
    tbody.appendChild(rowTr([
      input(p, 'id', film),
      input(p, 'label', film),
      input(p, 'labelEn', film),
      select(p, 'shape', SHAPES, film),
      delBtn(film.periods, i, film),
    ]));
  });
}
function renderPoints(film) {
  const tbody = document.querySelector('#tbl-points tbody');
  tbody.innerHTML = '';
  const periodOpts = ['', ...(film.periods || []).map(p => p.id)];
  const eventOpts  = ['', ...(film.events  || []).map(e => e.id)];
  (film.points || []).forEach((p, i) => {
    tbody.appendChild(rowTr([
      input(p, 'id', film),
      input(p, 'filmTime', film, { type: 'number', step: 'any' }),
      input(p, 'storyTime', film, { type: 'number', step: 'any' }),
      select(p, 'kind', KINDS, film),
      select(p, 'periodId', periodOpts, film),
      select(p, 'eventId', eventOpts, film),
      input(p, 'label', film),
      input(p, 'description', film, { textarea: true }),
      delBtn(film.points, i, film),
    ]));
  });
}
function renderConnections(film) {
  const tbody = document.querySelector('#tbl-connections tbody');
  tbody.innerHTML = '';
  const pointOpts = ['', ...(film.points || []).map(p => p.id)];
  (film.connections || []).forEach((c, i) => {
    tbody.appendChild(rowTr([
      select(c, 'from', pointOpts, film),
      select(c, 'to', pointOpts, film),
      select(c, 'kind', CONN_KINDS, film),
      delBtn(film.connections, i, film),
    ]));
  });
}

// ─── 셀 헬퍼 ───
function rowTr(cells) {
  const tr = document.createElement('tr');
  cells.forEach(c => {
    const td = document.createElement('td');
    td.appendChild(c);
    tr.appendChild(td);
  });
  return tr;
}
function input(obj, key, film, opts = {}) {
  const el = opts.textarea
    ? document.createElement('textarea')
    : document.createElement('input');
  if (opts.type) el.type = opts.type;
  if (opts.step) el.step = opts.step;
  if (opts.textarea) el.rows = 1;
  el.value = obj[key] ?? '';
  el.oninput = () => {
    obj[key] = coerce(el, el.value);
    persist(film);
  };
  return el;
}
function select(obj, key, options, film) {
  const sel = document.createElement('select');
  options.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o;
    opt.textContent = o || '—';
    sel.appendChild(opt);
  });
  sel.value = obj[key] ?? '';
  sel.onchange = () => {
    obj[key] = sel.value || undefined;
    persist(film);
  };
  return sel;
}
function delBtn(arr, idx, film) {
  const b = document.createElement('button');
  b.className = 'del';
  b.type = 'button';
  b.textContent = '×';
  b.title = 'Delete row';
  b.onclick = () => {
    arr.splice(idx, 1);
    persist(film);
    renderForm();
  };
  return b;
}

// ─── 행 추가 ───
document.querySelectorAll('[data-add]').forEach(btn => {
  btn.addEventListener('click', () => {
    const film = filmsById[activeId];
    if (!film) return;
    const kind = btn.dataset.add;
    const arr = (film[kind] ||= []);
    arr.push(blankRow(kind, arr.length, film));
    persist(film);
    renderForm();
  });
});

function blankRow(kind, idx, film) {
  if (kind === 'events') {
    return { id: `event-${idx + 1}`, label: '새 사건', color: '#E53935' };
  }
  if (kind === 'periods') {
    return { id: `period-${idx + 1}`, label: '새 시기', labelEn: 'NEW PERIOD', shape: 'circle' };
  }
  if (kind === 'points') {
    return {
      id: `p${idx + 1}`,
      filmTime: 0,
      storyTime: film.storyTime?.min ?? 0,
      kind: 'emphasis',
      label: '새 점',
    };
  }
  if (kind === 'connections') {
    return { from: '', to: '', kind: 'progress' };
  }
  return {};
}

// ─── 값 변환 / 경로 ───
function coerce(el, v) {
  if (el.type === 'number') {
    if (v === '') return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  }
  return v;
}
function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function setPath(obj, path, val) {
  const parts = path.split('.');
  let o = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (o[parts[i]] == null) o[parts[i]] = {};
    o = o[parts[i]];
  }
  o[parts[parts.length - 1]] = val;
}

// ─── 영구화 (localStorage) ───
function persist(film) {
  // 영화 전체를 그대로 저장 — 어느 부분이 바뀌었든 안전
  edits[film.id] = film;
  saveEdits(edits);
}

// ─── Apply ───
// 현재 영화의 updatedAt을 갱신하고 localStorage 동기화 → 메인 분석 페이지에 반영.
$applyBtn.addEventListener('click', () => {
  if (!activeId) return alert('영화를 먼저 선택');
  const film = filmsById[activeId];
  film.updatedAt = new Date().toISOString();
  edits[film.id] = film;
  saveEdits(edits);
  // 같은 탭에 storage event는 안 떨어지므로 강제 trigger
  try {
    window.dispatchEvent(new StorageEvent('storage', {
      key: STORAGE_KEY,
      newValue: JSON.stringify(edits),
    }));
  } catch {}
  updateStamp();
  showToast(`Applied — ${film.titleEn}`);
});

function showToast(msg) {
  let t = document.querySelector('.apply-toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'apply-toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => t.classList.remove('show'), 1800);
}

// ─── Export ───
$exportBtn.addEventListener('click', () => {
  const film = filmsById[activeId];
  if (!film) return alert('영화를 먼저 선택');
  const text = serializeFilm(film);
  const blob = new Blob([text], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${film.id}.js`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// films.js의 import 변수명과 정확히 일치하도록 명시 매핑.
// 새 영화 추가 시 여기에 같이 등록.
const EXPORT_NAMES = {
  'pulp-fiction': 'pulpFiction',
  'memento': 'memento',
  'peppermint-candy': 'peppermintCandy',
  'jeanne-dielman': 'jeanneDielman',
  'forrest-gump': 'forrestGump',
  'citizen-kane': 'citizenKane',
  'rashomon': 'rashomon',
  'eternal-sunshine': 'eternalSunshine',
  '21-grams': 'twentyOneGrams',
  'irreversible': 'irreversible',
  'run-lola-run': 'runLolaRun',
  'annie-hall': 'annieHall',
  'godfather-2': 'godfather2',
  'mulholland-drive': 'mulhollandDrive',
  'oldboy': 'oldboy',
  'inception': 'inception',
  'boyhood': 'boyhood',
  'tenet': 'tenet',
  'la-jetee': 'laJetee',
  'arrival': 'arrival',
};

function serializeFilm(film) {
  // camelCase export 이름
  const exportName = EXPORT_NAMES[film.id] || toCamel(film.id);
  const pretty = JSON.stringify(film, null, 2)
    // ID 같은 객체 key를 unquoted 처럼 보이게 — 비미관 정리 (선택)
    .replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:');
  return `// ${film.titleEn} — exported from Editor (${new Date().toISOString().slice(0, 10)})
//
// 사용: data/${film.id}.js 에 덮어쓰기.

export const ${exportName} = ${pretty};
`;
}

function toCamel(kebab) {
  return kebab
    .split('-')
    .map((s, i) => i === 0 ? s : s[0].toUpperCase() + s.slice(1))
    .join('')
    .replace(/^(\d)/, '_$1');  // 숫자로 시작하면 _ prefix (예: 21-grams)
}

// ─── Reset ───
$resetBtn.addEventListener('click', () => {
  if (!activeId) return;
  if (!confirm('이 영화의 편집 내용을 원본으로 되돌립니다.')) return;
  delete edits[activeId];
  saveEdits(edits);
  const orig = sourceFilms.find(f => f.id === activeId);
  if (orig) {
    Object.keys(filmsById[activeId]).forEach(k => delete filmsById[activeId][k]);
    Object.assign(filmsById[activeId], structuredClone(orig));
  }
  renderForm();
});

// ─── utils ───
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => (
    { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]
  ));
}

// ─── 초기 ───
renderList();
// URL hash 가 있으면 해당 영화 선택 (분석창 → Editor 진입 동선)
const __initialHash = (location.hash || '').replace(/^#/, '').split('/')[0];
if (__initialHash && films.find(f => f.id === __initialHash)) {
  selectFilm(__initialHash);
} else if (films.length > 0) {
  selectFilm(films[0].id);
}
