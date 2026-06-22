// 버닝 — Ambiguous (해미 실종, 벤의 정체 / 결말 양가성)
// TODO: filmTime 정밀 측정 필요.

export const burning = {
  id: 'burning',
  title: '버닝',
  titleEn: 'Burning',
  director: '이창동',
  directorEn: 'Lee Chang-dong',
  year: 2018,
  runtime: 148,
  type: 'unreliable-narrator',
  totalShots: 1100,
  poster: './images/87_burning/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 6,
    note: '6개월 선형. 실재 vs 환각 모호.',
  },

  events: [
    { id: 'meet',  label: '해미와 재회',     color: '#1E88E5' },
    { id: 'burn',  label: '비닐하우스 태움 고백', color: '#F9A825' },
    { id: 'dis',   label: '해미 실종',       color: '#E53935' },
  ],

  periods: [
    { id: 'meet',  label: '재회 — 파주',     labelEn: 'MEET',    shape: 'circle'   },
    { id: 'tri',   label: 'Ben 등장',        labelEn: 'BEN',     shape: 'square'   },
    { id: 'dis',   label: '실종',           labelEn: 'MISSING', shape: 'triangle' },
    { id: 'inv',   label: '미행 수사',       labelEn: 'INVEST',  shape: 'diamond'  },
    { id: 'end',   label: '엔딩 — 살인 환상', labelEn: 'END',     shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'meet', eventId: 'meet',  label: '해미와의 재회' , image: './images/87_burning/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15, storyTime: 0.5,kind: 'emphasis', periodId: 'meet',                     label: '고양이와 아프리카' , image: './images/87_burning/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28, storyTime: 1.5,kind: 'emphasis', periodId: 'tri',                      label: '공항, Ben의 등장' , image: './images/87_burning/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 42, storyTime: 2,  kind: 'emphasis', periodId: 'tri',                      label: 'Great Hunger 춤' , image: './images/87_burning/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 58, storyTime: 2,  kind: 'emphasis', periodId: 'tri',  eventId: 'burn', label: 'Ben의 비닐하우스 고백' , image: './images/87_burning/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 75, storyTime: 2.1,kind: 'emphasis', periodId: 'dis',  eventId: 'dis',  label: '해미의 실종' , image: './images/87_burning/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 88, storyTime: 3,  kind: 'emphasis', periodId: 'inv',                      label: '비닐하우스 점검' , image: './images/87_burning/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 4, kind: 'emphasis', periodId: 'inv',                      label: 'Ben의 새 여자, 해미 시계' , image: './images/87_burning/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 5, kind: 'emphasis', periodId: 'inv',                      label: '거울 앞 글쓰기' , image: './images/87_burning/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 130, storyTime: 5.5,kind: 'emphasis', periodId: 'end', eventId: 'dis',  label: 'Ben 살해, 옷 태움' , image: './images/87_burning/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 145, storyTime: 6, kind: 'emphasis', periodId: 'end',                       label: '알몸으로 떠남' , image: './images/87_burning/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
