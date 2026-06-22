// 앱 진입점 — 랜딩(원형 갤러리) ↔ 다이어그램 뷰 라우팅.

import { films as sourceFilms } from '../data/films.js?v=v6-0010';
import { renderFilm } from './diagram.js?v=v6-0072';
import { shapePath } from './shapes.js?v=v6-0010';

// ─── 편집기 patch를 source에 merge ───
// admin.html에서 저장한 변경분(localStorage)을 메인 분석 페이지에 반영.
const STORAGE_KEY = 'plot-archive-edits';

function loadEdits() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

function buildFilms() {
  const edits = loadEdits();
  return sourceFilms.map(f => {
    const patched = edits[f.id];
    if (!patched) return structuredClone(f);

    // Deep-merge: source 를 base, patched 가 위에 덮어쓰되,
    // points 는 id 매칭으로 필드 단위 merge → source 의 신규 필드(image 등)가 보존됨.
    const merged = { ...structuredClone(f), ...structuredClone(patched) };
    if (Array.isArray(f.points) && Array.isArray(patched.points)) {
      const sourceById = Object.fromEntries(f.points.map(p => [p.id, p]));
      merged.points = patched.points.map(pp => {
        const sp = sourceById[pp.id];
        return sp ? { ...structuredClone(sp), ...structuredClone(pp) } : structuredClone(pp);
      });
    }
    return merged;
  });
}

let films = buildFilms();
let filmsById = Object.fromEntries(films.map(f => [f.id, f]));

// 다른 탭(에디터)에서 저장 변경 시 자동 반영
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  films = buildFilms();
  filmsById = Object.fromEntries(films.map(f => [f.id, f]));
  if (state.view === 'landing') buildRing();
  else if (state.view === 'diagram') renderDiagram();
});

const state = {
  view: 'intro',                // 'intro' | 'landing' | 'diagram'
  currentFilmId: null,
  scaleMode: 'log',             // 'linear' | 'log' | 'normalize' — 기본 로그
  compression: 1,               // 0..1 — 기본 최대 (로그)
  shotCount: 0,                 // 현재 표시할 총 점 수 (정의된 점 수 ~ totalShots)
  timeZoom: 1,                  // 1..5 — 가로축 확대 배수
  selectedPointId: null,        // 클릭으로 선택된 점
  ringRotation: 0,              // 3D 캐러셀 Y회전 각 (deg)
  activeRingIdx: 0,
};

// ─── 3D 캐러셀 설정 ───
const RING_TILT   = 0;         // deg, 0 = 정면 중앙 시점 (틸트 없음)
const PLACEHOLDER_COUNT = 0;    // 영화 100편 가득 — 빈 슬롯 없음
const TOTAL_SLOTS = films.length + PLACEHOLDER_COUNT;
const ANGLE_STEP  = 360 / TOTAL_SLOTS;
// 슬롯 수가 늘어도 인접 카드 화면상 간격을 ~175px 로 유지 → 슬롯↑ 일수록 R 자동 확장.
// 100슬롯(3.6°) → R 약 2786. 카드 폭 키운 만큼 간격도 키워서 겹침 방지.
const DESIRED_GAP_PX = 175;
const RING_RADIUS = Math.max(
  600,
  Math.round(DESIRED_GAP_PX / Math.sin(ANGLE_STEP * Math.PI / 180))
);
// perspective 비율 R × 3 → 정면 카드 perspective 확대 ≈ 1.5배 (이전 2.5 → 1.67).
// 확대 효과 줄이고 카드 폭 자체를 키우는 방향 → 옆 카드가 정면과 겹치지 않음.
const RING_PERSPECTIVE = Math.max(1500, Math.round(RING_RADIUS * 3.0));
// 영화는 앞쪽 슬롯에, 빈슬롯은 뒤쪽에
const FILM_SLOTS  = films.map((_, i) => i);
const FILM_BY_SLOT = {};
FILM_SLOTS.forEach((slot, i) => { FILM_BY_SLOT[slot] = films[i]; });

function selectPoint(id) {
  state.selectedPointId = (state.selectedPointId === id) ? null : id;
  // URL deep link 갱신 — hashchange 발생 안 하도록 replaceState
  if (state.currentFilmId) {
    const hash = state.selectedPointId
      ? `#${state.currentFilmId}/${state.selectedPointId}`
      : `#${state.currentFilmId}`;
    history.replaceState(null, '', hash);
  }
  renderDiagram();
}

// ─── DOM ───
const $intro        = document.getElementById('view-intro');
const $introStage   = document.getElementById('intro-stage');
const $introEnter   = document.getElementById('intro-enter');
const $landing      = document.getElementById('view-landing');
const $diagram      = document.getElementById('view-diagram');
const $ring         = document.getElementById('landing-ring');
const $previewTitle = document.getElementById('preview-title');
const $previewMeta  = document.getElementById('preview-meta');
const $previewType  = document.getElementById('preview-type');
const $landingTabLinks = document.querySelectorAll('.landing-nav [data-tab]');
const $filmEnterOverlay = document.getElementById('film-enter-overlay');
const $filmEnterTitle = document.getElementById('film-enter-title');

const $backBtn      = document.getElementById('back-btn');
const $filmTitle    = document.getElementById('film-title');
const $filmNote     = document.getElementById('film-note');
const $archiveId    = document.getElementById('archive-id');
const $headerRight  = document.getElementById('film-meta-rows');
const $structuralMeta = document.getElementById('structural-meta');
const $lastUpdated    = document.getElementById('last-updated');
const $densitySlider  = document.getElementById('density-slider');
const $densityReadout = document.getElementById('density-readout');
const $timezoomSlider = document.getElementById('timezoom-slider');
const $timezoomReadout= document.getElementById('timezoom-readout');
const $activeNode     = document.getElementById('active-node');
const $svg          = document.getElementById('diagram');
const $slider       = document.getElementById('compression-slider');
const $sliderVal    = document.getElementById('compression-value');
const $btnLinear    = document.getElementById('mode-linear');
const $btnLog       = document.getElementById('mode-log');
const $btnMax       = document.getElementById('mode-max');
const $legendEvents = document.getElementById('legend-events');
const $legendPeriods= document.getElementById('legend-periods');
const $search       = document.getElementById('film-search');
const $searchStatus = document.getElementById('search-status');
const $navSearchBtn = document.getElementById('nav-search-btn');
const $cursorReadout = document.getElementById('cursor-readout');
const $pointTooltip = document.getElementById('point-tooltip');
const $prevFilmBtn  = document.getElementById('prev-film-btn');
const $nextFilmBtn  = document.getElementById('next-film-btn');
const $exportSvgBtn = document.getElementById('export-svg-btn');
const $exportPngBtn = document.getElementById('export-png-btn');
const $shareBtn     = document.getElementById('share-btn');
const $gridBtn      = document.getElementById('grid-btn');
const $filmSubtitle = document.getElementById('film-subtitle');
const $bpFrom = document.getElementById('bp-from');
const $bpTo   = document.getElementById('bp-to');
const $bpRun  = document.getElementById('bp-run');
const $bpDir  = document.getElementById('bp-dir');
const $bpYear = document.getElementById('bp-year');
const $bpPts  = document.getElementById('bp-pts');
const $bpStubNum = document.getElementById('bp-stub-num');
const $sideRotate = document.getElementById('side-rotate');
const $figRef     = document.getElementById('fig-ref');
const $figRefBot  = document.getElementById('fig-ref-bottom');
const $periodStrip= document.getElementById('period-strip');
const $sceneDetail = document.getElementById('scene-detail');
const $sdRef = document.getElementById('sd-ref');
const $sdTitle = document.getElementById('sd-title');
const $sdClose = document.getElementById('sd-close');
const $sdPrev = document.getElementById('sd-prev');
const $sdNext = document.getElementById('sd-next');
const $sdBp = document.getElementById('sd-bp');
const $sdPeriod = document.getElementById('sd-period');
const $sdEvent = document.getElementById('sd-event');
const $sdCoords = document.getElementById('sd-coords');
const $sdImage = document.getElementById('sd-image');
const $sdId = document.getElementById('sd-id');
const $sdLabel = document.getElementById('sd-label');
const $sdQuote = document.getElementById('sd-quote');
const $sdDescription = document.getElementById('sd-description');
const $sdAdjacent = document.getElementById('sd-adjacent');
const $sdSiblings = document.getElementById('sd-siblings');
const $sdEventKin = document.getElementById('sd-event-kin');
const $sdMini = document.getElementById('sd-mini-timeline');
const $sdMiniCurrent = $sdMini?.querySelector('.sd-mini-current');
const $sdMiniTrack = $sdMini?.querySelector('.sd-mini-track');
const $sdCoordReadout = document.getElementById('sd-coord-readout');
const $sdRibbon = document.getElementById('sd-ribbon');
const $sdFigures = document.getElementById('sd-figures');
const $sequenceModal = document.getElementById('sequence-modal');
const $smTitle = document.getElementById('sm-title');
const $smMeta = document.getElementById('sm-meta');
const $smGrid = document.getElementById('sm-grid');
const $smClose = document.getElementById('sm-close');
// FIG_04 deep zoom
const $sceneZoom    = document.getElementById('scene-zoom');
const $szRef        = document.getElementById('sz-ref');
const $szTitle      = document.getElementById('sz-title');
const $szSub        = document.getElementById('sz-sub');
const $szPrev       = document.getElementById('sz-prev');
const $szNext       = document.getElementById('sz-next');
const $szBack       = document.getElementById('sz-back');
const $szVerticalId = document.getElementById('sz-vertical-id');
const $szImageWrap  = document.getElementById('sz-image-wrap');
const $szCapId      = document.getElementById('sz-cap-id');
const $szCapLabel   = document.getElementById('sz-cap-label');
const $szKvRecord   = document.getElementById('sz-kv-record');
const $szQuote      = document.getElementById('sz-quote');
const $szQuoteEmpty = document.getElementById('sz-quote-empty');
const $szDescription= document.getElementById('sz-description');
const $szKvCoords   = document.getElementById('sz-kv-coords');
const $szCoordReadout = document.getElementById('sz-coord-readout');

function initDossierToggles() {
  const sections = Array.from(document.querySelectorAll('[data-dossier-section]'));

  function closeSection(section) {
    section.classList.remove('is-open');
    const toggle = section.querySelector('.fr-dos-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function openSection(section) {
    sections.forEach(other => { if (other !== section) closeSection(other); });
    section.classList.add('is-open');
    const toggle = section.querySelector('.fr-dos-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  sections.forEach(section => {
    const toggle = section.querySelector('.fr-dos-toggle');
    if (!toggle || toggle.dataset.bound === '1') return;
    toggle.dataset.bound = '1';
    closeSection(section);
    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = section.classList.contains('is-open');
      if (isOpen) closeSection(section);
      else openSection(section);
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-dossier-section]')) return;
    sections.forEach(closeSection);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') sections.forEach(closeSection);
  });
}

// 영화 서사 용어 — 실제 narratology / film theory 용어로 통일된 14 categories
const TYPE_LABEL = {
  'linear':                'Linear',                    // 선형 (시간 순)
  'reverse-chronology':    'Reverse Chronology',        // 역순 (Memento, Irreversible)
  'flashback':             'Flashback',                 // 회상 삽입
  'frame-narrative':       'Frame Narrative',           // 액자식 (story-within-story)
  'multiple-timeline':     'Multiple Timeline',         // 다중 시간선 (Run Lola Run)
  'multiple-perspective':  'Multiple Perspective',      // 다중 시점 (Rashomon effect)
  'hyperlink':             'Hyperlink Cinema',          // 하이퍼링크 (Ebert 용어, Crash·Babel)
  'time-loop':             'Time Loop',                 // 시간 루프 (Groundhog Day)
  'closed-loop':           'Closed Loop',               // 닫힌 고리 (Pulp Fiction)
  'mobius':                'Möbius Structure',          // 뫼비우스 (Lost Highway, Mulholland Dr.)
  'time-travel':           'Time Travel',               // 시간 여행
  'memory-collage':        'Memory Collage',            // 기억 조각 (Eternal Sunshine)
  'unreliable-narrator':   'Unreliable Narrator',       // 신빙성 없는 화자 (Fight Club)
  'real-time':             'Real Time',                 // 실시간
};

const LANDING_TAB_COPY = {
  info: {
    title: 'Hwang Jiwon',
    meta: [
      '사회문화적 스튜디오(3)',
      '홍익대학교 시각디자인과',
      'nowiz6336@gmail.com',
      '',
      'Sjuzhet는 스토리 시간과 플롯 시간의 좌표를 기록하는 아카이브다.',
    ].join('\n'),
    type: 'ARCHIVE AUTHOR · RESEARCH',
  },
  contact: {
    title: 'Contact',
    meta: [
      'nowiz6336@gmail.com',
      '',
      'For research, exhibition, and archive inquiries.',
    ].join('\n'),
    type: 'EMAIL',
  },
};

// ─── 랜딩 — 3D 카드 캐러셀 ───
let $ringInner = null;

function buildRing() {
  $ring.innerHTML = '';
  $ring.style.setProperty('--tilt', `${RING_TILT}deg`);
  $ring.style.perspective = `${RING_PERSPECTIVE}px`;     // 슬롯 수 적응형 깊이

  const stage = document.createElement('div');
  stage.className = 'ring-stage';

  const inner = document.createElement('div');
  inner.className = 'ring-inner';
  inner.style.setProperty('--rot', `${state.ringRotation}deg`);
  $ringInner = inner;

  for (let i = 0; i < TOTAL_SLOTS; i++) {
    const film = FILM_BY_SLOT[i];

    const item = document.createElement('button');
    item.className = film ? 'ring-item film' : 'ring-item empty';
    item.type = 'button';
    item.style.setProperty('--i-angle', `${i * ANGLE_STEP}deg`);
    item.style.setProperty('--ring-radius', `${RING_RADIUS}px`);
    item.setAttribute('data-slot', String(i));
    if (film) item.setAttribute('data-film-id', film.id);

    const thumb = document.createElement('div');
    thumb.className = 'ring-thumb';

    if (film) {
      // 실제 영화 카드: 포스터가 있으면 이미지, 없으면 큰 번호만
      const filmIdx = films.indexOf(film);
      if (film.poster) {
        thumb.classList.add('has-poster');
        const img = document.createElement('img');
        img.className = 'ring-poster';
        img.src = film.poster;
        img.alt = film.titleEn || film.title || '';
        img.loading = 'lazy';
        img.draggable = false;
        thumb.appendChild(img);
        const num = document.createElement('div');
        num.className = 'ring-thumb-num';
        num.textContent = String(filmIdx + 1).padStart(2, '0');
        thumb.appendChild(num);
      } else {
        thumb.textContent = String(filmIdx + 1).padStart(2, '0');
      }
    } else {
      // 빈 슬롯 — "NOT YET" 박힘
      const tag = document.createElement('div');
      tag.className = 'thumb-tag';
      tag.textContent = 'NOT YET';
      thumb.appendChild(tag);

      const slot = document.createElement('div');
      slot.className = 'thumb-slot';
      slot.textContent = String(i + 1).padStart(2, '0');
      thumb.appendChild(slot);
    }
    item.appendChild(thumb);

    if (film) {
      const label = document.createElement('div');
      label.className = 'ring-label';
      label.textContent = film.titleEn;
      item.appendChild(label);

      const meta = document.createElement('div');
      meta.className = 'ring-meta';
      meta.textContent = `${film.directorEn || film.director} · ${film.year}`;
      item.appendChild(meta);
    }

    // 카드 클릭 — 어떤 카드든 영화면 진입. blur + fade 만, 제목 비행 skip
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!film) return;        // 빈 슬롯은 무시
      if (i === state.activeRingIdx) {
        enterFilm(film.id, { skipTitleAnimation: true });
      } else {
        rotateToIndex(i);
        clearTimeout(window._ringEnterTimer);
        // 회전 시간 단축 — blur 로 가려지니 안 보임
        window._ringEnterTimer = setTimeout(() => enterFilm(film.id, { skipTitleAnimation: true }), 180);
      }
    });

    inner.appendChild(item);
  }

  stage.appendChild(inner);
  $ring.appendChild(stage);

  updateActiveCard();
  updateCardVisuals();
}

function applyRingRotation() {
  if (!$ringInner) return;
  $ringInner.style.setProperty('--rot', `${state.ringRotation}deg`);
  scheduleVisualUpdate();
}

// 카드별 opacity = cos(worldAngle) 기반 — 정면은 진하게, 옆/뒤로 갈수록 흐려짐.
let visualRAF = null;
function scheduleVisualUpdate() {
  if (visualRAF) return;
  visualRAF = requestAnimationFrame(() => {
    visualRAF = null;
    updateCardVisuals();
  });
}
function updateCardVisuals() {
  if (!$ringInner) return;
  const items = $ringInner.children;
  for (let i = 0; i < items.length; i++) {
    const worldAngle = i * ANGLE_STEP + state.ringRotation;
    const normalized = ((worldAngle + 540) % 360) - 180;   // -180..180
    const angleAbs = Math.abs(normalized);

    // 보이는 카드 수를 슬롯 수와 무관하게 일정 유지: 중앙+±3 또렷, ±4 fade.
    // 임계각은 ANGLE_STEP 의 배수 — 100슬롯이면 자동으로 좁아지고, 20슬롯이면 자동으로 넓어짐.
    const A1 = ANGLE_STEP;       // ±1 boundary
    const A2 = ANGLE_STEP * 2;   // ±2 boundary
    const A3 = ANGLE_STEP * 3;   // ±3 boundary
    const A4 = ANGLE_STEP * 4;   // fade end
    let opacity;
    if (angleAbs <= A1) {
      opacity = 1.0;                                   // 중앙·±1
    } else if (angleAbs <= A2) {
      opacity = 1.0 - (angleAbs - A1) / (A2 - A1) * 0.30;   // 1.0 → 0.70  (±2)
    } else if (angleAbs <= A3) {
      opacity = 0.70 - (angleAbs - A2) / (A3 - A2) * 0.35;  // 0.70 → 0.35 (±3)
    } else if (angleAbs < A4) {
      opacity = 0.35 * (1 - (angleAbs - A3) / (A4 - A3));   // 0.35 → 0    (그 너머 fade)
    } else {
      opacity = 0;
    }

    // scale — perspective 확대 (~1.67×) 감안한 base. 정면 0.85 → 더 큰 사이즈.
    // 활성 카드는 별도 CSS scale(1.18) 로 대비 ↑
    const scale = angleAbs <= A4
      ? 0.42 + 0.43 * (1 - angleAbs / A4)   // 정면 0.85 / ±A4 0.42
      : 0.36;

    const isFrontHemisphere = angleAbs <= 88;
    items[i].style.setProperty('--front-opacity', opacity.toFixed(3));
    items[i].style.setProperty('--card-scale', scale.toFixed(3));
    items[i].style.visibility = isFrontHemisphere ? 'visible' : 'hidden';
    items[i].style.pointerEvents = isFrontHemisphere ? 'auto' : 'none';
  }
}

function rotateToIndex(i) {
  // 최단 경로로 i번 슬롯을 정면으로.
  // current 가 큰 음수일 수 있어서 (drag 누적) modulo 를 두 번 적용해 [-180, 180) 으로 정규화.
  const target = -i * ANGLE_STEP;
  const current = state.ringRotation;
  let diff = target - current;
  diff = ((diff % 360) + 540) % 360 - 180;
  state.ringRotation = current + diff;
  applyRingRotation();
  updateActiveCard();
}

function updateActiveCard() {
  const N = TOTAL_SLOTS;
  const idx = ((Math.round(-state.ringRotation / ANGLE_STEP) % N) + N) % N;
  state.activeRingIdx = idx;

  const items = $ring.querySelectorAll('.ring-item');
  items.forEach((el, i) => el.classList.toggle('active', i === idx));

  const film = FILM_BY_SLOT[idx];
  if (film) previewFilm(film);
  else      previewPlaceholder(idx);
}

function previewPlaceholder(slotIdx) {
  $previewTitle.textContent = 'Forthcoming';
  $previewMeta.textContent = `Slot ${String(slotIdx + 1).padStart(2, '0')} · Awaiting measurement`;
  $previewType.textContent = 'TBA';
  syncLandingTabState(null);
}

function previewFilm(f) {
  if (!f) return;
  $previewTitle.textContent = f.titleEn;
  $previewMeta.textContent = `${f.directorEn || f.director} · ${f.year} · ${f.runtime} min`;
  $previewType.textContent = (TYPE_LABEL[f.type] || f.type || '').toUpperCase();
  syncLandingTabState(null);
}

function syncLandingTabState(activeTab) {
  $landingTabLinks.forEach(link => {
    link.classList.toggle('is-active', link.dataset.tab === activeTab);
  });
}

function showLandingTab(tabName) {
  const content = LANDING_TAB_COPY[tabName];
  if (!content) return;
  $previewTitle.textContent = content.title;
  $previewMeta.textContent = content.meta;
  $previewType.textContent = content.type;
  syncLandingTabState(tabName);
}

// ─── 뷰 라우팅 ───
function showIntro() {
  state.view = 'intro';
  state.currentFilmId = null;
  if ($intro)   $intro.hidden = false;
  if ($landing) $landing.hidden = true;
  if ($diagram) $diagram.hidden = true;
  $intro?.classList.remove('exiting');
  $landing?.classList.remove('exiting', 'entering');
  $diagram?.classList.remove('entering');
  if (location.hash) history.replaceState(null, '', location.pathname);
}

function showLanding(opts = {}) {
  const fromIntro = opts.fromIntro === true;
  const deferViewState = opts.deferViewState === true;
  if (!deferViewState) {
    state.view = 'landing';
    state.currentFilmId = null;
  }
  $landing.hidden = false;
  $diagram.hidden = true;
  $landing.classList.remove('exiting');
  if ($filmEnterOverlay) {
    $filmEnterOverlay.hidden = true;
    $filmEnterOverlay.classList.remove('is-active', 'is-animating');
  }
  $diagram.classList.remove('entering', 'transitioning', 'title-arrived');
  document.body.classList.remove('is-fullscreen-graph');
  // 랜딩에선 dossier rail / panel 안 보여야 함 — Pulp Fiction 에서 돌아왔을 때 잔존 class 제거
  document.body.classList.remove('is-dossier-icon-mode', 'is-dossier-open');
  if (fromIntro) {
    $landing.classList.remove('entering');
    requestAnimationFrame(() => {
      $landing.classList.add('entering');
      setTimeout(() => $landing.classList.remove('entering'), 520);
    });
  }
  requestAnimationFrame(buildRing);
  // landing 상태 URL = #landing (외부 페이지 다녀와도 복원 가능)
  if (!deferViewState && location.hash !== '#landing') {
    history.replaceState({ view: 'landing' }, '', '#landing');
  }
}

// intro → 랜딩 전환

let _enteringCarousel = false;
function enterCarousel() {
  if (state.view !== 'intro') return;
  if (_enteringCarousel) return;
  _enteringCarousel = true;
  if (!$intro) {
    showLanding();
    _enteringCarousel = false;
    return;
  }
  showLanding({ fromIntro: true, deferViewState: true });
  // history 에 landing 상태 push — URL hash 도 #landing 으로 표시 (외부 페이지 다녀와도 복원 가능)
  history.pushState({ view: 'landing' }, '', '#landing');
  requestAnimationFrame(() => {
    $intro.classList.add('exiting');
  });
  setTimeout(() => {
    state.view = 'landing';
    state.currentFilmId = null;
    $intro.hidden = true;
    $intro.classList.remove('exiting');
    _enteringCarousel = false;
  }, 560);
}

// 인트로로 복귀 — landing 에서 browser back 시 호출
function showIntroFromBack() {
  if (state.view === 'intro') return;
  state.view = 'intro';
  state.currentFilmId = null;
  if ($intro) {
    $intro.hidden = false;
    $intro.classList.remove('exiting', 'entering', 'is-crumbling');
    // 무너진 글자 inline animation-delay / 랜덤 회전 변수 잔존 제거 → 원상 복귀
    document.querySelectorAll(
      '.view-intro .intro-title-item, .view-intro .intro-title-sep, .view-intro .intro-archive-big'
    ).forEach((el) => {
      el.style.animationDelay = '';
      el.style.removeProperty('--crumble-rot');
      el.style.removeProperty('--crumble-x');
    });
  }
  if ($landing) $landing.hidden = true;
  if ($diagram) $diagram.hidden = true;
  document.body.classList.remove('is-fullscreen-graph');
  document.body.classList.remove('is-dossier-icon-mode', 'is-dossier-open');
  if (location.hash) history.replaceState({ view: 'intro' }, '', location.pathname);
}

// intro 클릭 / 키보드 → 캐러셀.
// document level capture로 가장 먼저 받아서, a 태그 클릭만 통과시키고 나머지 영역은 모두 enterCarousel.
document.addEventListener('click', (e) => {
  if (state.view !== 'intro') return;
  // Sjuzhet 가 상단으로 올라가기(collapse) 전엔 클릭 무시
  const intro = document.getElementById('view-intro');
  if (intro && !intro.classList.contains('is-collapsed')) {
    e.preventDefault();
    return;
  }
  if (e.target.closest('a')) return;        // 외부 nav 링크 통과
  if (e.target.closest('button')) return;   // intro-archive-big (100 films) 등 button 자체 핸들러
  e.preventDefault();
  // 배경 클릭 — 글자 무너짐 효과 + 캐러셀 진입 (100 films 클릭과 동일)
  triggerIntroCrumble();
  setTimeout(() => enterCarousel(), 1550);
}, true);
document.addEventListener('keydown', (e) => {
  if (state.view !== 'intro') return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  // collapse 전엔 키보드 진입도 차단
  const intro = document.getElementById('view-intro');
  if (intro && !intro.classList.contains('is-collapsed')) return;
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
    e.preventDefault();
    enterCarousel();
  }
});
// Enter 버튼은 명시적으로 한 번 더 결박
$introEnter?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  enterCarousel();
});
// intro 하단 enter 카드 → 캐러셀
document.getElementById('intro-enter-card')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  enterCarousel();
});
// 100 films → 버튼 클릭 → crumble + 캐러셀 진입 (collapse 후에만 활성)
document.getElementById('intro-archive-big')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  const intro = document.getElementById('view-intro');
  if (intro && !intro.classList.contains('is-collapsed')) return;
  triggerIntroCrumble();
  setTimeout(() => enterCarousel(), 1550);
});

// 인트로 글자 쓰나미식 무너짐 — 아래(100 films/끝 타이틀)부터 위로 쭈루룩, 마지막에 Sjuzhet
function triggerIntroCrumble() {
  const intro = document.getElementById('view-intro');
  if (!intro || intro.classList.contains('is-crumbling')) return;
  const items = Array.from(document.querySelectorAll(
    '.view-intro .intro-title-item, .view-intro .intro-archive-big'
  )).reverse();
  const STAGGER = 6;   // 6ms × N → 쓰나미 파동 가시화
  items.forEach((el, i) => {
    el.style.animationDelay = `${i * STAGGER}ms`;
    // 글자마다 회전 방향/세기/X drift 다양화 — 단조로움 제거
    const rot = (Math.random() - 0.5) * 100;       // -50deg ~ +50deg (CW/CCW 혼합)
    const xDrift = (Math.random() - 0.5) * 40;     // -20px ~ +20px
    el.style.setProperty('--crumble-rot', `${rot.toFixed(1)}deg`);
    el.style.setProperty('--crumble-x', `${xDrift.toFixed(1)}px`);
  });
  // Sjuzhet 은 모든 cascade 끝난 직후 떨어짐 (climax)
  const sjuzhet = document.querySelector('.view-intro .intro-title');
  if (sjuzhet) sjuzhet.style.animationDelay = `${items.length * STAGGER + 60}ms`;
  intro.classList.add('is-crumbling');
}

// 프렐류드 (펄프픽션 오프닝 오마주) — 인트로(랜딩) 페이지 진입/새로고침에만 노출.
// URL 에 hash 가 있거나 (분석/landing 새로고침) 또는 browser back/forward 진입이면 skip.
const __PRELUDE_HOLD = 4200;                   // 카드 페이드인 후 머무는 시간
const __PRELUDE_FADE_OUT = 700;                // 카드 페이드아웃 시간
const __navType = performance.getEntriesByType('navigation')[0]?.type;
const __isBackForward = __navType === 'back_forward';
const __preludeSkip = __isBackForward || !!(location.hash && location.hash !== '#');
const __introCollapseDelay = __preludeSkip ? 2100 : (__PRELUDE_HOLD + __PRELUDE_FADE_OUT + 1100);

(function initPrelude() {
  const prelude = document.getElementById('view-prelude');
  if (!prelude) return;
  if (__preludeSkip) {
    prelude.remove();
    return;
  }
  window.setTimeout(() => prelude.classList.add('exiting'), __PRELUDE_HOLD);
  window.setTimeout(() => { prelude.remove(); }, __PRELUDE_HOLD + __PRELUDE_FADE_OUT);
})();

// intro Sjuzhet 자동 collapse — prelude 종료 직후 좌상단으로 이동
(function initIntroAutoCollapse() {
  const intro = document.getElementById('view-intro');
  if (!intro) return;
  buildIntroTitles();
  // collapse 전에는 스크롤 잠금 — Sjuzhet 중앙 상태에서 스크롤하면 글자가 다음 섹션과 겹치는 문제 방지
  const prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  window.setTimeout(() => {
    if (state.view === 'intro') intro.classList.add('is-collapsed');
    document.documentElement.style.overflow = prevOverflow;
  }, __introCollapseDelay);
})();

// intro 휠 한 번 = 다음/이전 섹션 상단으로 강제 스냅
(function initIntroWheelSnap() {
  const intro = document.getElementById('view-intro');
  if (!intro) return;
  const sections = [
    document.getElementById('intro-stage'),
    document.querySelector('.intro-motifs'),
    document.querySelector('.intro-archive'),
    document.querySelector('.intro-enter')
  ].filter(Boolean);
  if (sections.length < 2) return;

  let lock = false;
  let accum = 0;                    /* 누적 deltaY */
  let lastWheelAt = 0;
  const THRESHOLD = 130;
  const GAP_MS = 160;

  // 커스텀 smooth scroll — RAF + easeInOutQuad, 일관된 620ms (브라우저 기본 smooth 보다 부드러움)
  let scrollRaf = null;
  function smoothScrollTo(targetY, duration = 620) {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    const startY = window.scrollY;
    const dist = targetY - startY;
    if (Math.abs(dist) < 1) return;
    const startT = performance.now();
    const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    function frame(now) {
      const t = Math.min(1, (now - startT) / duration);
      window.scrollTo(0, Math.round(startY + dist * ease(t)));
      if (t < 1) scrollRaf = requestAnimationFrame(frame);
      else scrollRaf = null;
    }
    scrollRaf = requestAnimationFrame(frame);
  }

  function currentIdx() {
    const y = window.scrollY + 4;
    let idx = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= y) idx = i;
    }
    return idx;
  }

  window.addEventListener('wheel', (e) => {
    if (state.view !== 'intro') return;
    // Sjuzhet 가 아직 가운데에 있을 때 (collapse 전) 휠 스냅도 막음
    if (!intro.classList.contains('is-collapsed')) { e.preventDefault(); return; }
    e.preventDefault();             /* 인트로 전체 — 네이티브 스크롤 차단, 누적해서만 점프 */

    const now = performance.now();
    const since = now - lastWheelAt;
    lastWheelAt = now;

    if (lock) return;               /* 락 중 — accum 도 안 쌓이고 lastWheelAt 만 업데이트 */

    // 한참 휠 없다가 다시 시작 = 새 제스처 — accum 리셋
    if (since > GAP_MS) accum = 0;

    accum += e.deltaY;
    if (Math.abs(accum) < THRESHOLD) return;

    const dir = accum > 0 ? 1 : -1;
    accum = 0;
    const cur = currentIdx();
    const curSec = sections[cur];

    // motifs 섹션에서 아래로 스크롤 — 공 아직 안 떨어졌으면 공만 트리거 (페이즈 이동 X)
    if (dir > 0 && curSec && curSec.classList.contains('intro-motifs')
        && typeof window.__triggerMotifsRain === 'function'
        && !window.__motifsRainStarted()) {
      window.__triggerMotifsRain();
      lock = true;
      window.setTimeout(() => { lock = false; accum = 0; }, 1100);    // 공 떨어지는 동안 + 재차 trigger 방지
      return;
    }

    // motifs 섹션 + 공 active + 다운 스크롤 —
    // 1) is-leaving 마크 (overflow visible)
    // 2) 350ms 지연 (텐션감)
    // 3) 바닥 해제 + 1200ms slow scroll (트래킹 — 공 떨어지는 걸 카메라가 따라가는 느낌)
    if (dir > 0 && curSec && curSec.classList.contains('intro-motifs')
        && typeof window.__motifsRainStarted === 'function'
        && window.__motifsRainStarted()) {
      const next = Math.max(0, Math.min(sections.length - 1, cur + dir));
      if (next === cur) return;
      curSec.classList.add('is-leaving');
      lock = true;
      window.setTimeout(() => {
        if (typeof window.__releaseMotifsFloor === 'function') {
          window.__releaseMotifsFloor();
        }
        smoothScrollTo(sections[next].offsetTop, 1200);                // 공 낙하 추적 — 천천히
      }, 350);                                                          // 지연 = 텐션
      window.setTimeout(() => { lock = false; accum = 0; }, 1600);     // 350 + 1200 + 50 buffer
      return;
    }

    const next = Math.max(0, Math.min(sections.length - 1, cur + dir));
    if (next === cur) return;

    lock = true;
    smoothScrollTo(sections[next].offsetTop, 620);
    window.setTimeout(() => { lock = false; accum = 0; }, 620);
  }, { passive: false });

  // 키보드 ↓/↑/PageDown/PageUp 도 같은 동작
  window.addEventListener('keydown', (e) => {
    if (state.view !== 'intro') return;
    if (!intro.classList.contains('is-collapsed')) return;
    const isNext = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ';
    const isPrev = e.key === 'ArrowUp' || e.key === 'PageUp';
    if (!isNext && !isPrev) return;
    if (lock) { e.preventDefault(); return; }
    const cur = currentIdx();
    const curSec = sections[cur];

    // motifs 섹션 + 아래키 — 공 아직 안 떨어졌으면 공만 트리거
    if (isNext && curSec && curSec.classList.contains('intro-motifs')
        && typeof window.__triggerMotifsRain === 'function'
        && !window.__motifsRainStarted()) {
      e.preventDefault();
      window.__triggerMotifsRain();
      lock = true;
      window.setTimeout(() => { lock = false; }, 1400);
      return;
    }

    const next = Math.max(0, Math.min(sections.length - 1, cur + (isNext ? 1 : -1)));
    if (next === cur) return;
    e.preventDefault();
    lock = true;
    smoothScrollTo(sections[next].offsetTop, 540);
    window.setTimeout(() => { lock = false; }, 540);
  });
})();

// v6 — 영화 제목 inline 흐름. Sjuzhet collapse 후 i × 25ms stagger 로 쭈루룩 등장
function buildIntroTitles() {
  const container = document.getElementById('intro-titles');
  if (!container || !sourceFilms) return;
  container.innerHTML = '';
  const STAGGER = 25;                                   // 항목 사이 25ms (100개 × 25 = 2.5s)
  const BASE_DELAY = 800;                               // Sjuzhet collapse 완료 즈음부터
  sourceFilms.forEach((film, i) => {
    const delay = BASE_DELAY + i * STAGGER;
    // 항목 사이 — wrap opportunity 보장용 공백 텍스트 노드
    if (i > 0) container.appendChild(document.createTextNode(' '));
    const item = document.createElement('a');
    item.className = 'intro-title-item';
    item.href = `#${film.id}`;
    item.dataset.filmId = film.id;
    item.style.transitionDelay = `${delay}ms, 0ms`;     // opacity 만 delay (hover color 는 즉시)
    if (i > 0) {
      // sep 을 item 안에 — 점이 자기 뒤 첫 단어와 같은 inline 흐름에 속함 → 절대 분리 X.
      // 단, item 자체의 텍스트(긴 제목)는 white-space: normal 로 띄어쓰기에서 자유롭게 줄바꿈.
      const sep = document.createElement('span');
      sep.className = 'intro-title-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.style.transitionDelay = `${delay}ms`;
      item.appendChild(sep);
    }
    const titleText = (film.titleEn || film.title || '—').toUpperCase();
    item.appendChild(document.createTextNode(titleText));
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const f = filmsById[film.id];
      if (!f || !(f.points || []).length) {
        alert(`"${titleText}" — 분석 데이터 준비 중`);
        return;
      }
      triggerIntroCrumble();
      // crumble 끝날 무렵 캐러셀 + 분석 진입
      window.setTimeout(() => enterCarousel(), 1100);
      window.setTimeout(() => enterFilm(film.id, { skipTitleAnimation: true }), 1300);
    });
    container.appendChild(item);
  });
  initIntroBgMotif();
}

// 스크롤하면서 배경 SVG 에 점이 추가되고 점끼리 progression/jump/flashback 라인으로 이어짐
function initIntroBgMotif() {
  const svg = document.getElementById('intro-bg-motif');
  if (!svg || svg.dataset.bound === '1') return;
  svg.dataset.bound = '1';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SCROLL_BUCKET = 110;          // 110px 스크롤마다 점 1개
  const dots = [];                    // {x, y}
  let lastBucket = -1;

  function spawn(idx) {
    const vw = window.innerWidth;
    // sin/cos seeded by idx — consistent random
    const x = ((Math.sin(idx * 17.31) * 0.5 + 0.5) * (vw - 80)) + 40;
    const y = window.scrollY + ((Math.cos(idx * 13.7) * 0.5 + 0.5) * (window.innerHeight - 120)) + 60;

    // 100 films 위쪽까지만 — 더 아래엔 점 생성 X (border 80px buffer)
    const archive = document.getElementById('intro-archive-big');
    if (archive) {
      const archiveRect = archive.getBoundingClientRect();
      const maxY = archiveRect.top + window.scrollY - 80;
      if (y >= maxY) return;
    }

    if (dots.length > 0) {
      const prev = dots[dots.length - 1];
      const type = idx % 3;            // 0=prog, 1=jump, 2=flash
      const path = document.createElementNS(SVG_NS, 'path');
      let d;
      if (type === 0) {
        d = `M ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} L ${x.toFixed(1)} ${y.toFixed(1)}`;
        path.setAttribute('class', 'bg-line');
      } else if (type === 1) {
        const mx = (prev.x + x) / 2;
        const my = Math.min(prev.y, y) - 90;
        d = `M ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
        path.setAttribute('class', 'bg-line bg-line-jump');
      } else {
        const mx = (prev.x + x) / 2;
        const my = Math.max(prev.y, y) + 90;
        d = `M ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
        path.setAttribute('class', 'bg-line bg-line-flash');
      }
      path.setAttribute('d', d);
      svg.appendChild(path);
    }
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('cx', x.toFixed(1));
    dot.setAttribute('cy', y.toFixed(1));
    dot.setAttribute('r', '4');
    dot.setAttribute('class', 'bg-dot');
    svg.appendChild(dot);
    dots.push({ x, y });
  }

  function onScroll() {
    if (state.view !== 'intro') return;
    const bucket = Math.floor(window.scrollY / SCROLL_BUCKET);
    while (lastBucket < bucket) {
      lastBucket++;
      spawn(lastBucket);
    }
  }
  spawn(0); lastBucket = 0;
  window.addEventListener('scroll', onScroll, { passive: true });
}

function buildIntroThumbs() {
  const container = document.getElementById('intro-thumbs');
  if (!container || !sourceFilms) return;
  // 각 영화의 첫 image (point) 또는 poster 추출 — 둘 다 없으면 null (검정 박스)
  const items = sourceFilms.map(f => {
    const firstImg = (f.points || []).find(p => p.image)?.image || f.poster || null;
    return { id: f.id, img: firstImg };
  });
  // 두 줄로 나누기 (짝/홀)
  const top = items.filter((_, i) => i % 2 === 0);
  const bot = items.filter((_, i) => i % 2 === 1);

  function buildThumb(it) {
    const thumb = document.createElement('div');
    thumb.className = 'intro-thumb';
    if (it.img) {
      const img = document.createElement('img');
      img.src = it.img;
      img.alt = '';
      img.loading = 'lazy';
      img.draggable = false;
      thumb.appendChild(img);
    }
    return thumb;
  }
  function buildRow(rowItems, rowClass) {
    const row = document.createElement('div');
    row.className = `thumb-row ${rowClass}`;
    // 무한 루프 — 같은 세트 두 번 (translateX -50% 한 세트 분량과 동일)
    for (let pass = 0; pass < 2; pass++) {
      rowItems.forEach(it => row.appendChild(buildThumb(it)));
    }
    return row;
  }

  container.innerHTML = '';
  container.appendChild(buildRow(top, 'row-top'));
  container.appendChild(buildRow(bot, 'row-bottom'));
}

// intro 추가 섹션 scroll reveal (motifs / archive / enter)
(function initIntroReveal() {
  const targets = document.querySelectorAll('.intro-section .motif, .intro-section.intro-archive, .intro-section.intro-enter');
  if (!targets.length || typeof IntersectionObserver === 'undefined') {
    targets.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
  targets.forEach(el => io.observe(el));
})();

// archive section 클릭 → 캐러셀 (intro 의 document level capture 가 이미 잡고 있지만 명시적 결박)
document.getElementById('archive-section')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  enterCarousel();
});

// motifs 섹션 — 박스 안 물리 시뮬: 우측에서 던진 듯이 공 분산 + 벽/바닥/공-공 충돌
(function initMotifsRain() {
  const rain = document.getElementById('motifs-rain');
  const section = document.querySelector('.intro-motifs');
  if (!rain || !section) return;

  const N = 120;                             // 더 많이 — 가득 채움
  const balls = [];                          // 물리 상태 (x, y = 중심, r = 반지름)
  const dots  = [];

  // 비비드 컬러 팔레트 — mix-blend-mode: difference 와 합쳐서 글자 위에선 반전 색 등장
  const COLORS = [
    '#ff3b3b', '#ff8c00', '#ffd400', '#22e07a', '#22aaff',
    '#9a4dff', '#ff66b2', '#00e6cc', '#c0ff33', '#ff5fb0',
    '#ff7a45', '#ffffff', '#2bd4ff', '#a8ff00', '#ff2c92',
  ];

  const STAGGER_MS = 16;                     // 더 촘촘하게 — 120 * 16 = 1920ms tsunami

  for (let i = 0; i < N; i++) {
    const dot = document.createElement('span');
    dot.className = 'rain-dot';
    const sizePx = 50 + ((i * 23) % 100);    // 50~150 (이전 36~108)
    const r = sizePx / 2;
    dot.style.width  = `${sizePx}px`;
    dot.style.height = `${sizePx}px`;
    dot.style.background = COLORS[(i * 7) % COLORS.length];
    rain.appendChild(dot);
    dots.push(dot);
    balls.push({
      r,
      x: 0, y: 0,
      vx: 0, vy: 0,
      rot: 0,
      spin: ((i * 17) % 220) - 110,
      delay: i * STAGGER_MS,                 // spawn 시각 오프셋
      active: false,
    });
  }

  function boxW() { return rain.clientWidth  || window.innerWidth;  }
  function boxH() { return rain.clientHeight || window.innerHeight; }

  // 초기 상태 — 전부 비활성, 화면 밖
  function resetInitial() {
    balls.forEach(b => {
      b.active = false;
      b.x = 0; b.y = 0;
      b.vx = 0; b.vy = 0;
      b.rot = 0;
    });
    // DOM: 일단 모두 화면 밖으로
    for (let i = 0; i < N; i++) dots[i].style.transform = 'translate3d(-9999px, 0, 0)';
  }

  // 공이 spawn 시점에 도달하면 — 우측 가장자리 안쪽에서 좌측으로 강하게 (쓰나미 wave)
  function spawn(b, i, W, H) {
    b.active = true;
    const usableH = H - 2 * b.r - 8;
    const yPos = b.r + 4 + ((i * 37) % Math.max(usableH, 1));
    b.x = W - b.r - 2;
    b.y = yPos;
    b.vx = -(10 + ((i * 23) % 90) / 10);      // -10 ~ -19 (강한 좌측 벡터)
    b.vy = -1 + ((i * 47) % 30) / 10;         // -1 ~ +2 (거의 수평)
    b.rot = 0;
  }

  // 물리 상수 — 쓰나미 흐름 위해 중력 약간 낮춤 (가로 비행시간 확보)
  const GRAVITY        = 0.55;
  const REST_WALL      = 0.42;
  const REST_FLOOR     = 0.45;
  const REST_BALL      = 0.78;
  const FRICTION_FLOOR = 0.94;

  // 커서-공 상호작용
  const CURSOR_R   = 16;            // 커서 effective 반지름 (충돌 판정용)
  const CURSOR_PUSH = 9;             // 닿을 때 임펄스 크기
  let cursorX = -9999, cursorY = -9999;
  let cursorVx = 0, cursorVy = 0;
  let cursorInside = false;

  window.addEventListener('mousemove', (e) => {
    const rect = rain.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (cursorX !== -9999) {
      cursorVx = nx - cursorX;
      cursorVy = ny - cursorY;
    }
    cursorX = nx;
    cursorY = ny;
    cursorInside = (nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height);
    // 정착된 sim 깨움 — 커서로 공 건드릴 수 있게
    if (cursorInside && started) {
      interactionUntil = performance.now() + 1500;
      if (!raf) raf = requestAnimationFrame(loop);
    }
  }, { passive: true });

  let t0 = 0;

  function step(now) {
    const W = boxW();
    const H = boxH();
    const elapsed = now - t0;

    // 0) spawn — delay 가 지난 공 활성화
    for (let i = 0; i < N; i++) {
      const b = balls[i];
      if (!b.active && elapsed >= b.delay) spawn(b, i, W, H);
    }

    // 1) 적분 + 벽/바닥/천장 (active 만) — release 후 중력 1.15x (살짝 가속, 캐스케이드 보이게)
    const g = floorReleased ? GRAVITY * 1.15 : GRAVITY;
    for (let i = 0; i < N; i++) {
      const b = balls[i];
      if (!b.active) continue;
      b.vy += g;
      b.x  += b.vx;
      b.y  += b.vy;
      b.rot += b.spin * 0.05;

      if (b.x < b.r)       { b.x = b.r;       b.vx = -b.vx * REST_WALL; }
      if (b.x > W - b.r)   { b.x = W - b.r;   b.vx = -b.vx * REST_WALL; }
      // 바닥 — floorReleased 면 무시 (공이 통과해서 박스 밖으로 떨어짐)
      if (!floorReleased && b.y > H - b.r) {
        b.y = H - b.r;
        if (b.vy > 0) b.vy = -b.vy * REST_FLOOR;
        b.vx *= FRICTION_FLOOR;
        if (Math.abs(b.vy) < 0.5)  b.vy = 0;
        if (Math.abs(b.vx) < 0.06) b.vx = 0;
      }
      if (b.y < b.r)       { b.y = b.r;       b.vy = -b.vy * REST_WALL; }
      // released 이후 한참 밑이면 비활성화. 1800px ≈ 1.7 viewport 깊이까지 공이 보이도록 (archive 화면까지 흘러내림)
      if (floorReleased && b.y > H + 1800) {
        b.active = false;
        dots[i].style.transform = 'translate3d(-9999px, 0, 0)';
      }
    }

    // 1.5) 커서-공 충돌 — 커서가 박스 안에 있고 공에 닿으면 임펄스 + 분리
    if (cursorInside && started) {
      for (const b of balls) {
        if (!b.active) continue;
        const dx = b.x - cursorX;
        const dy = b.y - cursorY;
        const d2 = dx * dx + dy * dy;
        const touchR = b.r + CURSOR_R;
        if (d2 < touchR * touchR && d2 > 0.0001) {
          const d = Math.sqrt(d2);
          const nx = dx / d, ny = dy / d;
          // 위치 분리 — 공을 커서 밖으로 밀어냄
          const overlap = touchR - d;
          b.x += nx * overlap;
          b.y += ny * overlap;
          // 임펄스 — 법선 방향으로 강하게 + 커서 velocity 일부 반영 (던지듯이)
          b.vx += nx * CURSOR_PUSH + cursorVx * 0.35;
          b.vy += ny * CURSOR_PUSH + cursorVy * 0.35;
        }
      }
    }
    // 커서 velocity 감쇠 — mousemove 안 들어와도 다음 프레임에 잔여값 영향 줄임
    cursorVx *= 0.7;
    cursorVy *= 0.7;

    // 2) 공-공 충돌 — active 만, 6 패스 (안 겹치게 충분히 분리)
    for (let pass = 0; pass < 6; pass++) {
      for (let i = 0; i < N; i++) {
        const a = balls[i];
        if (!a.active) continue;
        for (let j = i + 1; j < N; j++) {
          const b = balls[j];
          if (!b.active) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          const minD = a.r + b.r;
          if (d2 < minD * minD && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const nx = dx / d, ny = dy / d;
            const overlap = (minD - d) / 2;
            a.x -= nx * overlap; a.y -= ny * overlap;
            b.x += nx * overlap; b.y += ny * overlap;
            const va = a.vx * nx + a.vy * ny;
            const vb = b.vx * nx + b.vy * ny;
            const rel = va - vb;
            if (rel > 0) {
              const j2 = rel * REST_BALL;
              a.vx -= j2 * nx; a.vy -= j2 * ny;
              b.vx += j2 * nx; b.vy += j2 * ny;
            }
          }
        }
      }
    }

    // 3) DOM 적용 — 비활성은 그대로 화면 밖 유지
    for (let i = 0; i < N; i++) {
      const b = balls[i];
      if (!b.active) continue;
      dots[i].style.transform =
        `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
    }
  }

  let started = false;
  let raf = null;
  let interactionUntil = 0;
  let floorReleased = false;         // true 면 바닥 없어짐 (공이 박스 밑으로 떨어짐)
  const MAX_MS = 25000;
  const MIN_MS = 3000;

  // settle — bounce 정점 (vy ≈ 0) 오판 방지: 바닥 근처 + 저속 둘 다 충족
  function allSettled() {
    const H = boxH();
    for (const b of balls) {
      if (!b.active) continue;
      const nearFloor = b.y > H - b.r - 2;
      if (!nearFloor) return false;
      if (Math.abs(b.vx) > 0.1 || Math.abs(b.vy) > 0.1) return false;
    }
    return true;
  }

  function loop(now) {
    step(now);
    const elapsed = now - t0;
    const interacting = now < interactionUntil;
    if (elapsed > MAX_MS && !interacting) { raf = null; return; }
    if (elapsed > MIN_MS && allSettled() && !interacting) { raf = null; return; }
    raf = requestAnimationFrame(loop);
  }

  window.__triggerMotifsRain = function() {
    if (started) return false;
    started = true;
    floorReleased = false;             // 새 트리거 — 바닥 복귀
    resetInitial();
    rain.classList.add('is-active');
    t0 = performance.now();
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
    return true;
  };
  window.__motifsRainStarted = function() { return started; };

  // wheel 핸들러가 명시적으로 호출 — 바닥 해제 + 와르르 쏟아짐 (단, 캐스케이드가 시각적으로 보이도록 적당히)
  window.__releaseMotifsFloor = function() {
    if (!started || floorReleased) return;
    floorReleased = true;
    for (let i = 0; i < N; i++) {
      const b = balls[i];
      if (!b.active) continue;
      b.vy = Math.max(b.vy + 14, 14);                 // 22 → 14 (너무 빠르면 안 보임)
      b.vx += ((i * 13) % 100 - 50) / 8;              // -6 ~ +6 분산
      b.spin += ((i * 7) % 200 - 100) * 0.6;          // tumbling
    }
    interactionUntil = performance.now() + 2800;
    if (!raf) raf = requestAnimationFrame(loop);
  };

  // resize — 활성 시 박스 밖 공 안쪽으로 끌어들임
  window.addEventListener('resize', () => {
    if (!started) return;
    const W = boxW(), H = boxH();
    for (const b of balls) {
      if (!b.active) continue;
      if (b.x < b.r)     b.x = b.r;
      if (b.x > W - b.r) b.x = W - b.r;
      if (b.y > H - b.r) b.y = H - b.r;
    }
  }, { passive: true });

  // ── 스크롤 phase ── 다시 위로 올라가면 리셋해서 재트리거 가능 (release 는 wheel 핸들러가 처리)
  window.addEventListener('scroll', () => {
    if (!section || !started) return;
    const sectionTop = section.offsetTop;
    const sectionH = section.offsetHeight;
    const y = window.scrollY;
    const past = y > sectionTop + sectionH * 0.4;

    if (!past && floorReleased) {
      // 다시 motifs 로 돌아옴 — 전부 리셋 (다음 스크롤이 새 트리거)
      started = false;
      floorReleased = false;
      rain.classList.remove('is-active');
      section.classList.remove('is-leaving');                          // 글자 원상복귀
      for (let i = 0; i < N; i++) {
        const b = balls[i];
        b.active = false;
        b.x = 0; b.y = 0; b.vx = 0; b.vy = 0; b.rot = 0;
        dots[i].style.transform = 'translate3d(-9999px, 0, 0)';
      }
    }
  }, { passive: true });
})();

// (모티프 라벨 fly-off 는 이제 CSS `.intro-motifs.is-leaving` 로 처리 — wheel 핸들러가 클래스 부여)

// (이전 right-rail hover 핸들러 제거 — 헤더는 항상 표시, dossier 는 클릭 토글 사용)

$landingTabLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showLandingTab(link.dataset.tab);
  });
});

// 랜딩 / 인트로 nav 링크 강제 navigation — capture 단계에서 가장 먼저 잡아 무조건 이동
// (어떤 다른 listener 가 preventDefault 해도 우선 적용)
document.addEventListener('click', (e) => {
  const link = e.target.closest('.landing-nav a, .intro-nav-links a');
  if (!link) return;
  if (link.dataset.tab) return;     // tab 링크는 별도 핸들러
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
  e.stopImmediatePropagation();
  e.preventDefault();
  window.location.href = href;
}, true);
let _entering = false;
function enterFilm(id, opts = {}) {
  if (!filmsById[id]) return;
  // placeholder 영화 (points 비어있음) 클릭 시 안내만, 진입 안 함
  const _f = filmsById[id];
  if (!_f.points || _f.points.length === 0) {
    alert(`"${_f.titleEn || _f.title}" — 분석 데이터 준비 중.\n포인트/연결 측정이 끝나면 활성화됩니다.`);
    return;
  }
  if (_entering) return;     // 중복 클릭 방지
  if (state.view === 'diagram' && state.currentFilmId === id) return;  // 같은 영화 재진입 무시
  _entering = true;
  if (state.view === 'landing') {
    runEnterTransition(() => {
      doEnterFilm(id, opts);
      _entering = false;
    });
  } else {
    doEnterFilm(id, { ...opts, skipTitleAnimation: opts.skipTitleAnimation ?? true });
    _entering = false;
  }
}

function doEnterFilm(id, opts = {}) {
  // 제목 비행 모션 (중앙 → 좌상단) 전역 비활성화 — 항상 skip
  const skipTitleAnimation = true;
  const title = opts.title || filmsById[id]?.titleEn || filmsById[id]?.title || '';
  state.view = 'diagram';
  state.currentFilmId = id;
  state.selectedPointId = null;
  // Editor 링크 — 현재 영화 hash 포함 (admin.js 가 hash 읽어 자동 선택)
  const __editorLink = document.getElementById('diagram-editor-link');
  if (__editorLink) __editorLink.href = `./admin.html#${id}`;
  if ($intro) $intro.hidden = true;
  $landing.hidden = true;
  $diagram.hidden = false;
  $landing.classList.remove('exiting');
  $diagram.classList.remove('title-arrived');
  $diagram.classList.add('entering');
  if (skipTitleAnimation) $diagram.classList.remove('transitioning');
  else $diagram.classList.add('transitioning');
  // Pulp Fiction 한정 — dossier 패널을 좌측 슬라이드 sidebar 로
  // 영화 전환 시 transform transition 일시 비활성 — "쇽" 하고 panel 이 잠시 보이는 효과 차단
  const _dossierPanel = document.querySelector('.fr-dossier');
  if (_dossierPanel) _dossierPanel.style.transition = 'none';
  if (id === 'pulp-fiction') {
    document.body.classList.add('is-dossier-icon-mode');
    ensureDossierIcon();
  } else {
    document.body.classList.remove('is-dossier-icon-mode', 'is-dossier-open');
  }
  // 다음 frame 에서 inline transition 해제 (CSS 본래 transition 복원)
  if (_dossierPanel) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { _dossierPanel.style.transition = ''; });
    });
  }
  location.hash = `#${id}`;
  state.scaleMode = 'log';
  state.compression = 1;
  $slider.value = 100;
  $sliderVal.textContent = '1.00';

  const film = filmsById[id];
  const defined = film.points.length;
  const total = Math.max(defined, film.totalShots || defined);
  state.shotCount = defined;
  $densitySlider.min = defined;
  $densitySlider.max = total;
  $densitySlider.step = 1;
  $densitySlider.value = defined;

  state.timeZoom = 1;
  $timezoomSlider.value = 100;
  $timezoomReadout.textContent = '1.0×';

  updateModeButtons();

  requestAnimationFrame(() => {
    renderDiagram();
    requestAnimationFrame(() => {
      $diagram.classList.remove('entering');
      if (skipTitleAnimation) {
        $diagram.classList.remove('transitioning');
        $diagram.classList.add('title-arrived');
        return;
      }
      runFilmTitleTransition(title);
    });
  });
}

// 랜딩 → 분석 전환: landing 의 blur+fade 가 visible 한 동안 기다린 뒤 view swap
function runEnterTransition(done) {
  $landing.classList.add('exiting');
  setTimeout(() => {
    done();
  }, 200);              /* CSS landing-out 0.22s 동안 blur 가 보이도록 wait */
}

// ─── Dossier 사이드바 (Pulp Fiction 한정) — 클릭 토글 + backdrop close ───
// 좌측 rail 클릭 → open. backdrop / X / ESC → close
function ensureDossierIcon() {
  // 좌측 rail tab
  if (!document.getElementById('fr-dossier-rail')) {
    const rail = document.createElement('button');
    rail.id = 'fr-dossier-rail';
    rail.className = 'fr-dossier-rail';
    rail.type = 'button';
    rail.setAttribute('aria-label', 'Open dossier');
    rail.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
           stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"
           style="pointer-events:none" aria-hidden="true">
        <polyline points="9 6 15 12 9 18" />
      </svg>`;
    rail.addEventListener('click', openDossier);
    document.body.appendChild(rail);
  }

  // 백드롭 — 클릭 시 close
  if (!document.getElementById('fr-dossier-backdrop')) {
    const bd = document.createElement('div');
    bd.id = 'fr-dossier-backdrop';
    bd.className = 'fr-dossier-backdrop';
    bd.addEventListener('click', closeDossier);
    document.body.appendChild(bd);
  }

  // 패널 헤더 (close X)
  const panel = document.querySelector('.fr-dossier');
  if (panel && !panel.querySelector('.fr-dossier-head')) {
    const head = document.createElement('div');
    head.className = 'fr-dossier-head';
    head.innerHTML = `
      <span class="fr-dossier-title">Dossier</span>
      <button type="button" class="fr-dossier-close" aria-label="Close dossier panel">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
             style="pointer-events:none" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>`;
    const closeBtn = head.querySelector('.fr-dossier-close');
    closeBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeDossier();
    });
    panel.prepend(head);
  }
}

function openDossier(ev) {
  if (ev) { ev.preventDefault(); ev.stopPropagation(); }
  document.body.classList.add('is-dossier-open');
}
function closeDossier(ev) {
  if (ev) { ev.preventDefault(); ev.stopPropagation(); }
  document.body.classList.remove('is-dossier-open');
}

// ESC 키로 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('is-dossier-open')) closeDossier();
});

// (구 v5 fullscreen-graph 모드 — ensureFloatingPanels / initPanelToggles / initDraggable 함수
//  Pulp Fiction 디자인 변경 이후 사용 안 됨. 폐기.)

// v5 식 영화 타이틀 transition — 중앙 hold → invert → 좌상단 헤더로 비행 → cascade reveal
const FILM_TITLE_HOLD_MS   = 30;        // 중앙 hold (검은 배경 + 흰 글자)
const FILM_TITLE_INVERT_MS = 110;       // 반전 (흰 배경 + 검은 글자) 안정 시간
const FILM_TITLE_MOVE_MS   = 780;       // 좌상단으로 비행

function runFilmTitleTransition(title) {
  if (!$filmEnterOverlay || !$filmEnterTitle || !$filmTitle) {
    $diagram.classList.remove('transitioning');
    $diagram.classList.add('title-arrived');
    return;
  }

  const target = $filmTitle.getBoundingClientRect();
  if (!target.width || !target.height) {
    $diagram.classList.remove('transitioning');
    $diagram.classList.add('title-arrived');
    return;
  }

  window.clearTimeout($filmEnterOverlay._holdTimer);
  window.clearTimeout($filmEnterOverlay._invertTimer);
  window.clearTimeout($filmEnterOverlay._revealTimer);
  window.clearTimeout($filmEnterOverlay._cleanupTimer);

  $filmEnterTitle.textContent = title || '—';
  $filmEnterOverlay.hidden = false;
  $filmEnterOverlay.classList.remove('is-inverted', 'is-animating');
  $filmEnterOverlay.classList.add('is-active');
  $filmEnterOverlay.style.background = '#000';
  $filmEnterTitle.style.color = '#fff';

  // 측정 — left:0/top:0/scale(1) 상태에서 실제 크기
  $filmEnterTitle.style.transform = 'translate3d(0, 0, 0) scale(1)';
  const startRect = $filmEnterTitle.getBoundingClientRect();
  const W = startRect.width;
  const H = Math.max(startRect.height, 1);
  const finalScale = target.height / H;

  // 화면 정중앙 (scale 1) 으로 이동
  const centerX = Math.round((window.innerWidth  - W) / 2);
  const centerY = Math.round((window.innerHeight - H) / 2);
  $filmEnterTitle.style.transform = `translate3d(${centerX}px, ${centerY}px, 0) scale(1)`;

  const cleanup = () => {
    $filmEnterOverlay.classList.remove('is-active', 'is-inverted', 'is-animating');
    $filmEnterOverlay.hidden = true;
    $filmEnterOverlay.style.background = '';
    $filmEnterTitle.style.color = '';
    $filmEnterTitle.style.transform = '';
    $diagram.classList.remove('transitioning');
    $diagram.classList.add('title-arrived');
  };

  // 단계: hold → invert (bg/color 동시 전환) → 다음 frame 에서 transform 애니메이션 시작
  $filmEnterOverlay._holdTimer = window.setTimeout(() => {
    $filmEnterOverlay.classList.add('is-inverted');
    $filmEnterOverlay._invertTimer = window.setTimeout(() => {
      requestAnimationFrame(() => {
        $filmEnterOverlay.classList.add('is-animating');
        $filmEnterTitle.style.transform =
          `translate3d(${Math.round(target.left)}px, ${Math.round(target.top)}px, 0) scale(${finalScale})`;
        // cascade — 타이틀이 mid-flight 일 때 시작
        $filmEnterOverlay._revealTimer = window.setTimeout(() => {
          $diagram.classList.add('title-arrived');
        }, 380);
        $filmEnterOverlay._cleanupTimer = window.setTimeout(cleanup, FILM_TITLE_MOVE_MS + 60);
      });
    }, FILM_TITLE_INVERT_MS);
  }, FILM_TITLE_HOLD_MS);
}

// 해시 라우팅 (뒤로 가기 대응)
function syncFromHash() {
  const id = location.hash.replace(/^#/, '');
  if (id && filmsById[id]) doEnterFilm(id, { skipTitleAnimation: true });
  else showLanding();
}

// ─── 다이어그램 ───
// stage 비율 강제 + wrap top (controls 아래) 동기화
// CSS: stage=relative, wrap=absolute top/left/right/bottom — wrap 높이는 absolute 좌표가 자동 결정
function enforceStageAspect() {
  const stage = document.getElementById('fr-stage');
  if (!stage) return;
  const w = stage.clientWidth;
  if (w <= 0) return;
  stage.style.height = `${Math.round(w * 10.5 / 22)}px`;     // enlarged chart area

  // controls 높이로 wrap top 갱신 (controls 폰트/패딩 변화 대응)
  const controls = stage.querySelector('.diagram-controls');
  const wrap = stage.querySelector('.diagram-wrap');
  if (controls && wrap) {
    wrap.style.top = `${controls.offsetHeight}px`;
  }
}

// 다이어그램 wrap 안에서 마우스/트랙패드 클릭-드래그 → 캔버스 팬
function attachDiagramPanDrag() {
  const wrap = document.getElementById('diagram-wrap');
  if (!wrap || wrap.dataset.panBound) return;
  wrap.dataset.panBound = '1';

  let dragging = false;
  let sx = 0, sy = 0, sLeft = 0, sTop = 0;

  wrap.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    // 점/도형 클릭은 그대로 (drag 시작 X)
    if (e.target.closest('circle, polygon, rect[data-point-id], path[data-point-id]')) return;
    if (e.target.closest('a, button')) return;
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    sLeft = wrap.scrollLeft; sTop = wrap.scrollTop;
    wrap.classList.add('is-panning');
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    wrap.scrollLeft = sLeft - (e.clientX - sx);
    wrap.scrollTop  = sTop  - (e.clientY - sy);
  });
  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove('is-panning');
  });
}
window.addEventListener('resize', () => {
  enforceStageAspect();
  if (state.view === 'diagram') renderDiagram();
});

function renderDiagram() {
  const film = filmsById[state.currentFilmId];
  if (!film) return;

  enforceStageAspect();          // 매 렌더마다 보장
  attachDiagramPanDrag();         // wrap 클릭-드래그 팬 (한 번만 부착됨)
  const $editLink = document.getElementById('edit-film-link');
  if ($editLink) $editLink.href = `./admin.html?film=${encodeURIComponent(state.currentFilmId)}`;

  // 헤더 좌측: 아카이브 ID + 영화 제목
  const filmIdx = films.indexOf(film) + 1;
  $archiveId.textContent = `SJUZHET [${String(filmIdx).padStart(3, '0')}] · ${(TYPE_LABEL[film.type] || film.type || '').toUpperCase()}`;
  $filmTitle.textContent = film.titleEn;
  if ($filmSubtitle) {
    // Memento 스타일 — 감독 영문만 (uppercase)
    $filmSubtitle.textContent = (film.directorEn || film.director || '').toUpperCase();
  }

  // Boarding pass 메타
  const dir = (film.directorEn || film.director || '').toUpperCase();
  const span = (film.storyTime.max - film.storyTime.min);
  const spanStr = film.storyTime.unit === 'year' ? span.toFixed(0) : span.toFixed(1);
  $bpFrom.textContent = formatStoryAxis(film.storyTime.min, film.storyTime.unit);
  $bpTo.textContent   = formatStoryAxis(film.storyTime.max, film.storyTime.unit);
  $bpRun.textContent  = `${film.runtime}'`;
  $bpDir.textContent  = dir.split(' ').slice(-1)[0] || dir;
  $bpYear.textContent = String(film.year);
  $bpPts.textContent  = String(film.points?.length || 0);
  $bpStubNum.textContent = String(filmIdx).padStart(2, '0');

  // Side rotate + figure references
  if ($sideRotate) $sideRotate.textContent = `${film.titleEn.toUpperCase()} · SJUZHET · v5`;
  if ($figRef)     $figRef.textContent = `FIG_01 · SPATIO-TEMPORAL SCATTER PLOT [ST / PT] · ${String(filmIdx).padStart(3, '0')}`;
  if ($figRefBot) {
    const modeName = state.scaleMode === 'normalize' ? 'MIN~MAX'
                  : state.compression >= 0.5         ? 'LOG'
                  :                                    'LINEAR';
    $figRefBot.textContent = `RUNNING TIME (0 – ${film.runtime}) · ${modeName} · ZOOM ${state.timeZoom.toFixed(1)}×`;
  }

  // 헤더 우측 (구) 메타 행은 보드패스로 대체됐으므로 비우기
  if ($headerRight) $headerRight.innerHTML = '';

  // 사이드바 구조 메타 — span/spanStr는 위에서 이미 선언됨
  const conns = film.connections || [];
  const progressCount = conns.filter(c => c.kind === 'progress').length;
  const jumpCount     = conns.filter(c => c.kind === 'jump').length;
  const flashCount    = conns.filter(c => c.kind === 'flashback').length;
  const omittedPts    = (film.points || []).filter(p => p.kind === 'omitted').length;

  $structuralMeta.innerHTML = `
    <dt>Total Points</dt><dd>${film.points.length}</dd>
    <dt>Story Span</dt><dd>${spanStr} ${film.storyTime.unit}</dd>
    <dt>Progressions</dt><dd>${progressCount}</dd>
    <dt>Jumps</dt><dd>${jumpCount}</dd>
    <dt>Flashbacks</dt><dd>${flashCount}</dd>
    <dt>Omitted</dt><dd>${omittedPts}</dd>
  `;

  $filmNote.textContent = film.storyTime.note || '';

  // Last Updated 표시 (요소 제거됐을 수 있으므로 null guard)
  if ($lastUpdated) {
    if (film.updatedAt) {
      const d = new Date(film.updatedAt);
      const fmt = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
                + ` ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      $lastUpdated.textContent = `Last Updated · ${fmt}`;
      const fresh = (Date.now() - d.getTime()) < 5 * 60 * 1000;
      $lastUpdated.classList.toggle('fresh', fresh);
    } else {
      $lastUpdated.textContent = 'Last Updated · source data';
      $lastUpdated.classList.remove('fresh');
    }
  }

  renderLegend(film);
  renderPeriodStrip(film);

  // density readout: 현재 점 수 / totalShots
  const defined = film.points.length;
  const total = Math.max(defined, film.totalShots || defined);
  if (!state.shotCount || state.shotCount < defined) state.shotCount = defined;
  $densityReadout.textContent = `${state.shotCount} / ${total}`;

  // ACTIVE_NODE 좌표 표시
  const sel = state.selectedPointId
    ? film.points.find(p => p.id === state.selectedPointId)
    : null;
  if (sel) {
    const yStr = formatStoryAxis(sel.storyTime, film.storyTime.unit);
    $activeNode.textContent =
      `ACTIVE_NODE — ${sel.id.toUpperCase()} // X: ${sel.filmTime} MIN // Y: ${yStr}`;
  } else {
    $activeNode.textContent = 'ACTIVE_NODE — IDLE';
  }

  renderFilm($svg, film, {
    scaleMode: state.scaleMode,
    compression: state.compression,
    shotCount: state.shotCount,
    timeZoom: state.timeZoom,
    selectedPointId: state.selectedPointId,
    onSelectPoint: selectPoint,
  });

  // v3 — forensic overlay 렌더 (axonometric layout)
  if (document.body.classList.contains('forensic-mode')) {
    renderForensic(film);
  }

  // 미니맵 viewport rect 는 SCALE / TIME ZOOM 변화에도 즉시 반영되어야 함.
  // renderFilm 직후 content size 가 갱신됐을 때 layout 이 settle 된 다음 호출.
  requestAnimationFrame(() => {
    updateMinimapViewport();
  });
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
}

// ─── v3 · Forensic Archive 렌더링 ────────────────────────
const RB_COLORS = [
  'var(--rb-1)','var(--rb-2)','var(--rb-3)','var(--rb-4)',
  'var(--rb-5)','var(--rb-6)','var(--rb-7)','var(--rb-8)',
];

function renderForensic(film) {
  const $banners = document.getElementById('fr-banners');
  const $annot   = document.getElementById('fr-annot-strip');
  const $sideL = document.getElementById('fr-side-l');
  const $sideR = document.getElementById('fr-side-r');
  if (!$banners || !$annot) return;

  // 점들 — filmTime 순으로 정렬 (좌→우 시간축)
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);

  // 사이드 라벨 — 영화별 갱신
  if ($sideL) $sideL.textContent = `${film.titleEn.toUpperCase()} · FORENSIC ARCHIVE · v5`;
  if ($sideR) $sideR.textContent = `SJUZHET · ${(film.directorEn || film.director || '').toUpperCase()} · ${film.year}`;

  // ─── 1. 상단 hanging banners — 카드형 (#S01 / photo / 라벨 / 2줄 메타) ───
  $banners.innerHTML = sorted.map((p, i) => {
    const period = (film.periods || []).find(pp => pp.id === p.periodId);
    const periodLabel = (period?.labelEn || period?.label || '—').toUpperCase();
    const metaTop = `${p.id.toUpperCase()} · ${p.filmTime}'`;
    const sceneNum = `#S${String(i + 1).padStart(2, '0')}`;
    return `
      <div class="fr-banner" data-pid="${esc(p.id)}" data-i="${i}">
        <div class="fr-scene-num">${sceneNum}</div>
        <div class="fr-banner-photo">
          ${p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.label || p.id)}" loading="lazy" />`
            : `<span class="ph"></span>`}
        </div>
        <div class="fr-banner-info">
          <div class="fr-banner-cap">${esc(p.label || p.id)}</div>
          <div class="fr-banner-meta">
            <span class="fr-meta-1">${esc(metaTop)}</span>
            <span class="fr-meta-2">${esc(periodLabel)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
  // 클릭 → 해당 점의 Scene Analysis (FIG_02) 진입
  $banners.querySelectorAll('.fr-banner').forEach(el => {
    el.addEventListener('click', () => {
      const pid = el.dataset.pid;
      if (!pid) return;
      window.dispatchEvent(new CustomEvent('open-scene', { detail: { pointId: pid } }));
    });
  });
  if (state.selectedPointId) {
    const cur = $banners.querySelector(`.fr-banner[data-pid="${state.selectedPointId}"]`);
    if (cur) cur.classList.add('is-current');
  }

  // periods는 dossier/legend 채울 때만 사용
  const periods = (film.periods || []).filter(p =>
    sorted.some(pt => pt.periodId === p.id)
  );
  const eventList = (film.events || []).filter(ev => sorted.some(p => p.eventId === ev.id));

  // ─── 7. 하단 dense annotation columns ───
  $annot.innerHTML = sorted.map((p, i) => {
    const text = (p.description || p.label || p.id)
      .replace(/\s+/g, ' ')
      .slice(0, 240);
    const label = (p.label || p.id);
    return `
      <div class="fr-annot-col" data-pid="${esc(p.id)}" data-i="${i}">
        <div class="annot-head">
          <span class="annot-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="annot-time">${p.filmTime}'</span>
        </div>
        <div class="annot-line" aria-hidden="true"></div>
        <div class="annot-body">
          <div class="annot-label">${esc(label)}</div>
          <p class="annot-text">${esc(text)}</p>
        </div>
      </div>
    `;
  }).join('');
  $annot.querySelectorAll('.fr-annot-col').forEach(el => {
    el.addEventListener('click', () => {
      const pid = el.dataset.pid;
      if (pid && typeof window._selectPoint === 'function') window._selectPoint(pid);
    });
  });

  // ─── 8. period legend 색 swatch 채우기 ───
  const $legendPeriodsEl = document.getElementById('legend-periods');
  if ($legendPeriodsEl) {
    $legendPeriodsEl.innerHTML = periods.map((p, i) => `
      <li><span class="swatch" style="background:${RB_COLORS[i % RB_COLORS.length]}"></span>${esc(p.labelEn || p.label)}</li>
    `).join('');
  }
  const $legendEventsEl = document.getElementById('legend-events');
  if ($legendEventsEl && eventList.length) {
    $legendEventsEl.innerHTML = eventList.map((ev, i) => `
      <li><span class="swatch" style="background:${RB_COLORS[(i + 4) % RB_COLORS.length]}"></span>${esc(ev.labelEn || ev.label)}</li>
    `).join('');
  } else if ($legendEventsEl) {
    $legendEventsEl.innerHTML = '<li style="color:var(--ink-fr-soft); font-size:10px;">— no events tagged —</li>';
  }

  // ─── 9. banner hover → 다이어그램 점으로 연결 라인 ───
  attachBannerHoverLinks();

  // ─── 10. 미니맵 (Nuke 스타일 navigator) ───
  renderMinimap(film);
}

// ─── 미니맵 — 우상단, 클릭/드래그 네비게이션 ────────────────────
const RB_COLORS_MINI = [
  'var(--rb-1)','var(--rb-2)','var(--rb-3)','var(--rb-4)',
  'var(--rb-5)','var(--rb-6)','var(--rb-7)','var(--rb-8)',
];
let _minimapInited = false;

function renderMinimap(film) {
  const minimap = document.getElementById('fr-minimap');
  const preview = document.getElementById('mini-preview');
  const viewport = document.getElementById('mini-viewport');
  if (!minimap || !preview || !viewport) return;

  // 미니맵 preview SVG
  const miniW = minimap.clientWidth;
  const miniH = minimap.clientHeight;
  preview.setAttribute('viewBox', `0 0 ${miniW} ${miniH}`);
  preview.setAttribute('width', miniW);
  preview.setAttribute('height', miniH);
  preview.innerHTML = '';

  if (!(film.points || []).length) { updateMinimapViewport(); return; }

  // 메인 다이어그램 SVG 좌표를 그대로 축소해서 사용 — compression mode (LIN/LOG/MAX) /
  // timezoom 변경에 따른 점 위치 변화가 미니맵에 그대로 반영됨.
  const $diagram = document.getElementById('diagram');
  const vb = $diagram?.viewBox?.baseVal;
  const vbW = vb?.width || 1;
  const vbH = vb?.height || 1;

  // 시기별 색
  const periodColorBy = Object.fromEntries(
    (film.periods || []).map((p, i) => [p.id, RB_COLORS_MINI[i % RB_COLORS_MINI.length]])
  );

  // 점 그리기 (메인 SVG 의 실제 점 위치를 축소)
  const pad = 6;
  const innerW = miniW - pad * 2;
  const innerH = miniH - pad * 2;
  for (const p of (film.points || [])) {
    const svgPt = $diagram?.querySelector(`[data-point-id="${p.id}"]`);
    if (!svgPt) continue;
    let cx, cy;
    try {
      const bb = svgPt.getBBox();
      cx = bb.x + bb.width / 2;
      cy = bb.y + bb.height / 2;
    } catch (_) { continue; }
    const x = pad + (cx / vbW) * innerW;
    const y = pad + (cy / vbH) * innerH;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', x.toFixed(1));
    dot.setAttribute('cy', y.toFixed(1));
    dot.setAttribute('r', '1.8');
    dot.setAttribute('fill', periodColorBy[p.periodId] || '#1c1c18');
    preview.appendChild(dot);
  }

  if (!_minimapInited) initMinimapInteraction();
  updateMinimapViewport();
}

function updateMinimapViewport() {
  const minimap = document.getElementById('fr-minimap');
  const viewport = document.getElementById('mini-viewport');
  const wrap = document.querySelector('.fr-stage .diagram-wrap');
  const content = document.getElementById('diagram-content');
  if (!minimap || !viewport || !wrap || !content) return;

  const contentW = content.offsetWidth || 1;
  const contentH = content.offsetHeight || 1;
  const viewW = wrap.clientWidth;
  const viewH = wrap.clientHeight;
  const miniW = minimap.clientWidth;
  const miniH = minimap.clientHeight;

  const scaleX = miniW / contentW;
  const scaleY = miniH / contentH;

  viewport.style.left   = `${(wrap.scrollLeft * scaleX).toFixed(1)}px`;
  viewport.style.top    = `${(wrap.scrollTop * scaleY).toFixed(1)}px`;
  viewport.style.width  = `${Math.min(miniW, viewW * scaleX).toFixed(1)}px`;
  viewport.style.height = `${Math.min(miniH, viewH * scaleY).toFixed(1)}px`;
}

function initMinimapInteraction() {
  const minimap = document.getElementById('fr-minimap');
  const viewport = document.getElementById('mini-viewport');
  const wrap = document.querySelector('.fr-stage .diagram-wrap');
  const content = document.getElementById('diagram-content');
  if (!minimap || !viewport || !wrap || !content) return;
  _minimapInited = true;

  // wrap 스크롤 → viewport 동기화
  wrap.addEventListener('scroll', updateMinimapViewport, { passive: true });

  // 윈도우 리사이즈 → 재계산
  window.addEventListener('resize', updateMinimapViewport);

  // 미니맵 클릭 (viewport 밖) → 해당 위치로 점프
  minimap.addEventListener('mousedown', (e) => {
    if (e.target === viewport || viewport.contains(e.target)) return;   // viewport drag 가 처리
    const rect = minimap.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const contentW = content.offsetWidth;
    const contentH = content.offsetHeight;
    const viewW = wrap.clientWidth;
    const viewH = wrap.clientHeight;
    const targetL = (mx / rect.width)  * contentW - viewW / 2;
    const targetT = (my / rect.height) * contentH - viewH / 2;
    wrap.scrollLeft = Math.max(0, targetL);
    wrap.scrollTop  = Math.max(0, targetT);
  });

  // viewport 드래그 → wrap 팬
  let drag = null;
  viewport.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    viewport.classList.add('is-dragging');
    viewport.setPointerCapture(e.pointerId);
    drag = {
      x: e.clientX, y: e.clientY,
      sL: wrap.scrollLeft, sT: wrap.scrollTop,
      contentW: content.offsetWidth, contentH: content.offsetHeight,
      miniW: minimap.clientWidth, miniH: minimap.clientHeight,
    };
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    wrap.scrollLeft = drag.sL + dx * (drag.contentW / drag.miniW);
    wrap.scrollTop  = drag.sT + dy * (drag.contentH / drag.miniH);
  });
  function endDrag(e) {
    if (!drag) return;
    drag = null;
    viewport.classList.remove('is-dragging');
    try { viewport.releasePointerCapture(e.pointerId); } catch {}
  }
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // 미니맵 토글 — close 버튼 / 메뉴 항목 / 우상단 라벨 셋이 모두 동기화
  const closeBtn = document.getElementById('mini-close');
  const menuItem = document.getElementById('menu-minimap');
  const toggleLabel = document.getElementById('minimap-toggle-label');
  const MINIMAP_KEY = 'plotArchive_v5_minimap';

  function setMinimapVisible(on) {
    if (on) {
      minimap.classList.remove('is-hidden');
    } else {
      minimap.classList.add('is-hidden');
    }
    if (menuItem) {
      menuItem.setAttribute('aria-pressed', String(!!on));
      const state = menuItem.querySelector('.menu-state');
      if (state) state.textContent = on ? state.dataset.on || 'ON' : state.dataset.off || 'OFF';
    }
    if (toggleLabel) {
      toggleLabel.setAttribute('aria-pressed', String(!!on));
    }
    try { localStorage.setItem(MINIMAP_KEY, on ? '1' : '0'); } catch {}
  }
  function toggleMinimap() {
    const isHidden = minimap.classList.contains('is-hidden');
    setMinimapVisible(isHidden);
  }
  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMinimapVisible(false);
  });
  menuItem?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMinimap();
  });
  toggleLabel?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMinimap();
  });
  // 초기 상태 — localStorage 우선
  try {
    const saved = localStorage.getItem(MINIMAP_KEY);
    if (saved === '0') setMinimapVisible(false);
    else setMinimapVisible(true);     // 기본 ON
  } catch { setMinimapVisible(true); }
}

// Dossier 토글 — 우측 panel 전체를 한 클릭으로 ON/OFF
function initDossierToggle() {
  const menuItem = document.getElementById('menu-dossier');
  const dossier = document.querySelector('.fr-dossier');
  if (!menuItem || !dossier) return;
  if (menuItem.dataset.bound === '1') return;
  menuItem.dataset.bound = '1';
  const DOSSIER_KEY = 'plotArchive_v5_dossier';

  function setDossierVisible(on) {
    document.body.classList.toggle('dossier-off', !on);
    menuItem.setAttribute('aria-pressed', String(!!on));
    const state = menuItem.querySelector('.menu-state');
    if (state) state.textContent = on ? state.dataset.on || 'ON' : state.dataset.off || 'OFF';
    try { localStorage.setItem(DOSSIER_KEY, on ? '1' : '0'); } catch {}
  }
  menuItem.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOff = document.body.classList.contains('dossier-off');
    setDossierVisible(isOff);
  });
  // 초기 상태 — localStorage 우선
  try {
    const saved = localStorage.getItem(DOSSIER_KEY);
    if (saved === '0') setDossierVisible(false);
    else setDossierVisible(true);
  } catch { setDossierVisible(true); }
}

// hover 시 banner 중심 → 해당 점의 화면 좌표로 점선 그리기
function attachBannerHoverLinks() {
  const $overlay = document.getElementById('fr-link-overlay');
  const $banners = document.getElementById('fr-banners');
  const $body = document.querySelector('.diagram-body.forensic');
  if (!$overlay || !$banners || !$body) return;

  function clearLink() {
    $overlay.innerHTML = '';
  }

  function drawLink(pid) {
    if (!pid) return clearLink();
    const banner = $banners.querySelector(`.fr-banner[data-pid="${pid}"]`);
    const svgPoint = document.querySelector(`svg#diagram [data-point-id="${pid}"]`);
    const $stage = document.getElementById('fr-stage');
    if (!banner || !svgPoint || !$stage) return clearLink();

    const bodyRect = $body.getBoundingClientRect();
    const bRect = banner.getBoundingClientRect();
    const pRect = svgPoint.getBoundingClientRect();
    const sRect = $stage.getBoundingClientRect();

    // stage 박스 내부 좌표(body 기준) — 외곽선 안쪽으로 약간 들여서 clamp
    const PAD = 2;
    const sLeft   = sRect.left   - bodyRect.left + PAD;
    const sRight  = sRect.right  - bodyRect.left - PAD;
    const sTop    = sRect.top    - bodyRect.top  + PAD;
    const sBottom = sRect.bottom - bodyRect.top  - PAD;

    // banner 박스 바깥 바로 아래에서 시작 — 메타 텍스트(P1·00, ROBBERY...) 와 겹치지 않도록
    const x1 = bRect.left + bRect.width / 2 - bodyRect.left;
    const y1 = bRect.bottom - bodyRect.top + 6;
    // svg 점 중심 (timeZoom/scale 로 stage 밖이면 음수/큰 값 가능)
    const x2raw = pRect.left + pRect.width / 2 - bodyRect.left;
    const y2raw = pRect.top  + pRect.height / 2 - bodyRect.top;

    // 점이 stage 박스 시야 밖이면 stage 외곽선에 끝점을 clamp → 박스 안으로 '들어가는' 느낌
    const x2 = Math.max(sLeft, Math.min(sRight, x2raw));
    const y2 = Math.max(sTop,  Math.min(sBottom, y2raw));
    const isClipped = (x2 !== x2raw) || (y2 !== y2raw);

    // bezier 휘어짐을 위한 중간 점
    const my = y1 + (y2 - y1) * 0.55;

    const path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${my.toFixed(1)}, ${x2.toFixed(1)} ${my.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    $overlay.setAttribute('viewBox', `0 0 ${bodyRect.width} ${bodyRect.height}`);
    $overlay.setAttribute('width', bodyRect.width);
    $overlay.setAttribute('height', bodyRect.height);

    // 점이 stage 밖으로 잘렸으면 끝점 dot 은 숨김 (선이 외곽선 안쪽으로 사라지는 듯)
    const endDot = isClipped
      ? ''
      : `<circle class="fr-link-dot is-active" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" />`;
    $overlay.innerHTML = `
      <path class="fr-link is-active" d="${path}" />
      ${endDot}
      <circle class="fr-link-dot is-active" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.5" />
    `;
  }

  $banners.querySelectorAll('.fr-banner').forEach(el => {
    el.addEventListener('mouseenter', () => drawLink(el.dataset.pid));
    el.addEventListener('mouseleave', clearLink);
  });

  // 리사이즈 시 overlay 좌표 재계산 안 해도 hover 시 다시 계산되므로 OK
  window.addEventListener('resize', clearLink);
}

function formatStoryAxis(v, unit) {
  if (unit === 'year') return v.toFixed(2);
  if (unit === 'hour') return `${v}h`;
  if (unit === 'day')  return `D${v}`;
  if (unit === 'episode') return `E${v}`;
  return String(v);
}

// ESC로 선택 해제
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.selectedPointId) {
    state.selectedPointId = null;
    renderDiagram();
  }
});

function renderPeriodStrip(film) {
  if (!$periodStrip) return;
  const periods = film.periods || [];
  if (periods.length === 0) { $periodStrip.innerHTML = ''; return; }
  // 각 period에 속한 점 수 + 그 영화 안에서 처음 등장하는 filmTime 순으로 정렬
  const cells = periods.map(p => {
    const pts = (film.points || []).filter(pt => pt.periodId === p.id);
    const firstFilmTime = pts.length ? Math.min(...pts.map(pt => pt.filmTime)) : Infinity;
    return { id: p.id, period: p, count: pts.length, firstFilmTime };
  }).filter(c => c.count > 0)
    .sort((a, b) => a.firstFilmTime - b.firstFilmTime);

  $periodStrip.innerHTML = cells.map((c, i) => `
    <div class="period-cell" data-period-id="${c.id}">
      <span class="pc-num">[${String(i + 1).padStart(2, '0')}]</span>
      <span class="pc-name">${esc(c.period.labelEn || c.period.label || '')}</span>
      <span class="pc-count">${c.count} pts</span>
      <span class="pc-drill" data-drill="${c.id}">▶ View Sequence</span>
    </div>
  `).join('');

  $periodStrip.querySelectorAll('.period-cell').forEach(cell => {
    cell.addEventListener('click', (e) => {
      // 드릴다운 라벨 클릭 시 → 시기 전체 sequence 모달
      if (e.target.closest('.pc-drill')) {
        e.stopPropagation();
        openSequence(cell.dataset.periodId);
        return;
      }
      // 그 외 영역 클릭 시 → 첫 점 선택
      const pid = cell.dataset.periodId;
      const firstPt = (film.points || []).find(p => p.periodId === pid);
      if (firstPt) selectPoint(firstPt.id);
    });
  });

  // 선택된 점이 속한 period 강조
  const sel = state.selectedPointId
    ? film.points.find(p => p.id === state.selectedPointId)
    : null;
  if (sel?.periodId) {
    const active = $periodStrip.querySelector(`[data-period-id="${sel.periodId}"]`);
    if (active) active.classList.add('active');
  }
}

function renderLegend(film) {
  $legendPeriods.innerHTML = '';
  for (const p of film.periods || []) {
    const li = document.createElement('li');
    li.appendChild(shapeSwatch(p.shape));
    li.appendChild(document.createTextNode(p.label));
    $legendPeriods.appendChild(li);
  }

  $legendEvents.innerHTML = '';
  for (const e of film.events || []) {
    const li = document.createElement('li');
    const dot = document.createElement('span');
    dot.className = 'key-dot small';
    dot.style.marginLeft = '3px';
    li.appendChild(dot);
    li.appendChild(document.createTextNode(e.label));
    $legendEvents.appendChild(li);
  }
}

function shapeSwatch(shape) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 16); svg.setAttribute('height', 16);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.classList.add('shape-swatch');
  const spec = shapePath(shape, 8, 8, 5.5);
  const node = document.createElementNS(NS, spec.tag);
  for (const [k, v] of Object.entries(spec.attrs)) node.setAttribute(k, v);
  node.setAttribute('fill', '#000');
  node.setAttribute('stroke', '#000');
  svg.appendChild(node);
  return svg;
}

// ─── 컨트롤 이벤트 ───
$slider.addEventListener('input', () => {
  state.compression = Number($slider.value) / 100;
  // 슬라이더 만지면 normalize에서 빠져나옴
  if (state.scaleMode === 'normalize') state.scaleMode = 'log';
  $sliderVal.textContent = state.compression.toFixed(2);
  updateModeButtons();
  renderDiagram();
});

$btnLinear.addEventListener('click', () => {
  state.scaleMode = 'log';   // mode는 log 유지, 슬라이더만 0으로
  state.compression = 0;
  $slider.value = 0;
  $sliderVal.textContent = '0.00';
  updateModeButtons();
  renderDiagram();
});
$btnLog.addEventListener('click', () => {
  state.scaleMode = 'log';
  state.compression = 1;
  $slider.value = 100;
  $sliderVal.textContent = '1.00';
  updateModeButtons();
  renderDiagram();
});
$btnMax.addEventListener('click', () => {
  // 슬라이더를 끝까지 (max=200 → compression=2.0)
  state.scaleMode = 'log';
  state.compression = 2;
  $slider.value = 200;
  $sliderVal.textContent = '2.00';
  updateModeButtons();
  renderDiagram();
});

// ─── Header 햄버거 메뉴 토글 ───
const $menuToggle = document.getElementById('menu-toggle');
const $menuDropdown = document.getElementById('menu-dropdown');
const $menuDownload = document.getElementById('menu-download');
const $menuDownloadSub = document.getElementById('menu-download-sub');

function closeMenu() {
  if (!$menuDropdown) return;
  $menuDropdown.hidden = true;
  $menuToggle?.setAttribute('aria-expanded', 'false');
  if ($menuDownloadSub) $menuDownloadSub.hidden = true;
  $menuDownload?.setAttribute('aria-expanded', 'false');
}
function toggleMenu() {
  if (!$menuDropdown) return;
  const wasHidden = $menuDropdown.hidden;
  $menuDropdown.hidden = !wasHidden;
  $menuToggle?.setAttribute('aria-expanded', String(wasHidden));
  if (!wasHidden) {
    // 닫힐 때 sub 도 함께 닫음
    if ($menuDownloadSub) $menuDownloadSub.hidden = true;
    $menuDownload?.setAttribute('aria-expanded', 'false');
  }
}
$menuToggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleMenu();
});
$menuDownload?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!$menuDownloadSub) return;
  const wasHidden = $menuDownloadSub.hidden;
  $menuDownloadSub.hidden = !wasHidden;
  $menuDownload.setAttribute('aria-expanded', String(wasHidden));
});
// 메뉴 밖 클릭 → 닫기
document.addEventListener('click', (e) => {
  if (!$menuDropdown || $menuDropdown.hidden) return;
  if (e.target.closest('.menu-container')) return;
  closeMenu();
});
// Esc → 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $menuDropdown && !$menuDropdown.hidden) closeMenu();
});

$densitySlider.addEventListener('input', () => {
  state.shotCount = Number($densitySlider.value);
  renderDiagram();
});

$timezoomSlider.addEventListener('input', () => {
  state.timeZoom = Number($timezoomSlider.value) / 100;
  $timezoomReadout.textContent = `${state.timeZoom.toFixed(1)}×`;
  renderDiagram();
});

function updateModeButtons() {
  let active;
  if      (state.compression >= 1.9)  active = $btnMax;     // 슬라이더 max 근처
  else if (state.compression >= 0.5)  active = $btnLog;
  else                                 active = $btnLinear;
  for (const b of [$btnLinear, $btnLog, $btnMax]) {
    b.classList.toggle('active', b === active);
  }
}

$backBtn.addEventListener('click', () => showLanding());
initDossierToggles();
initDossierToggle();
// hashchange 핸들러는 syncFromHashDeep으로 단일화 (아래에서 등록)

// ─── 3D 캐러셀 회전 — 휠 / 드래그 ───
let scrollEndTimer = null;
function setScrolling(on) {
  if (!$ringInner) return;
  $ringInner.classList.toggle('scrolling', on);
}
function scheduleSnap() {
  clearTimeout(scrollEndTimer);
  scrollEndTimer = setTimeout(() => {
    setScrolling(false);
    state.ringRotation = Math.round(state.ringRotation / ANGLE_STEP) * ANGLE_STEP;
    applyRingRotation();
    updateActiveCard();
  }, 140);
}

$ring.addEventListener('wheel', (e) => {
  if (state.view !== 'landing') return;
  e.preventDefault();
  setScrolling(true);
  // 휠 deltaY 보정: sensitivity 더 낮춰 트랙패드 아래로 swipe 시 너무 빠르지 않게
  state.ringRotation -= e.deltaY * 0.06;
  applyRingRotation();
  scheduleSnap();
}, { passive: false });

// 드래그 (pointer)
let dragState = null;
$ring.addEventListener('pointerdown', (e) => {
  if (state.view !== 'landing') return;
  if (e.target.closest('button.ring-item')) {
    // 카드 자체 클릭은 드래그로 가로채지 않음
    dragState = { dragging: false, startX: e.clientX, startRot: state.ringRotation, captured: false };
    return;
  }
  dragState = { dragging: true, startX: e.clientX, startRot: state.ringRotation, captured: true };
  $ring.setPointerCapture(e.pointerId);
  setScrolling(true);
});
$ring.addEventListener('pointermove', (e) => {
  if (!dragState) return;
  const dx = e.clientX - dragState.startX;
  if (!dragState.dragging && Math.abs(dx) > 6) dragState.dragging = true;
  if (dragState.dragging) {
    if (!dragState.captured) {
      $ring.setPointerCapture(e.pointerId);
      dragState.captured = true;
      setScrolling(true);
    }
    // 드래그 sensitivity: 1px = 0.09° (한 칸 18° ≈ 200px 드래그)
    state.ringRotation = dragState.startRot - dx * 0.09;
    applyRingRotation();
  }
});
function endDrag(e) {
  if (!dragState) return;
  const wasDragging = dragState.dragging;
  if (dragState.captured) {
    try { $ring.releasePointerCapture(e.pointerId); } catch {}
  }
  dragState = null;
  if (wasDragging) scheduleSnap();
}
$ring.addEventListener('pointerup', endDrag);
$ring.addEventListener('pointercancel', endDrag);

// 키보드:
//   ← / →           다음/이전 슬롯
//   Shift + ← / →   다음/이전 영화
//   Enter / Space   정면 영화 입장
document.addEventListener('keydown', (e) => {
  if (state.view !== 'landing') return;
  // 검색 인풋에 포커스 있으면 글로벌 키 비활성 (텍스트 입력/커서 이동 우선)
  if (e.target === $search) return;

  if (e.key === 'ArrowRight') {
    e.preventDefault();
    if (e.shiftKey) {
      const next = FILM_SLOTS.find(s => s > state.activeRingIdx) ?? FILM_SLOTS[0];
      rotateToIndex(next);
    } else {
      rotateToIndex((state.activeRingIdx + 1) % TOTAL_SLOTS);
    }
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    if (e.shiftKey) {
      const sortedDesc = [...FILM_SLOTS].sort((a, b) => b - a);
      const prev = sortedDesc.find(s => s < state.activeRingIdx) ?? sortedDesc[0];
      rotateToIndex(prev);
    } else {
      rotateToIndex((state.activeRingIdx - 1 + TOTAL_SLOTS) % TOTAL_SLOTS);
    }
  } else if (e.key === 'Enter' || e.key === ' ') {
    const film = FILM_BY_SLOT[state.activeRingIdx];
    if (film) {
      e.preventDefault();
      enterFilm(film.id);
    }
  }
});

// ─── 검색: 제목 또는 감독 ───
function searchFilms(q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  return films.filter(f => {
    const fields = [f.title, f.titleEn, f.director, f.directorEn || ''];
    return fields.some(s => s.toLowerCase().includes(needle));
  });
}

$search.addEventListener('input', () => {
  const q = $search.value;
  if (!q.trim()) {
    $searchStatus.textContent = '';
    return;
  }
  const matches = searchFilms(q);
  if (matches.length === 0) {
    $searchStatus.textContent = 'No match';
    return;
  }
  $searchStatus.textContent = `${matches.length} match${matches.length > 1 ? 'es' : ''}`;
  // 첫 매치로 캐러셀 회전
  const filmIdx = films.indexOf(matches[0]);
  rotateToIndex(FILM_SLOTS[filmIdx]);
});

// 상단 Search 버튼 — 검색 인풋 토글 (열기/닫기)
const $landingSearchWrap = document.querySelector('.landing-search');

function openSearch() {
  if (!$landingSearchWrap) return;
  $landingSearchWrap.classList.add('is-open');
  $navSearchBtn?.classList.add('is-active');
  requestAnimationFrame(() => { $search.focus(); $search.select(); });
}
function closeSearch() {
  if (!$landingSearchWrap) return;
  $landingSearchWrap.classList.remove('is-open');
  $navSearchBtn?.classList.remove('is-active');
  $search.value = '';
  $searchStatus.textContent = '';
  $search.blur();
}
function toggleSearch() {
  if ($landingSearchWrap?.classList.contains('is-open')) closeSearch();
  else openSearch();
}

$navSearchBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  toggleSearch();
});

// 단축키: "/" 누르면 검색창 열고 포커스 (랜딩일 때)
document.addEventListener('keydown', (e) => {
  if (state.view !== 'landing') return;
  if (e.target === $search) return;
  if (e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
    e.preventDefault();
    openSearch();
  }
});

$search.addEventListener('keydown', (e) => {
  // 글로벌 키 핸들러로 새지 않도록
  e.stopPropagation();

  if (e.key === 'Enter') {
    e.preventDefault();
    const film = FILM_BY_SLOT[state.activeRingIdx];
    if (film) enterFilm(film.id);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeSearch();
  } else if (e.key === 'ArrowDown' || e.key === 'Tab') {
    // 다음 매치로
    const q = $search.value;
    const matches = searchFilms(q);
    if (matches.length > 1) {
      e.preventDefault();
      const currentFilm = FILM_BY_SLOT[state.activeRingIdx];
      const curIdx = matches.indexOf(currentFilm);
      const next = matches[(curIdx + 1) % matches.length];
      rotateToIndex(FILM_SLOTS[films.indexOf(next)]);
    }
  }
});

// ─── 리사이즈 ───
let resizeRAF = null;
window.addEventListener('resize', () => {
  if (resizeRAF) cancelAnimationFrame(resizeRAF);
  resizeRAF = requestAnimationFrame(() => {
    if (state.view === 'landing') buildRing();
    else renderDiagram();
  });
});

// ─────────────────────────────────────────────────────
// DEV v3 추가 기능들
// ─────────────────────────────────────────────────────

// ─── Toast ───
function showAppToast(msg) {
  let t = document.querySelector('.app-toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'app-toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 1800);
}

// ─── 분석 화면 ← → 영화 prev/next ───
function navFilm(delta) {
  if (state.view !== 'diagram') return;
  const cur = films.findIndex(f => f.id === state.currentFilmId);
  if (cur < 0) return;
  const next = (cur + delta + films.length) % films.length;
  enterFilm(films[next].id, { skipTitleAnimation: true });
}
$prevFilmBtn?.addEventListener('click', () => navFilm(-1));
$nextFilmBtn?.addEventListener('click', () => navFilm(+1));

// ─────────────────────────────────────────────────────
// SCENE DETAIL — 점 확대 분석 평면 (FIG_02)
// ─────────────────────────────────────────────────────
let sceneOpen = false;
let sceneCurrentId = null;

function openScene(pointId) {
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const p = film.points.find(pt => pt.id === pointId);
  if (!p) return;
  sceneOpen = true;
  sceneCurrentId = pointId;
  $sceneDetail.hidden = false;
  $sceneDetail.setAttribute('aria-hidden', 'false');
  document.body.classList.add('scene-open');
  renderScene(film, p);
  // hash에 scene 단계 추가
  const hash = `#${film.id}/${p.id}/scene`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function closeScene() {
  if (!sceneOpen) return;
  sceneOpen = false;
  sceneCurrentId = null;
  $sceneDetail.hidden = true;
  $sceneDetail.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('scene-open');
  // hash 복귀
  const film = filmsById[state.currentFilmId];
  if (film && state.selectedPointId) {
    history.replaceState(null, '', `#${film.id}/${state.selectedPointId}`);
  } else if (film) {
    history.replaceState(null, '', `#${film.id}`);
  }
}

function renderScene(film, p) {
  // 헤더
  const idx = film.points.indexOf(p);
  $sdRef.textContent = `${String(films.indexOf(film) + 1).padStart(3, '0')}.${p.id.toUpperCase()}`;
  $sdTitle.textContent = `${String(idx + 1).padStart(2, '0')} · ${film.titleEn} — ${p.label || p.id}`;

  // Boarding Pass mini — UI 에서 제거됨, null guard
  const period = (film.periods || []).find(pp => pp.id === p.periodId);
  const event  = (film.events  || []).find(ev => ev.id === p.eventId);

  $sdPeriod.textContent = period ? (period.labelEn || period.label) : '—';
  $sdEvent.textContent  = event  ? (event.labelEn  || event.label)  : '—';

  // Coordinates dl
  const yStr = formatStoryAxis(p.storyTime, film.storyTime.unit);
  $sdCoords.innerHTML = `
    <dt>Film Time</dt><dd>${p.filmTime} min</dd>
    <dt>Story Time</dt><dd>${yStr}</dd>
    <dt>Kind</dt><dd>${(p.kind || 'emphasis').toUpperCase()}</dd>
    <dt>Weight</dt><dd>${typeof p.weight === 'number' ? p.weight.toFixed(2) : (p.eventId ? '1.45' : '1.00')}</dd>
  `;

  // Center: 이미지 / 라벨 / 인용 / 설명
  $sdId.textContent = p.id.toUpperCase();
  $sdLabel.textContent = p.label || p.id;
  if (p.image) {
    $sdImage.innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.label || p.id)}" loading="lazy" />`;
  } else {
    $sdImage.innerHTML = `<span class="img-placeholder">SCENE IMAGE PENDING</span>`;
  }
  if (p.quote) {
    $sdQuote.hidden = false;
    $sdQuote.textContent = `"${p.quote}"`;
  } else {
    $sdQuote.hidden = true;
  }
  $sdDescription.textContent = p.description || '';

  // 우측: linked points
  renderLinkedList(film, p);

  // 미니 타임라인 + 하단 figure sequence
  renderMiniTimeline(film, p);
  renderRibbon(film, p, period, event);
  renderFigureSequence(film, p);

  // footer 좌표
  $sdCoordReadout.textContent = `[${idx + 1}/${film.points.length}] · X ${p.filmTime} MIN · Y ${yStr}`;
}

function renderLinkedList(film, p) {
  // Adjacent: 영화 내 모든 점을 filmTime 순서로 (현재 점 제외)
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);
  const adj = sorted.filter(pt => pt.id !== p.id);
  $sdAdjacent.innerHTML = adj.length
    ? adj.map(pt => ptCardHtml(pt, film, false)).join('')
    : '<div class="empty">— no adjacent points —</div>';

  // Same period (현재 점 제외, filmTime 순)
  const siblings = (film.points || [])
    .filter(pt => pt.periodId === p.periodId && pt.id !== p.id)
    .sort((a, b) => a.filmTime - b.filmTime);
  $sdSiblings.innerHTML = siblings.length
    ? siblings.map(pt => ptCardHtml(pt, film, false)).join('')
    : '<div class="empty">— solo in this period —</div>';

  // Same event (filmTime 순)
  const eventKin = p.eventId
    ? (film.points || [])
        .filter(pt => pt.eventId === p.eventId && pt.id !== p.id)
        .sort((a, b) => a.filmTime - b.filmTime)
    : [];
  $sdEventKin.innerHTML = eventKin.length
    ? eventKin.map(pt => ptCardHtml(pt, film, false)).join('')
    : (p.eventId
        ? '<div class="empty">— solo in this event —</div>'
        : '<div class="empty">— no event tagged —</div>');

  // 이벤트 위임 — ADJACENT IN PLOT 은 사용자 요청으로 click 비활성 (영화 분 단위 안 바뀜)
  [$sdSiblings, $sdEventKin].forEach(root => {
    root.querySelectorAll('.pt-card').forEach(card => {
      card.addEventListener('click', () => {
        const pid = card.dataset.pid;
        if (pid) openScene(pid);
      });
    });
  });
}

function ptCardHtml(pt, film, isCurrent) {
  const yStr = formatStoryAxis(pt.storyTime, film.storyTime.unit);
  return `
    <div class="pt-card ${isCurrent ? 'is-current' : ''}" data-pid="${esc(pt.id)}">
      <span class="pt-id">${esc(pt.id.toUpperCase())}</span>
      <span class="pt-label">${esc(pt.label || pt.id)}</span>
      <span class="pt-meta">${pt.filmTime}' · ${yStr}</span>
    </div>
  `;
}

function renderRibbon(film, p, period, event) {
  if (!$sdRibbon) return;
  // 사용자 요청 — PERIOD / EVENT / KIND 글자 제거 (strip 자체는 빈 채로 둬서 visual gap 유지)
  $sdRibbon.innerHTML = '';
}

function renderFigureSequence(film, p) {
  if (!$sdFigures) return;
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);
  $sdFigures.innerHTML = sorted.map(pt => `
    <div class="fig-pt ${pt.id === p.id ? 'is-current' : ''} ${pt.eventId ? 'has-event' : ''}" data-pid="${esc(pt.id)}" title="${esc(pt.label || pt.id)} · ${pt.filmTime}'">
      <span class="fig-icon"></span>
      <span class="fig-id">${esc(pt.id.toUpperCase())}</span>
    </div>
  `).join('');
  $sdFigures.querySelectorAll('.fig-pt').forEach(el => {
    el.addEventListener('click', () => openScene(el.dataset.pid));
  });
  // 현재 figure가 보이는 위치로 스크롤
  const cur = $sdFigures.querySelector('.fig-pt.is-current');
  if (cur) cur.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function renderMiniTimeline(film, p) {
  if (!$sdMiniTrack) return;
  $sdMiniTrack.innerHTML = '';
  const max = film.runtime || 1;
  for (const pt of film.points) {
    const x = (pt.filmTime / max) * 100;
    const dot = document.createElement('div');
    dot.className = 'pt' + (pt.id === p.id ? ' active' : '');
    dot.style.left = `${x}%`;
    dot.dataset.pid = pt.id;
    dot.title = `${pt.id.toUpperCase()} · ${pt.filmTime}' — ${pt.label || pt.id}`;
    dot.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (pt.id !== p.id) openScene(pt.id);
    });
    $sdMiniTrack.appendChild(dot);
  }
  if ($sdMiniCurrent) {
    $sdMiniCurrent.textContent = `${p.filmTime}' / ${film.runtime}'`;
  }
}

// 콜아웃에서 open-scene 이벤트 수신
window.addEventListener('open-scene', (e) => {
  const pid = e.detail?.pointId;
  if (pid) openScene(pid);
});

// ─── Sequence Modal: 시기 drill-down ───
function openSequence(periodId) {
  const film = filmsById[state.currentFilmId];
  if (!film || !periodId) return;
  const period = (film.periods || []).find(p => p.id === periodId);
  if (!period) return;
  const points = (film.points || [])
    .filter(p => p.periodId === periodId)
    .sort((a, b) => a.filmTime - b.filmTime);

  $smTitle.innerHTML = `<span>${esc(period.labelEn || period.label || 'Period')}</span> — ${esc(film.titleEn)}`;
  $smMeta.innerHTML = `
    <span>POINTS<b>${points.length}</b></span>
    <span>FILM TIME<b>${points.length ? points[0].filmTime : 0} – ${points.length ? points[points.length - 1].filmTime : 0} MIN</b></span>
    <span>STORY UNIT<b>${film.storyTime.unit.toUpperCase()}</b></span>
  `;
  $smGrid.innerHTML = points.map(pt => {
    const ev = (film.events || []).find(e => e.id === pt.eventId);
    return `
      <article class="sm-card" data-pid="${esc(pt.id)}">
        <div class="sc-head">
          <span class="sc-id">${esc(pt.id.toUpperCase())}</span>
          <span class="sc-time">${pt.filmTime}' · ${formatStoryAxis(pt.storyTime, film.storyTime.unit)}</span>
        </div>
        <h4 class="sc-label">${esc(pt.label || pt.id)}</h4>
        ${pt.description ? `<p class="sc-desc">${esc(pt.description)}</p>` : ''}
        <div class="sc-foot">
          ${ev ? `<span class="sc-tag event">▲ ${esc(ev.labelEn || ev.label)}</span>` : ''}
          <span class="sc-tag">${esc((pt.kind || 'emphasis').toUpperCase())}</span>
        </div>
      </article>
    `;
  }).join('');
  $smGrid.querySelectorAll('.sm-card').forEach(card => {
    card.addEventListener('click', () => {
      const pid = card.dataset.pid;
      closeSequence();
      openScene(pid);
    });
  });

  $sequenceModal.hidden = false;
  $sequenceModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sequence-open');
}
function closeSequence() {
  $sequenceModal.hidden = true;
  $sequenceModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sequence-open');
}
$smClose?.addEventListener('click', closeSequence);
window.addEventListener('keydown', (e) => {
  if (!$sequenceModal.hidden && e.key === 'Escape') {
    e.preventDefault();
    closeSequence();
  }
});

$sdClose?.addEventListener('click', closeScene);

// Prev / Next 점 — filmTime 순서로
function sceneNav(delta) {
  if (!sceneOpen) return;
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);
  const idx = sorted.findIndex(pt => pt.id === sceneCurrentId);
  if (idx < 0) return;
  const next = sorted[(idx + delta + sorted.length) % sorted.length];
  if (next) openScene(next.id);
}
$sdPrev?.addEventListener('click', () => sceneNav(-1));
$sdNext?.addEventListener('click', () => sceneNav(+1));

// 키보드: Scene 열렸을 때 ESC 닫기, ←→로 점 이동.
// scene-zoom이 열려있을 땐 zoom 핸들러가 우선.
document.addEventListener('keydown', (e) => {
  if (!sceneOpen) return;
  if (zoomOpen) return;
  if (e.key === 'Escape') { e.preventDefault(); closeScene(); }
  else if (e.key === 'ArrowLeft')  { e.preventDefault(); sceneNav(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); sceneNav(+1); }
});

// ─────────────────────────────────────────────────────
// FIG_04 · DEEP FRAME — scene-detail에서 한 단계 더 들어가는 평면 확대.
// scene-detail 중앙 이미지 클릭 → 풀스크린 평면 디테일.
// ─────────────────────────────────────────────────────
let zoomOpen = false;
let zoomCurrentId = null;

function openSceneZoom(pointId) {
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const p = film.points.find(pt => pt.id === pointId);
  if (!p) return;
  zoomOpen = true;
  zoomCurrentId = pointId;
  $sceneZoom.hidden = false;
  $sceneZoom.setAttribute('aria-hidden', 'false');
  document.body.classList.add('scene-zoom-open');
  renderSceneZoom(film, p);
  const hash = `#${film.id}/${p.id}/zoom`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function closeSceneZoom() {
  if (!zoomOpen) return;
  zoomOpen = false;
  zoomCurrentId = null;
  $sceneZoom.hidden = true;
  $sceneZoom.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('scene-zoom-open');
  // scene-detail 상태로 복귀
  const film = filmsById[state.currentFilmId];
  if (film && sceneOpen && sceneCurrentId) {
    history.replaceState(null, '', `#${film.id}/${sceneCurrentId}/scene`);
  }
}

function renderSceneZoom(film, p) {
  const idx = film.points.indexOf(p);
  const filmIdx = films.indexOf(film) + 1;
  const ref = `${String(filmIdx).padStart(3, '0')}.${p.id.toUpperCase()}`;
  const period = (film.periods || []).find(pp => pp.id === p.periodId);
  const event  = (film.events  || []).find(ev => ev.id === p.eventId);
  const yStr = formatStoryAxis(p.storyTime, film.storyTime.unit);

  $szRef.textContent  = ref;
  $szTitle.textContent= `${film.titleEn} — ${p.label || p.id}`;
  $szSub.textContent  = `${(film.directorEn || film.director).toUpperCase()} · ${film.year} · ${(TYPE_LABEL[film.type] || film.type || '').toUpperCase()}`;
  $szVerticalId.textContent = `${p.id.toUpperCase()} · DEEP FRAME · FIG_04`;

  if (p.image) {
    $szImageWrap.innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.label || p.id)}" />`;
  } else {
    $szImageWrap.innerHTML = `<span class="img-placeholder">SCENE IMAGE PENDING</span>`;
  }

  $szCapId.textContent = p.id.toUpperCase();
  $szCapLabel.textContent = p.label || p.id;

  $szKvRecord.innerHTML = `
    <dt>Point</dt><dd>${String(idx + 1).padStart(2, '0')} / ${film.points.length}</dd>
    <dt>Period</dt><dd>${esc(period ? (period.labelEn || period.label) : '—')}</dd>
    <dt>Event</dt><dd>${esc(event  ? (event.labelEn  || event.label)  : '—')}</dd>
    <dt>Kind</dt><dd>${(p.kind || 'emphasis').toUpperCase()}</dd>
  `;

  if (p.quote) {
    $szQuote.hidden = false;
    $szQuoteEmpty.hidden = true;
    $szQuote.textContent = `"${p.quote}"`;
  } else {
    $szQuote.hidden = true;
    $szQuoteEmpty.hidden = false;
  }
  $szDescription.textContent = p.description || '— no annotated description —';

  $szKvCoords.innerHTML = `
    <dt>Film Time</dt><dd>${p.filmTime} MIN</dd>
    <dt>Story Time</dt><dd>${yStr}</dd>
    <dt>Weight</dt><dd>${typeof p.weight === 'number' ? p.weight.toFixed(2) : (p.eventId ? '1.45' : '1.00')}</dd>
    <dt>X / Y</dt><dd>${p.filmTime}' / ${yStr}</dd>
  `;
  $szCoordReadout.textContent = `[${idx + 1}/${film.points.length}] · X ${p.filmTime} MIN · Y ${yStr}`;
}

function zoomNav(delta) {
  if (!zoomOpen) return;
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);
  const idx = sorted.findIndex(pt => pt.id === zoomCurrentId);
  if (idx < 0) return;
  const next = sorted[(idx + delta + sorted.length) % sorted.length];
  if (next) {
    // scene-detail의 현재 점도 같이 동기화 (뒤로 갔을 때 자연스럽게)
    if (sceneOpen) {
      sceneCurrentId = next.id;
      renderScene(film, next);
    }
    openSceneZoom(next.id);
  }
}

// scene-detail 중앙 이미지 클릭 → FIG_04 진입
$sdImage?.addEventListener('click', () => {
  if (sceneCurrentId) openSceneZoom(sceneCurrentId);
});

$szBack?.addEventListener('click', closeSceneZoom);
$szPrev?.addEventListener('click', () => zoomNav(-1));
$szNext?.addEventListener('click', () => zoomNav(+1));

document.addEventListener('keydown', (e) => {
  if (!zoomOpen) return;
  if (e.key === 'Escape') { e.preventDefault(); closeSceneZoom(); }
  else if (e.key === 'ArrowLeft')  { e.preventDefault(); zoomNav(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); zoomNav(+1); }
});

// 그리드 오버레이 토글
function toggleGrid() {
  const on = document.body.classList.toggle('grid-on');
  $gridBtn?.classList.toggle('active', on);
}
$gridBtn?.addEventListener('click', toggleGrid);

// 분석창에서 ←/→로 영화 넘기기 — v3 forensic에서 비활성.
// G(그리드 토글)만 유지.
document.addEventListener('keydown', (e) => {
  if (state.view !== 'diagram') return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'g' || e.key === 'G') { e.preventDefault(); toggleGrid(); }
});

// ─── Share — URL 클립보드 복사 ───
$shareBtn?.addEventListener('click', async () => {
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    showAppToast('Link copied');
  } catch {
    showAppToast(url);
  }
});

// ─── SVG / PNG 다운로드 ───
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function svgToString() {
  const node = $svg.cloneNode(true);
  // CSS 변수 inline 처리 (배경 흰색 강제 — 외부 공유용)
  node.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  node.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  // 배경 사각형 (PNG에서도 투명 X)
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  const w = node.getAttribute('viewBox')?.split(' ')[2] || $svg.clientWidth;
  const h = node.getAttribute('viewBox')?.split(' ')[3] || $svg.clientHeight;
  bg.setAttribute('x', '0'); bg.setAttribute('y', '0');
  bg.setAttribute('width', w); bg.setAttribute('height', h);
  bg.setAttribute('fill', '#ffffff');
  node.insertBefore(bg, node.firstChild);
  return new XMLSerializer().serializeToString(node);
}

$exportSvgBtn?.addEventListener('click', () => {
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const str = '<?xml version="1.0" encoding="UTF-8"?>\n' + svgToString();
  downloadBlob(new Blob([str], { type: 'image/svg+xml' }), `${film.id}.svg`);
  showAppToast('SVG downloaded');
  closeMenu();
});

$exportPngBtn?.addEventListener('click', async () => {
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const svgStr = svgToString();
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const vb = $svg.getAttribute('viewBox')?.split(' ');
  const w = vb ? Number(vb[2]) : $svg.clientWidth;
  const h = vb ? Number(vb[3]) : $svg.clientHeight;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0);
  canvas.toBlob(b => {
    downloadBlob(b, `${film.id}.png`);
    showAppToast('PNG downloaded');
    closeMenu();
  }, 'image/png');
  URL.revokeObjectURL(url);
});

// ─── Cursor 좌표 추적 ───
$svg.addEventListener('mousemove', (e) => {
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  const rect = $svg.getBoundingClientRect();
  const vb = $svg.getAttribute('viewBox')?.split(' ');
  if (!vb) return;
  const svgW = Number(vb[2]), svgH = Number(vb[3]);
  const px = (e.clientX - rect.left) / rect.width * svgW;
  const py = (e.clientY - rect.top)  / rect.height * svgH;
  // plot 영역으로 환산
  const MARGIN_LEFT = 64, MARGIN_TOP = 60, MARGIN_RIGHT = 32, MARGIN_BOTTOM = 48;
  const plotW = svgW - MARGIN_LEFT - MARGIN_RIGHT;
  const plotH = svgH - MARGIN_TOP - MARGIN_BOTTOM;
  const localX = px - MARGIN_LEFT;
  const localY = py - MARGIN_TOP;
  if (localX < 0 || localX > plotW || localY < 0 || localY > plotH) {
    $cursorReadout.textContent = 'CURSOR — IDLE';
    return;
  }
  const filmTime = (localX / plotW) * film.runtime;
  const tNorm = 1 - (localY / plotH);
  const storyTime = film.storyTime.min + tNorm * (film.storyTime.max - film.storyTime.min);
  const yStr = formatStoryAxis(storyTime, film.storyTime.unit);
  $cursorReadout.textContent = `CURSOR · X ${filmTime.toFixed(1)} MIN · Y ${yStr}`;
});
$svg.addEventListener('mouseleave', () => {
  $cursorReadout.textContent = 'CURSOR — IDLE';
});

// ─── 점 hover 툴팁 ───
$svg.addEventListener('mouseover', (e) => {
  const el = e.target.closest('[data-point-id]');
  if (!el) return;
  const id = el.getAttribute('data-point-id');
  const film = filmsById[state.currentFilmId];
  const p = film?.points.find(pt => pt.id === id);
  if (!p) return;
  $pointTooltip.hidden = false;
  $pointTooltip.textContent = p.label || p.id;
  positionTooltip(e);
  requestAnimationFrame(() => $pointTooltip.classList.add('show'));
});
$svg.addEventListener('mousemove', (e) => {
  if (!$pointTooltip.classList.contains('show')) return;
  positionTooltip(e);
});
$svg.addEventListener('mouseout', (e) => {
  if (!e.target.closest('[data-point-id]')) return;
  $pointTooltip.classList.remove('show');
  setTimeout(() => { $pointTooltip.hidden = true; }, 150);
});
function positionTooltip(e) {
  $pointTooltip.style.left = `${e.clientX}px`;
  $pointTooltip.style.top  = `${e.clientY}px`;
}

// ─── 영화 + 점 deep linking — #film-id/point-id ───
function syncFromHashDeep() {
  const raw = location.hash.replace(/^#/, '');
  const [id, pid, mode] = raw.split('/');

  // #landing → 랜딩 뷰
  if (raw === 'landing') {
    if (state.view !== 'landing') showLanding();
    return;
  }

  // hash가 유효한 영화면 → 분석으로
  if (id && filmsById[id]) {
    if ($intro && !$intro.hidden) {
      $intro.hidden = true;
      $intro.classList.remove('exiting');
    }
    if (state.currentFilmId !== id) {
      enterFilm(id);
    }
    if (pid) {
      requestAnimationFrame(() => {
        const film = filmsById[id];
        if (film?.points.find(p => p.id === pid)) {
          state.selectedPointId = pid;
          renderDiagram();
          if (mode === 'scene') {
            requestAnimationFrame(() => openScene(pid));
          } else if (mode === 'zoom') {
            requestAnimationFrame(() => {
              openScene(pid);
              requestAnimationFrame(() => openSceneZoom(pid));
            });
          }
        }
      });
    } else {
      if (zoomOpen) closeSceneZoom();
      if (sceneOpen) closeScene();
    }
    return;
  }

  // hash가 비었음 (또는 invalid).
  //   - 현재 분석/랜딩 뷰면 → showLanding (인트로 복귀 X)
  //   - 처음 진입(state.view === 'intro')이라면 intro 유지
  if (zoomOpen) closeSceneZoom();
  if (sceneOpen) closeScene();
  if (state.view === 'diagram') {
    showLanding();
  }
  // state.view === 'landing' 이면 그대로 유지 (아무 동작 X)
  // state.view === 'intro' 이면 그대로 유지 (아무 동작 X)
}
// hashchange 단일 핸들러 (syncFromHash는 위에서 등록 제거됨)
window.addEventListener('hashchange', syncFromHashDeep);

// popstate — browser 의 back/forward 처리
// stack 예: [intro, landing, diagram#filmId]
//   back from landing → intro      (popstate state={view:'intro'})
//   back from diagram → landing    (popstate state={view:'landing'} + hashchange empty)
window.addEventListener('popstate', (e) => {
  const targetView = e.state && e.state.view;
  if (targetView === 'intro' && state.view !== 'intro') {
    showIntroFromBack();
  } else if (targetView === 'landing' && state.view === 'diagram') {
    showLanding();
  }
  // diagram 진입은 syncFromHashDeep 가 hash 보고 처리
});

// 선택 시 hash 동기화
const _origSelectPoint = selectPoint;
window._selectPoint = (id) => {
  _origSelectPoint(id);
  const film = filmsById[state.currentFilmId];
  if (!film) return;
  if (state.selectedPointId) {
    history.replaceState(null, '', `#${film.id}/${state.selectedPointId}`);
  } else {
    history.replaceState(null, '', `#${film.id}`);
  }
};

// ─── 초기 ───
updateModeButtons();
// 초기 history 상태에 intro 마크 — popstate 에서 인트로 복귀 판정용
if (!history.state || !history.state.view) {
  history.replaceState({ view: 'intro' }, '', location.href);
}
// hash 라우팅:
//   - #filmId      → 분석
//   - #landing     → 랜딩 (캐러셀)
//   - 그 외 / 빈   → 인트로
(function boot() {
  const rawId = location.hash.replace(/^#/, '').split('/')[0];
  if (rawId && filmsById[rawId]) {
    state.view = 'intro';
    $intro.hidden = true;
    $landing.hidden = true;
    $diagram.hidden = true;
    syncFromHashDeep();
  } else if (rawId === 'landing') {
    // 외부 페이지에서 back → landing 복원
    state.view = 'intro';
    $intro.hidden = true;
    $landing.hidden = true;
    $diagram.hidden = true;
    showLanding();
  } else {
    if (location.hash) history.replaceState({ view: 'intro' }, '', location.pathname);
    state.view = 'intro';
    $intro.hidden = false;
    $landing.hidden = true;
    $diagram.hidden = true;
  }
})();
