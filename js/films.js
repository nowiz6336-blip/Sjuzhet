// Film index — 20편 그리드 + 검색/정렬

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
  'frame-compressed': 'Frame + Compr',
  'multi-perspective': 'Multi PoV',
  'reverse-memory': 'Reverse Memory',
  'fragmented': 'Fragmented',
  'branching': 'Branching',
  'memory-essay': 'Memory Essay',
  'dream-loop': 'Dream Loop',
  'nested-dreams': 'Nested Dreams',
  'chronological-long': 'Chrono Long',
  'temporal-pincer': 'Pincer',
  'photo-montage': 'Photo Montage',
  'non-linear-perception': 'Non-linear',
};

const $grid = document.getElementById('films-grid');
const $search = document.getElementById('films-search');

let query = '';
let sortKey = 'idx';

function posterCandidates(f) {
  const idx = String(f.idx).padStart(2, '0');
  const canonicalDir = `./images/${idx}_${f.id}`;
  const candidates = [
    `${canonicalDir}/poster.jpg`,
    `${canonicalDir}/poster.webp`,
    f.poster,
  ].filter(Boolean);

  return [...new Set(candidates)];
}

function posterImgMarkup(f) {
  const candidates = posterCandidates(f);
  if (!candidates.length) return '';

  return `
    <img
      class="fc-poster"
      src="${esc(candidates[0])}"
      alt="${esc(f.titleEn)}"
      loading="lazy"
      draggable="false"
      data-poster-candidates='${esc(JSON.stringify(candidates))}'
    />
  `;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => (
    { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]
  ));
}

function matches(f) {
  if (!query) return true;
  const q = query.toLowerCase();
  return [f.title, f.titleEn, f.director, f.directorEn || '']
    .some(s => s.toLowerCase().includes(q));
}

function render() {
  const visible = films
    .map((f, i) => ({ ...f, idx: i + 1 }))
    .filter(matches);

  visible.sort((a, b) => {
    const A = a[sortKey];
    const B = b[sortKey];
    if (typeof A === 'string') return A.localeCompare(B);
    return (A || 0) - (B || 0);
  });

  if (visible.length === 0) {
    $grid.innerHTML = '<li class="films-empty">No films match —</li>';
    return;
  }

  $grid.innerHTML = visible.map(f => `
    <li>
      <a class="film-card" href="./index.html#${esc(f.id)}">
        <div class="fc-thumb ${posterCandidates(f).length ? 'has-poster' : ''}">
          ${posterImgMarkup(f)}
          <span class="fc-idx">${String(f.idx).padStart(2, '0')}</span>
          ${posterCandidates(f).length ? '' : esc(f.titleEn.split(' ')[0])}
          <!-- hover overlay — 영화 메타 (Run·Points·Type) -->
          <div class="fc-overlay">
            <div class="fc-overlay-type">${esc(TYPE_LABEL[f.type] || f.type || '')}</div>
            <div class="fc-overlay-stats">
              <span><b>${f.runtime}'</b> Run</span>
              <span><b>${f.points?.length || 0}</b> Points</span>
              <span><b>${(f.storyTime.max - f.storyTime.min).toFixed(0)}${f.storyTime.unit[0]}</b> Span</span>
            </div>
          </div>
        </div>
        <div class="fc-body">
          <h3 class="fc-title">${esc(f.titleEn)}</h3>
          <div class="fc-meta">${esc(f.directorEn || f.director)} · ${f.year}</div>
        </div>
      </a>
    </li>
  `).join('');

  $grid.querySelectorAll('.fc-poster').forEach(img => {
    const tryNextPoster = () => {
      let candidates;
      try {
        candidates = JSON.parse(img.dataset.posterCandidates || '[]');
      } catch {
        candidates = [];
      }
      const currentIndex = Number(img.dataset.posterIndex || '0');
      const next = candidates[currentIndex + 1];
      if (next) {
        img.dataset.posterIndex = String(currentIndex + 1);
        img.setAttribute('src', next);
        return;
      }
      const thumb = img.closest('.fc-thumb');
      if (thumb) thumb.classList.remove('has-poster');
      img.remove();
    };

    img.dataset.posterIndex = '0';
    img.addEventListener('error', tryNextPoster);
  });
}

$search.addEventListener('input', () => {
  query = $search.value.trim();
  render();
});

document.querySelectorAll('.sort-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    sortKey = btn.dataset.sort;
    render();
  });
});

// 키보드: "/" 누르면 검색 포커스
document.addEventListener('keydown', (e) => {
  if (e.target === $search) return;
  if (e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
    e.preventDefault();
    $search.focus();
  }
});

render();
