// 트라이앵글 — 시간루프 (요트 → 폐선 무한 반복)
// TODO: filmTime 정밀 측정 필요.

export const triangle = {
  id: 'triangle',
  title: '트라이앵글',
  titleEn: 'Triangle',
  director: '크리스토퍼 스미스',
  directorEn: 'Christopher Smith',
  year: 2009,
  runtime: 99,
  type: 'time-loop',
  totalShots: 1000,
  poster: './images/61_triangle/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 12,
    note: '하루 루프 + 다중 자기 겹침.',
  },

  events: [
    { id: 'storm', label: '폭풍 (루프 시작)', color: '#1E88E5' },
    { id: 'kill',  label: '살해/리셋',       color: '#E53935' },
    { id: 'crash', label: '교통사고',        color: '#F9A825' },
  ],

  periods: [
    { id: 'pre',   label: '항해 전',           labelEn: 'BEFORE',  shape: 'circle'   },
    { id: 'ship', label: '폐선 위',            labelEn: 'SHIP',    shape: 'square'   },
    { id: 'loop',  label: '루프 자각',         labelEn: 'LOOP',    shape: 'triangle' },
    { id: 'home',  label: '집 — 사고 시점',    labelEn: 'HOME',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'home',                       label: '집, 아들과 통화' , image: './images/61_triangle/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 1,   kind: 'emphasis', periodId: 'pre',  eventId: 'storm',    label: '출항과 폭풍' , image: './images/61_triangle/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 2,   kind: 'emphasis', periodId: 'ship',                       label: '폐선 탑승' , image: './images/61_triangle/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 3,   kind: 'emphasis', periodId: 'ship',                       label: '자신의 이름' , image: './images/61_triangle/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 38, storyTime: 4,   kind: 'emphasis', periodId: 'ship',  eventId: 'kill',    label: '복면 인물의 살해' , image: './images/61_triangle/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 48, storyTime: 5,   kind: 'emphasis', periodId: 'loop',                       label: '살인자가 자신임을 자각' , image: './images/61_triangle/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 58, storyTime: 6,   kind: 'emphasis', periodId: 'loop',                       label: '추락, 새 사이클' , image: './images/61_triangle/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 68, storyTime: 7,   kind: 'emphasis', periodId: 'ship',                       label: '다른 제스의 등장' , image: './images/61_triangle/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78, storyTime: 8,   kind: 'emphasis', periodId: 'home',  eventId: 'crash',  label: '집, 자신을 학대' , image: './images/61_triangle/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88, storyTime: 9,   kind: 'emphasis', periodId: 'home',  eventId: 'crash',  label: '택시 사고, 아들 사망' , image: './images/61_triangle/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 96, storyTime: 10,  kind: 'emphasis', periodId: 'pre',                       label: '항구, 다시 요트로' , image: './images/61_triangle/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'loop' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'loop' },
  ],

  omissions: [],
};
