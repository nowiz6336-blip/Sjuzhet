// 세로축 스케일.
//
// 모드:
//   'log'        (기본) 영화별 데이터 분포에 맞춰 "최근 구간을 펼쳐주는" 로그.
//                작은 epsilon으로 log1p(d/eps)/log1p(range/eps)를 써서
//                max 근처 데이터가 시각적으로 잘 분리되도록 함.
//   'linear'     실제 비율 그대로.
//   'normalize'  영화 (min..max)를 0..1로 — 단일 영화에선 linear와 동일하게 보이지만,
//                나중에 cross-film 비교 뷰에 필요.
//
// slider (compression 0..1): linear ↔ log 사이 연속 블렌딩.
//   0 = 순수 linear, 1 = 순수 log.
//
// 좌표 방향: storyTime 큼 → 위쪽 (현재 위, 과거 아래).

const LOG_EPS_RATIO = 1e-5;  // eps = range * 1e-5 → 매우 공격적 압축

// 슬라이더 c (0..2) — 세 단계 블렌딩:
//   c=0   순수 linear (실제 비율)
//   c=1   log + focus viewport zoom (가까운 시간대 spread)
//   c=2   rank-based — 모든 인접 점이 동일 세로 간격 (한 씬 안의 가까운 점도 분리됨)
export function makeYScale(film, mode, compression, plotHeight) {
  const { min, max } = film.storyTime;
  const fullRange = max - min;

  if (fullRange === 0) {
    return () => plotHeight / 2;
  }

  const c = Math.max(0, Math.min(2, compression));
  const cBlend = Math.min(1, c);        // 0..1: linear ↔ log 블렌드
  const cBoost = Math.max(0, c - 1);    // 0..1: log ↔ rank 블렌드

  // 점 분포 기반 focus range
  const storyVals = (film.points || []).map(p => p.storyTime);
  let focusMin = min, focusMax = max;
  let lo = min, hi = max;
  if (storyVals.length > 0) {
    lo = Math.min(...storyVals);
    hi = Math.max(...storyVals);
    const span = hi - lo || fullRange;
    const PAD = 0.06 * (1 - cBoost * 0.9);    // boost=1 → PAD 0.006
    focusMin = Math.max(min, lo - span * PAD);
    focusMax = Math.min(max, hi + span * PAD);
  }

  const zoom = c <= 0.5 ? 0 : Math.min(1, (c - 0.5) * 2);
  const vMin = min + (focusMin - min) * zoom;
  const vMax = max - (max - focusMax) * zoom;
  const vRange = (vMax - vMin) || fullRange;

  const epsRatio = LOG_EPS_RATIO * Math.pow(0.01, cBoost);   // boost=1 → 1e-7
  const eps = vRange * epsRatio;
  const logDenom = Math.log1p(vRange / eps);

  // ─── rank 매핑 준비 ───────────────────────────────────
  // 점 별로 고유 rank 부여 (storyTime 동일해도 filmTime 으로 tiebreak).
  // 즉 한 씬 안에서 같은 시각에 일어나는 여러 점도 세로로 분리됨.
  const sortedPoints = [...(film.points || [])].sort(
    (a, b) => (a.storyTime - b.storyTime) || (a.filmTime - b.filmTime)
  );
  const N = sortedPoints.length;
  const rankByKey = new Map();
  sortedPoints.forEach((pt, i) => {
    const key = `${pt.storyTime}|${pt.filmTime}`;
    rankByKey.set(key, N > 1 ? i / (N - 1) : 0.5);
  });
  function rankT(storyTime, filmTime) {
    if (N === 0) return 0;
    if (filmTime !== undefined) {
      const key = `${storyTime}|${filmTime}`;
      if (rankByKey.has(key)) return rankByKey.get(key);
    }
    // 합성 점(shot density 로 보간된 점) — 인접 정의 점 사이로 보간
    if (N === 1) return 0.5;
    if (storyTime <= sortedPoints[0].storyTime) return 0;
    if (storyTime >= sortedPoints[N - 1].storyTime) return 1;
    let i = 0;
    while (i < N - 1 && sortedPoints[i + 1].storyTime < storyTime) i++;
    const a = sortedPoints[i], b = sortedPoints[i + 1];
    const f = (storyTime - a.storyTime) / (b.storyTime - a.storyTime || 1);
    return ((i + f) / (N - 1));
  }

  return function yScale(storyTime, filmTime) {
    const t = (storyTime - vMin) / vRange;

    if (mode === 'normalize') {
      return plotHeight - t * plotHeight;
    }

    const linear = t;
    let log;
    if (logDenom === 0) {
      log = t;
    } else {
      const d = vMax - storyTime;
      log = 1 - Math.log1p(d / eps) / logDenom;
    }

    // 1단계: linear ↔ log
    const linLog = (1 - cBlend) * linear + cBlend * log;

    // 2단계: log ↔ rank (c > 1 에서만 효과)
    let mapped = linLog;
    if (cBoost > 0) {
      const rank = rankT(storyTime, filmTime);
      mapped = (1 - cBoost) * linLog + cBoost * rank;
    }

    return plotHeight - mapped * plotHeight;
  };
}

// 가로축은 단순 선형: filmTime 0..runtime → 0..plotWidth
export function makeXScale(film, plotWidth) {
  const r = film.runtime || 1;
  return function xScale(filmTime) {
    return (filmTime / r) * plotWidth;
  };
}

// 가로축 눈금 (10분 단위)
export function xTicks(runtime) {
  const ticks = [];
  const step = runtime <= 60 ? 5 : runtime <= 150 ? 10 : 20;
  for (let t = 0; t <= runtime; t += step) ticks.push(t);
  return ticks;
}

// 세로축 눈금: 영화 단위에 따라 적당히
export function yTicks(film) {
  const { min, max, unit } = film.storyTime;
  const range = max - min;
  let step;
  if (unit === 'year') {
    step = range > 30 ? 5 : range > 10 ? 5 : 1;
  } else if (unit === 'hour') {
    step = range > 48 ? 12 : range > 12 ? 6 : 1;
  } else if (unit === 'day') {
    step = 1;
  } else {
    step = Math.max(1, Math.round(range / 8));
  }
  const ticks = [];
  const start = Math.ceil(min / step) * step;
  for (let v = start; v <= max; v += step) ticks.push(v);
  return ticks;
}

// ─── 미세 격자 (minor ticks) ─────────────────────────
// 메이저 step을 5분할 → 더 촘촘한 배경 격자

export function xMinorTicks(runtime) {
  const major = xTicks(runtime);
  const majorStep = major.length >= 2 ? major[1] - major[0] : 10;
  const minorStep = majorStep / 10;        // 10분할
  const ticks = [];
  let t = 0;
  let guard = 0;
  while (t <= runtime && guard++ < 2000) {
    ticks.push(t);
    t += minorStep;
  }
  return ticks;
}

export function yMinorTicks(film) {
  const major = yTicks(film);
  if (major.length < 2) return [];
  const majorStep = major[1] - major[0];
  const minorStep = majorStep / 10;
  if (minorStep <= 0) return [];
  const { min, max } = film.storyTime;
  const ticks = [];
  let v = Math.ceil(min / minorStep) * minorStep;
  let guard = 0;
  while (v <= max && guard++ < 2000) {
    ticks.push(v);
    v += minorStep;
  }
  return ticks;
}
