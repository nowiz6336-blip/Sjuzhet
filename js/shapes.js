// 강조점 도형. 같은 시기(periodId)에 돌아오면 같은 도형으로.

const SQRT3_2 = Math.sqrt(3) / 2;

export function shapePath(shape, cx, cy, r) {
  switch (shape) {
    case 'circle':
      return { tag: 'circle', attrs: { cx, cy, r } };

    case 'square':
      return {
        tag: 'rect',
        attrs: { x: cx - r, y: cy - r, width: r * 2, height: r * 2 },
      };

    case 'diamond':
      return {
        tag: 'polygon',
        attrs: { points: `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}` },
      };

    case 'triangle':
      return {
        tag: 'polygon',
        attrs: {
          points: `${cx},${cy - r} ${cx + r * SQRT3_2},${cy + r * 0.5} ${cx - r * SQRT3_2},${cy + r * 0.5}`,
        },
      };

    case 'pentagon':
      return { tag: 'polygon', attrs: { points: ngonPoints(cx, cy, r, 5, -Math.PI / 2) } };

    case 'hexagon':
      return { tag: 'polygon', attrs: { points: ngonPoints(cx, cy, r, 6, -Math.PI / 2) } };

    case 'star':
      return { tag: 'polygon', attrs: { points: starPoints(cx, cy, r, 5) } };

    default:
      return { tag: 'circle', attrs: { cx, cy, r } };
  }
}

function ngonPoints(cx, cy, r, n, startAngle = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = startAngle + (2 * Math.PI * i) / n;
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return pts.join(' ');
}

function starPoints(cx, cy, r, n) {
  const pts = [];
  const inner = r * 0.4;
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / n;
    const rad = i % 2 === 0 ? r : inner;
    pts.push(`${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`);
  }
  return pts.join(' ');
}
