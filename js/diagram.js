// 단일 영화 다이어그램 SVG 렌더러 — B&W.
//
// 호출: renderFilm(svgEl, film, viewState)
//   viewState = { scaleMode, compression }

import { makeXScale, makeYScale, xTicks, yTicks, xMinorTicks, yMinorTicks } from './scales.js?v=v5-0066';
import { shapePath } from './shapes.js?v=v5-0066';

const MARGIN = { top: 60, right: 32, bottom: 48, left: 64 };
const POINT_R = 2.6;
const DEFAULT_POINT_R = 1.4;
const SHOT_R = 0.7;
const STROKE_W = 0.55;

// ─── DIAGRAM CANVAS = LIGHT (도판만 흰색, 페이지 외곽은 블랙) ───
const INK = '#000';
const PAPER = '#fff';
const GRID = '#dcdcdc';
const GRID_MINOR = '#f3f3f3';
const AXIS_TXT = '#666';
const PERIOD_LABEL_COLOR = '#c2c2c2';      /* 점 라벨이 위에 겹쳐도 안 거슬리게 옅은 회색 */
const SHOT_COLOR = '#d8d8d8';
const LABEL_FILL = '#3a3a3a';
const LABEL_LEADER = '#888';

export function renderFilm(svgEl, film, viewState) {
  const { scaleMode, compression, shotCount, timeZoom = 1, selectedPointId, onSelectPoint } = viewState;
  const modeTag = scaleMode === 'normalize' ? 'Min~Max'
                 : compression >= 0.5        ? 'Log'
                 :                              'Linear';

  // ─── Scale 처리 ────────────────────────────────────────────
  // 바깥 viewport (wrap) 은 고정 + overflow:auto.
  // 내부 content (diagram-content) 의 width = baseW × timeZoom, height = baseH × yZoom.
  // → 실제 scroll content size 가 갱신됨 (transform: scale 가 아님).
  const content = svgEl.parentElement;                      // .diagram-content
  const wrap = content?.parentElement;                      // .diagram-wrap (viewport)
  const stage = wrap?.closest('.fr-stage');
  const controls = stage?.querySelector('.diagram-controls');

  // baseW: wrap 의 가로 (= viewport 폭)
  const baseW = wrap?.clientWidth || 900;
  // baseH: stage 높이에서 controls + border 빼서 직접 계산 (wrap.clientHeight 의 lag 우회)
  const stageH = stage?.clientHeight || 0;
  const controlsH = controls?.offsetHeight || 0;
  const computedH = Math.max(0, stageH - controlsH - 3);
  const baseH = computedH > 0
    ? computedH
    : (wrap?.clientHeight || Math.max(540, window.innerHeight - 240));

  const yZoom = 1 + Math.max(0, compression - 1) * 4;       // c=1→1, c=2→5
  // 풀스크린 모드 — 기본은 1x (전체 다 보임). 사용자가 timeZoom 슬라이더 올리면 확장 → pan 가능
  const width  = baseW * timeZoom;
  const height = baseH * yZoom;

  // content wrapper: scaled size → wrap (viewport) 의 scrollWidth/scrollHeight 갱신
  if (content) {
    content.style.width  = `${width}px`;
    content.style.height = `${height}px`;
    content.style.minHeight = '0';
    content.style.transformOrigin = 'top left';      // transform 쓸 경우 대비 (현재는 미사용)
  }
  // SVG 자체도 실제 width/height 갱신 — inline style + attribute 둘 다 (외부 CSS 차단)
  svgEl.style.width  = `${width}px`;
  svgEl.style.height = `${height}px`;
  svgEl.style.maxWidth = 'none';
  svgEl.style.maxHeight = 'none';
  svgEl.style.transformOrigin = 'top left';
  svgEl.setAttribute('width', String(width));
  svgEl.setAttribute('height', String(height));

  const plotW = width  - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top  - MARGIN.bottom;

  const xScale = makeXScale(film, plotW);
  const yScale = makeYScale(film, scaleMode, compression, plotH);

  while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
  // viewBox = element 치수와 정확히 동일 → preserveAspectRatio none 안전
  svgEl.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svgEl.setAttribute('preserveAspectRatio', 'none');

  // 배경
  const bg = svgRect(0, 0, width, height, { fill: PAPER });
  if (onSelectPoint) bg.addEventListener('click', () => onSelectPoint(null));
  svgEl.appendChild(bg);

  // 플롯 g (마진 안쪽)
  const plot = svgG({ transform: `translate(${MARGIN.left},${MARGIN.top})` });
  svgEl.appendChild(plot);

  // Period 배경 띠 — 사용자 요청으로 미표시 (drawPeriodBands 호출 제거)

  // 격자 + 축
  drawGrid(plot, film, plotW, plotH, xScale, yScale);
  drawAxes(plot, film, plotW, plotH, xScale, yScale, modeTag);

  // Y축 시기 라벨 (플롯 안 왼쪽 가장자리)
  drawPeriodLabels(plot, film, plotH, yScale);

  // 인덱스
  const pointById      = Object.fromEntries(film.points.map(p => [p.id, p]));
  const periodShapeBy  = Object.fromEntries((film.periods || []).map(p => [p.id, p.shape]));
  const eventColorBy   = Object.fromEntries((film.events  || []).map(e => [e.id, e.color]));
  // 시기별 색 (legend 와 동일 RB_COLORS 시퀀스) — periods 배열 인덱스 기준
  const RB_COLORS = ['var(--rb-1)','var(--rb-2)','var(--rb-3)','var(--rb-4)',
                     'var(--rb-5)','var(--rb-6)','var(--rb-7)','var(--rb-8)'];
  const periodColorBy = Object.fromEntries(
    (film.periods || []).map((p, i) => [p.id, RB_COLORS[i % RB_COLORS.length]])
  );

  // ─── 합성 샷 점 (Shot Density 슬라이더) ───
  // 슬라이더 값 = 표시할 총 점 수. defined 점은 항상 유지, 나머지를 합성으로 채움.
  const definedCount = film.points.length;
  const target = Math.max(definedCount, shotCount || definedCount);
  const totalShots = Math.max(definedCount, film.totalShots || definedCount);
  const extraShots = Math.max(0, target - definedCount);
  // 점 밀도 비율 (0 = 정의된 점만, 1 = totalShots개 — 점 크기/연결선 두께 보정용)
  const ratio = totalShots > definedCount
    ? (target - definedCount) / (totalShots - definedCount)
    : 0;
  if (extraShots > 0) {
    const shots = synthesizeShotDots(film, extraShots);
    for (const dot of shots) {
      plot.appendChild(svgEl_circle({
        cx: xScale(dot.filmTime),
        cy: yScale(dot.storyTime, dot.filmTime),
        r: SHOT_R,
        fill: SHOT_COLOR,
        stroke: 'none',
        'pointer-events': 'none',
      }));
    }
  }

  // 연결선
  for (const conn of film.connections || []) {
    const a = pointById[conn.from], b = pointById[conn.to];
    if (!a || !b) continue;
    plot.appendChild(connectionEl(
      xScale(a.filmTime), yScale(a.storyTime, a.filmTime),
      xScale(b.filmTime), yScale(b.storyTime, b.filmTime),
      conn.kind,
    ));
  }

  // ─── Time Zoom 메타: 연결선 사이 시간 차이(컷 정보) ───
  // 줌 1.2× 이상에서만 표시 — 줌 인할수록 사이가 벌어져 정보 들어갈 공간 생김.
  if (timeZoom >= 1.2) {
    for (const conn of film.connections || []) {
      const a = pointById[conn.from], b = pointById[conn.to];
      if (!a || !b) continue;
      plot.appendChild(connectionMetaEl(
        a, b, conn,
        xScale, yScale,
        film.storyTime.unit,
      ));
    }
  }

  // 주요 점 — 합성 점이 늘면 emphasis 점도 살짝 작아짐
  const ptScale = 1 - ratio * 0.35;  // ratio=0: 1.0, ratio=1: 0.65
  const ptR = POINT_R * ptScale;
  const defR = DEFAULT_POINT_R * ptScale;

  // 라벨 표시 대상: weight ≥ 1.45 (event 가진 emphasis 점)
  const featured = film.points.filter(p => pointWeight(p) >= 1.45);
  const featuredOrder = new Map(featured.map((p, i) => [p.id, i]));

  for (const p of film.points) {
    const cx = xScale(p.filmTime);
    const cy = yScale(p.storyTime, p.filmTime);
    const isSelected = p.id === selectedPointId;
    const w = pointWeight(p);
    const node = pointEl(p, cx, cy, periodShapeBy, eventColorBy, isSelected, ptR, defR, w, periodColorBy);
    if (onSelectPoint) {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectPoint(p.id);
      });
    }
    plot.appendChild(node);
  }

  // 라벨은 점 위에 별도 레이어로 그림.
  // 충돌 회피: 이전에 그린 점 라벨 박스(rect)와 겹치면 위/아래를 flip, 그래도 겹치면 생략.
  // (시기 라벨은 일부러 회피 대상에서 제외 — 점 라벨이 우선)
  if (ratio < 0.5) {
    const placed = [];  // {x1,y1,x2,y2}
    const sorted = [...featured].sort((a, b) => a.filmTime - b.filmTime);
    sorted.forEach((p, i) => {
      const cx = xScale(p.filmTime);
      const cy = yScale(p.storyTime, p.filmTime);
      const w = pointWeight(p);
      const labelText = ((p.labelEn || p.label || '') + ` [${String(Math.round(p.filmTime)).padStart(3, '0')}]`).toUpperCase();
      // 글자 폭 추정: 9px * 글자 수 * 0.55 + 약간의 패딩
      const estW = labelText.length * 5.3 + 8;
      const estH = 14;
      const r = ptR * w;

      // 위/아래 후보 박스 계산
      const above = {
        x1: cx - 2, y1: cy - r - 26,
        x2: cx - 2 + estW, y2: cy - r - 12,
      };
      const below = {
        x1: cx - 2, y1: cy + r + 12,
        x2: cx - 2 + estW, y2: cy + r + 26,
      };

      const firstChoice = (i % 2 === 0) ? above : below;
      const second = firstChoice === above ? below : above;
      const chosen = !overlapsAny(firstChoice, placed) ? firstChoice
                   : !overlapsAny(second, placed)      ? second
                   : null;

      if (!chosen) return;     // 두 후보 모두 겹치면 생략
      placed.push(chosen);
      const isAbove = chosen === above;
      plot.appendChild(pointLabelEl(p, cx, cy, r, isAbove));
    });
  }

  // 콜아웃
  if (selectedPointId) {
    const sp = pointById[selectedPointId];
    if (sp) {
      plot.appendChild(calloutGroup(
        sp, xScale(sp.filmTime), yScale(sp.storyTime, sp.filmTime),
        plotW, plotH, film, onSelectPoint,
      ));
    }
  }
}

// 두 박스 충돌 체크
function rectsOverlap(a, b) {
  return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
}
function overlapsAny(rect, list) {
  return list.some(r => rectsOverlap(rect, r));
}

// 합성 샷 점 — 정의된 점들 사이에 보간해 깔아줌
function synthesizeShotDots(film, count) {
  if (count <= 0 || !film.points || film.points.length < 2) return [];
  const sorted = [...film.points].sort((a, b) => a.filmTime - b.filmTime);
  const minT = sorted[0].filmTime;
  const maxT = sorted[sorted.length - 1].filmTime;
  const result = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const filmTime = minT + t * (maxT - minT);
    const storyTime = interpStoryTime(filmTime, sorted);
    result.push({ filmTime, storyTime });
  }
  return result;
}

function interpStoryTime(filmTime, sorted) {
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i], b = sorted[i + 1];
    if (filmTime >= a.filmTime && filmTime <= b.filmTime) {
      if (b.filmTime === a.filmTime) return a.storyTime;
      const t = (filmTime - a.filmTime) / (b.filmTime - a.filmTime);
      return a.storyTime + t * (b.storyTime - a.storyTime);
    }
  }
  return sorted[sorted.length - 1].storyTime;
}

// 합성 샷 점용 작은 헬퍼 — 이름 충돌 피하려고 별도
function svgEl_circle(attrs) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = document.createElementNS(NS, 'circle');
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    el.setAttribute(k, String(v));
  }
  return el;
}

// ───── 격자 (2단: 미세 + 주요) ─────
function drawGrid(g, film, w, h, xs, ys) {
  // Minor — 매우 얇은 보조 격자
  for (const t of xMinorTicks(film.runtime)) {
    const x = xs(t);
    g.appendChild(svgLine(x, 0, x, h, { stroke: GRID_MINOR, 'stroke-width': 0.25 }));
  }
  for (const v of yMinorTicks(film)) {
    const y = ys(v);
    if (y < 0 || y > h) continue;
    g.appendChild(svgLine(0, y, w, y, { stroke: GRID_MINOR, 'stroke-width': 0.25 }));
  }
  // Major — 라벨 붙는 눈금 위치
  for (const t of xTicks(film.runtime)) {
    const x = xs(t);
    g.appendChild(svgLine(x, 0, x, h, { stroke: GRID, 'stroke-width': 0.45 }));
  }
  for (const v of yTicks(film)) {
    const y = ys(v);
    if (y < 0 || y > h) continue;
    g.appendChild(svgLine(0, y, w, y, { stroke: GRID, 'stroke-width': 0.45 }));
  }
}

// ───── 축 ─────
function drawAxes(g, film, w, h, xs, ys, modeTag) {
  // 축 선
  g.appendChild(svgLine(0, h, w, h, { stroke: INK, 'stroke-width': 1 }));
  g.appendChild(svgLine(0, 0, 0, h, { stroke: INK, 'stroke-width': 1 }));

  // X 눈금 + 라벨
  for (const t of xTicks(film.runtime)) {
    const x = xs(t);
    g.appendChild(svgLine(x, h, x, h + 4, { stroke: INK }));
    g.appendChild(svgText(x, h + 16, `${t}'`, {
      'text-anchor': 'middle', 'font-size': 10, fill: AXIS_TXT,
      'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif",
    }));
  }

  // Y 눈금 + 라벨
  for (const v of yTicks(film)) {
    const y = ys(v);
    if (y < 0 || y > h) continue;
    g.appendChild(svgLine(-4, y, 0, y, { stroke: INK }));
    g.appendChild(svgText(-8, y + 3, formatStoryValue(v, film.storyTime.unit), {
      'text-anchor': 'end', 'font-size': 10, fill: AXIS_TXT,
      'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif",
    }));
  }

  // 축 제목
  g.appendChild(svgText(w / 2, h + 36, 'Running Time (min)', {
    'text-anchor': 'middle', 'font-size': 11, fill: INK,
    'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif", 'font-weight': 500,
  }));

}

// ───── 시기 배경 띠 ─────
// 같은 periodId를 가진 점들의 storyTime min~max 범위에 옅은 가로 띠를 깔아준다.
// 같은 시기 점들이 시각적으로 묶여 보이도록.
function drawPeriodBands(g, film, w, ys) {
  if (!film.periods || !film.points) return;
  for (const period of film.periods) {
    const pts = film.points.filter(p => p.periodId === period.id);
    if (pts.length === 0) continue;
    const sts = pts.map(p => p.storyTime);
    const sMin = Math.min(...sts);
    const sMax = Math.max(...sts);
    const y1 = ys(sMax);  // 위쪽(스토리 큰 쪽이 위)
    const y2 = ys(sMin);
    const yTop = Math.min(y1, y2);
    const yBot = Math.max(y1, y2);
    const height = Math.max(yBot - yTop, 4);
    g.appendChild(svgRect(0, yTop - 2, w, height + 4, {
      fill: '#f6f6f6',
      'pointer-events': 'none',
    }));
  }
}

// ───── Y축 시기 라벨 ─────
// 각 period에 속한 점들의 median storyTime에 라벨을 배치.
function drawPeriodLabels(g, film, h, ys) {
  if (!film.periods) return;
  for (const period of film.periods) {
    const pts = (film.points || []).filter(p => p.periodId === period.id);
    if (pts.length === 0) continue;
    const times = pts.map(p => p.storyTime).sort((a, b) => a - b);
    const median = times[Math.floor(times.length / 2)];
    const y = ys(median);
    if (y < 6 || y > h - 6) continue;

    const text = (period.labelEn || period.label || '').toUpperCase();
    // 가는 가로 막대 (브래킷 느낌)
    g.appendChild(svgLine(6, y, 18, y, {
      stroke: PERIOD_LABEL_COLOR, 'stroke-width': 0.8,
    }));
    g.appendChild(svgText(22, y + 3.5, text, {
      'font-size': 9,
      'font-weight': 600,
      'letter-spacing': '0.1em',
      fill: PERIOD_LABEL_COLOR,
      'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif",
      'pointer-events': 'none',
    }));
  }
}

function formatStoryValue(v, unit) {
  if (unit === 'year') return String(Math.round(v));
  if (unit === 'hour') return `${v}h`;
  if (unit === 'day')  return `D${v}`;
  return String(v);
}

// ───── 연결선 메타 ─────
// 인접 두 점 사이의 시간 차이(컷 길이)를 작은 모노스페이스 텍스트로 표시.
// 줌 인 시 점 사이가 벌어진 그 공간에 자연스럽게 들어가는 sub-info.
function connectionMetaEl(a, b, conn, xs, ys, storyUnit) {
  const dt = Math.abs(b.filmTime - a.filmTime);
  const dtTxt = dt < 1 ? `${(dt * 60).toFixed(0)}s` : `${dt.toFixed(0)}'`;
  const dsRaw = Math.abs(b.storyTime - a.storyTime);
  let dsTxt = '';
  if (dsRaw > 0.001) {
    if (storyUnit === 'year')   dsTxt = ` · ${dsRaw < 1 ? (dsRaw * 12).toFixed(0) + 'M' : dsRaw.toFixed(1) + 'Y'}`;
    else if (storyUnit === 'hour') dsTxt = ` · ${dsRaw.toFixed(1)}H`;
    else if (storyUnit === 'day')  dsTxt = ` · ${dsRaw.toFixed(1)}D`;
    else if (storyUnit === 'minute') dsTxt = ` · ${dsRaw.toFixed(0)}m`;
    else if (storyUnit === 'episode') dsTxt = ` · E${dsRaw.toFixed(0)}`;
    else if (storyUnit === 'week') dsTxt = ` · ${dsRaw.toFixed(1)}W`;
    else if (storyUnit === 'month') dsTxt = ` · ${dsRaw.toFixed(0)}m`;
  }
  const sym = conn.kind === 'progress' ? '→' : conn.kind === 'jump' ? '↗' : '↶';
  const text = `${sym} ${dtTxt}${dsTxt}`;
  const x = (xs(a.filmTime) + xs(b.filmTime)) / 2;
  const y = (ys(a.storyTime, a.filmTime) + ys(b.storyTime, b.filmTime)) / 2;
  // jump 는 호 위 → 텍스트도 위. flashback 은 호 아래 → 텍스트도 아래.
  const yOff = conn.kind === 'progress' ? -8
             : conn.kind === 'jump'     ? -28
             : 34;   // flashback — 양수 (아래)
  return svgText(x, y + yOff, text, {
    'font-size': 8.5,
    'font-weight': 500,
    fill: PERIOD_LABEL_COLOR,
    'text-anchor': 'middle',
    'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif",
    'letter-spacing': '0.04em',
    'pointer-events': 'none',
  });
}

// ───── 연결선 ─────
// 곡선이 더 dramatic하게: progress는 미세 호, jump는 위로 큰 호,
// flashback은 cubic Bezier로 양쪽 control이 위로 떠올라 크게 솟은 dashed 호.
function connectionEl(x1, y1, x2, y2, kind) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const absDx = Math.abs(dx);

  if (kind === 'progress') {
    // Progression — 순수 직선
    return svgLine(x1, y1, x2, y2, {
      stroke: INK, 'stroke-width': STROKE_W, fill: 'none',
    });
  }
  if (kind === 'jump') {
    // 위로 큰 sweep — 위쪽 여유 공간 안에서 cap
    const maxLift = Math.min(y1, y2) - 6;
    const arc = Math.min(absDx * 0.42 + 46, Math.max(20, maxLift));
    const ctrlY = my - arc;
    return svgPath(`M${x1},${y1} Q${mx},${ctrlY} ${x2},${y2}`, {
      stroke: INK, 'stroke-width': STROKE_W, fill: 'none',
    });
  }
  if (kind === 'flashback') {
    // Cubic Bezier — 두 control이 아래로 큰 진폭. 시간 거스르는 느낌 강조 (점프와 시각 분리).
    const lift = absDx * 0.5 + 60;
    const cx1 = x1 + dx * 0.25;
    const cy1 = y1 + lift;
    const cx2 = x2 - dx * 0.25;
    const cy2 = y2 + lift;
    return svgPath(`M${x1},${y1} C${cx1},${cy1} ${cx2},${cy2} ${x2},${y2}`, {
      stroke: INK, 'stroke-width': STROKE_W, fill: 'none',
      'stroke-dasharray': '5 6',
    });
  }
  return svgLine(x1, y1, x2, y2, { stroke: INK, 'stroke-width': STROKE_W, fill: 'none' });
}

// ───── 점 ─────
// 점 비중: emphasis + event(절정/만남/회상) = 1.45,  emphasis 일반 = 1.0,
// default / omitted = 1.0.  데이터에 p.weight 명시되면 그것 우선.
function pointWeight(p) {
  if (typeof p.weight === 'number') return p.weight;
  if (p.kind !== 'emphasis') return 1.0;
  if (p.eventId) return 1.45;
  return 1.0;
}

function pointEl(p, cx, cy, periodShapeBy, eventColorBy, isSelected, ptR = POINT_R, defR = DEFAULT_POINT_R, weight = 1, periodColorBy = {}) {
  const isEmphasis = p.kind === 'emphasis';
  const isOmitted  = p.kind === 'omitted';
  // 점의 fill 색 = 소속 period 의 RB 색 (legend swatch 와 동일)
  const periodColor = (p.periodId && periodColorBy[p.periodId]) || INK;

  let node;
  if (!isEmphasis && !isOmitted) {
    // 기본점: 시기 색의 작은 원
    node = svgEl('circle', { cx, cy, r: defR, fill: periodColor, stroke: 'none' });
  } else {
    const shapeR = ptR * weight;
    const shapeName = (p.periodId && periodShapeBy[p.periodId]) || 'circle';
    const spec = shapePath(shapeName, cx, cy, shapeR);
    // omitted: 흰 채움 + 시기 색 가는 테두리. 일반 emphasis: 시기 색 채움.
    if (isOmitted) {
      node = svgEl(spec.tag, {
        ...spec.attrs,
        fill: PAPER, stroke: periodColor, 'stroke-width': 1.2,
      });
    } else {
      node = svgEl(spec.tag, {
        ...spec.attrs,
        fill: periodColor,
        stroke: 'none',
      });
    }
  }
  attachMeta(node, p);

  if (isSelected) {
    // 선택 = 노란 액센트 두 겹 ring (boarding-pass 강조 톤)
    const baseR = (isEmphasis || isOmitted) ? ptR * weight : defR;
    const g = svgG();
    g.appendChild(svgEl('circle', {
      cx, cy, r: baseR * 2.8 + 6, fill: 'none', stroke: '#F4D300',
      'stroke-width': 0.6, opacity: 0.55,
    }));
    g.appendChild(svgEl('circle', {
      cx, cy, r: baseR * 2 + 3, fill: 'none', stroke: '#F4D300',
      'stroke-width': 1.2,
    }));
    g.appendChild(node);
    return g;
  }
  return node;
}

// 큰 점 위/아래에 인라인 라벨 + [filmTime] ID
function pointLabelEl(p, cx, cy, r, above = true) {
  const g = svgG({ 'pointer-events': 'none' });
  const label = (p.labelEn || p.label || '').toString();
  if (!label) return g;
  const idNum = `[${String(Math.round(p.filmTime)).padStart(3, '0')}]`;
  const text = `${label.toUpperCase()}  ${idNum}`;
  // 점 위 또는 아래에 짧은 leader + 라벨
  const leaderLen = 10;
  const ty = above ? cy - r - leaderLen - 4 : cy + r + leaderLen + 10;
  g.appendChild(svgLine(
    cx, above ? cy - r - 2 : cy + r + 2,
    cx, above ? cy - r - leaderLen : cy + r + leaderLen,
    { stroke: LABEL_LEADER, 'stroke-width': 0.7 },
  ));
  g.appendChild(svgText(cx + 4, ty, text, {
    'font-size': 9,
    'font-weight': 600,
    'letter-spacing': '0.14em',
    fill: LABEL_FILL,
    'font-family': "'Helvetica Neue', Helvetica, Arial, 'Gothic A1', sans-serif",
  }));
  return g;
}

// 색상을 어둡게 (테두리용)
function darken(hex, amount = 0.2) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return hex;
  const r = Math.max(0, Math.round(parseInt(m[1], 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(m[2], 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(m[3], 16) * (1 - amount)));
  return `rgb(${r},${g},${b})`;
}

// ───── 콜아웃 (꺾은 선 + 디테일 박스) ─────
function calloutGroup(p, cx, cy, plotW, plotH, film, onSelectPoint) {
  // 사진 영역(상단) 항상 표시 — 이미지 없으면 placeholder
  // 글자 잘림 방지: description 길이에 따라 H 가변
  const W = 320;
  const descLen = (p.description || '').length;
  let H;
  if (!p.description && !p.quote) H = 360;
  else if (descLen <= 80) H = 410;
  else if (descLen <= 160) H = 460;
  else H = 520;
  const GAP = 24;     // 점에서 박스까지 가로 거리
  const PAD = 8;      // 플롯 가장자리 여백

  // 박스 위치 후보 — 우상, 우하, 좌상, 좌하 순으로 시도
  const candidates = [
    { dx:  GAP,         dy: -H - GAP / 2, side: 'right' }, // 우상
    { dx:  GAP,         dy:  GAP / 2,     side: 'right' }, // 우하
    { dx: -W - GAP,     dy: -H - GAP / 2, side: 'left'  }, // 좌상
    { dx: -W - GAP,     dy:  GAP / 2,     side: 'left'  }, // 좌하
  ];
  let place = candidates[0];
  for (const c of candidates) {
    const bx = cx + c.dx, by = cy + c.dy;
    if (bx >= PAD && bx + W <= plotW - PAD && by >= PAD && by + H <= plotH - PAD) {
      place = c; break;
    }
  }
  // 마지막 안전장치: 화면 안으로 clamp
  let boxX = cx + place.dx;
  let boxY = cy + place.dy;
  boxX = Math.max(PAD, Math.min(plotW - W - PAD, boxX));
  boxY = Math.max(PAD, Math.min(plotH - H - PAD, boxY));

  const g = svgG({ class: 'callout' });

  // 꺾은 선: 점 → 가로 일부 → 세로 → 박스 모서리
  const anchorX = (place.side === 'right') ? boxX : boxX + W;
  const anchorY = boxY + H / 2;
  // 점에서 박스 방향으로 약간 가로 이동 후, 세로로 박스 중간 높이까지
  const midX = anchorX;
  const path = `M${cx},${cy} L${midX},${cy} L${midX},${anchorY}`;
  g.appendChild(svgPath(path, {
    stroke: INK, 'stroke-width': 0.9, fill: 'none',
  }));
  // 꺾이는 지점에 작은 점 (도식 느낌)
  g.appendChild(svgEl('circle', {
    cx: midX, cy, r: 1.6, fill: INK,
  }));

  // 박스 배경
  const boxRect = svgRect(boxX, boxY, W, H, {
    fill: PAPER, stroke: INK, 'stroke-width': 1,
  });
  boxRect.addEventListener('click', (e) => e.stopPropagation());
  g.appendChild(boxRect);

  // 내용 (foreignObject + HTML)
  const period = (film.periods || []).find(pp => pp.id === p.periodId);
  const event  = (film.events  || []).find(e  => e.id === p.eventId);
  const pointIndex = Math.max(0, film.points.findIndex(pt => pt.id === p.id));

  const fo = svgEl('foreignObject', {
    x: boxX, y: boxY, width: W, height: H,
  });
  const div = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
  div.setAttribute('class', 'callout-content');
  div.addEventListener('click', (e) => e.stopPropagation());

  div.innerHTML = `
    <button class="callout-close" type="button" aria-label="닫기">×</button>
    <div class="callout-image">
      ${p.image
        ? `<img src="${esc(p.image)}" alt="" loading="lazy" />`
        : '<span class="img-placeholder">IMAGE PENDING</span>'}
    </div>
    <div class="callout-title">${String(pointIndex + 1).padStart(2, '0')} · ${esc(p.label || p.id)}</div>
    <div class="callout-meta">${p.filmTime} min · ${film.storyTime.unit} ${formatStoryValue(p.storyTime, film.storyTime.unit)}</div>
    ${period ? `<div class="callout-tag"><span>시기</span> ${esc(period.label)}</div>` : ''}
    ${event  ? `<div class="callout-tag"><span>사건</span> ${esc(event.label)}</div>`  : ''}
    ${p.quote ? `<div class="callout-quote">"${esc(p.quote)}"</div>` : ''}
    ${p.description ? `<div class="callout-description">${esc(p.description)}</div>` : ''}
    <div class="callout-actions">
      <button class="callout-expand" type="button" data-point-id="${esc(p.id)}">
        Open Scene Analysis →
      </button>
    </div>
  `;
  const closeBtn = div.querySelector('.callout-close');
  if (closeBtn && onSelectPoint) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onSelectPoint(null);
    });
  }
  const expandBtn = div.querySelector('.callout-expand');
  if (expandBtn) {
    expandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // 글로벌 핸들러로 위임
      window.dispatchEvent(new CustomEvent('open-scene', { detail: { pointId: p.id } }));
    });
  }
  fo.appendChild(div);
  g.appendChild(fo);

  return g;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
  ));
}

function attachMeta(node, p) {
  node.setAttribute('data-point-id', p.id);
  node.setAttribute('tabindex', '0');
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  const parts = [`${p.filmTime}' · ${p.label || p.id}`];
  if (p.quote) parts.push(`"${p.quote}"`);
  title.textContent = parts.join('\n');
  node.appendChild(title);
  node.style.cursor = 'pointer';
}

// ───── SVG 유틸 ─────
const NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    el.setAttribute(k, String(v));
  }
  return el;
}
function svgG(attrs) { return svgEl('g', attrs); }
function svgLine(x1, y1, x2, y2, attrs = {}) { return svgEl('line', { x1, y1, x2, y2, ...attrs }); }
function svgRect(x, y, w, h, attrs = {})     { return svgEl('rect', { x, y, width: w, height: h, ...attrs }); }
function svgPath(d, attrs = {})              { return svgEl('path', { d, ...attrs }); }
function svgText(x, y, text, attrs = {}) {
  const t = svgEl('text', { x, y, ...attrs });
  t.textContent = text;
  return t;
}
