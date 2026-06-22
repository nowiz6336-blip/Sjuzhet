// 12 몽키즈 — 시간여행 (2035 → 1990/1996/1962, 미래에서 과거 복귀)
// TODO: filmTime 정밀 측정 필요.

export const twelveMonkeys = {
  id: 'twelve-monkeys',
  title: '12 몽키즈',
  titleEn: '12 Monkeys',
  director: '테리 길리엄',
  directorEn: 'Terry Gilliam',
  year: 1995,
  runtime: 129,
  type: 'time-travel',
  totalShots: 1500,
  poster: './images/57_twelve-monkeys/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1962,
    max: 2035,
    note: '1996 아이/현재 + 2035 반복.',
  },

  events: [
    { id: 'send',  label: '시간 송환',      color: '#1E88E5' },
    { id: 'virus', label: '바이러스 살포', color: '#E53935' },
    { id: 'memory',label: '어린 시절 기억', color: '#F9A825' },
  ],

  periods: [
    { id: 'future', label: '2035 — 미래',    labelEn: 'FUTURE',  shape: 'triangle' },
    { id: '1990',   label: '1990 — 첫 송환', labelEn: '1990',    shape: 'square'   },
    { id: '1996',   label: '1996 — 본격',   labelEn: '1996',    shape: 'circle'   },
    { id: '1962',   label: '1962 — 어린 시절', labelEn: '1962',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1996, kind: 'emphasis', periodId: '1962', eventId: 'memory', label: '공항의 꿈, 어린 콜' , image: './images/57_twelve-monkeys/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 2035, kind: 'emphasis', periodId: 'future',                   label: '2035 지하 감옥' , image: './images/57_twelve-monkeys/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: 1990, kind: 'emphasis', periodId: '1990', eventId: 'send',   label: '오송환, 정신병원' , image: './images/57_twelve-monkeys/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28,  storyTime: 1990, kind: 'emphasis', periodId: '1990',                     label: '제프리와 라일리 박사' , image: './images/57_twelve-monkeys/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40,  storyTime: 2035, kind: 'emphasis', periodId: 'future',                   label: '복귀 보고' , image: './images/57_twelve-monkeys/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52,  storyTime: 1996, kind: 'emphasis', periodId: '1996', eventId: 'send',   label: '1996 본 송환' , image: './images/57_twelve-monkeys/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65,  storyTime: 1996, kind: 'emphasis', periodId: '1996',                     label: '라일리 납치' , image: './images/57_twelve-monkeys/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 78,  storyTime: 1996, kind: 'emphasis', periodId: '1996',                     label: '12 Monkeys 단서' , image: './images/57_twelve-monkeys/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 92,  storyTime: 1996, kind: 'emphasis', periodId: '1996',                     label: '제프리가 리더' , image: './images/57_twelve-monkeys/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 105, storyTime: 1996, kind: 'emphasis', periodId: '1996',                     label: '진짜 범인은 가운 직원' , image: './images/57_twelve-monkeys/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 118, storyTime: 1996, kind: 'emphasis', periodId: '1996', eventId: 'virus', label: '공항, 바이러스 가방' , image: './images/57_twelve-monkeys/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 125, storyTime: 1996, kind: 'emphasis', periodId: '1962', eventId: 'memory', label: '콜 사살, 어린 콜의 목격' , image: './images/57_twelve-monkeys/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
