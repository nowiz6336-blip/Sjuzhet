// 식스 센스 — Twist retroactive (Malcolm 이 사실 죽음 — 마지막에 폭로)
// TODO: filmTime 정밀 측정 필요.

export const sixthSense = {
  id: 'sixth-sense',
  title: '식스 센스',
  titleEn: 'The Sixth Sense',
  director: 'M. 나이트 샤말란',
  directorEn: 'M. Night Shyamalan',
  year: 1999,
  runtime: 107,
  type: 'unreliable-narrator',
  totalShots: 1100,
  poster: './images/77_sixth-sense/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 12,
    note: '오프닝 +1년 + 본편 며칠.',
  },

  events: [
    { id: 'shot',  label: '총상',          color: '#E53935' },
    { id: 'ghost', label: '유령 등장',      color: '#1E88E5' },
    { id: 'rev',   label: '진실 폭로',     color: '#F9A825' },
  ],

  periods: [
    { id: 'past',  label: '1년 전 — 총상',   labelEn: 'PAST',    shape: 'circle'   },
    { id: 'sess',  label: '치료 세션',      labelEn: 'SESSIONS',shape: 'square'   },
    { id: 'help',  label: '도움 — 유령',    labelEn: 'HELP',    shape: 'triangle' },
    { id: 'rev',   label: '폭로',           labelEn: 'REVEAL',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: -12, kind: 'emphasis', periodId: 'past', eventId: 'shot',  label: 'Malcolm의 총상' , image: './images/77_sixth-sense/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0,   kind: 'emphasis', periodId: 'sess',                     label: 'Cole 만남' , image: './images/77_sixth-sense/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1,   kind: 'emphasis', periodId: 'sess',                     label: '아내와 거리감' , image: './images/77_sixth-sense/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 2,   kind: 'emphasis', periodId: 'sess', eventId: 'ghost', label: 'I see dead people' , image: './images/77_sixth-sense/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48, storyTime: 3,   kind: 'emphasis', periodId: 'help',                     label: '옛 환자 녹취' , image: './images/77_sixth-sense/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60, storyTime: 4,   kind: 'emphasis', periodId: 'help',                     label: '학교의 환영' , image: './images/77_sixth-sense/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 5,   kind: 'emphasis', periodId: 'help',                     label: '유령의 메시지' , image: './images/77_sixth-sense/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 6,   kind: 'emphasis', periodId: 'help',                     label: '할머니의 메시지' , image: './images/77_sixth-sense/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95, storyTime: 7,   kind: 'emphasis', periodId: 'rev',  eventId: 'rev',   label: 'Malcolm도 죽음' , image: './images/77_sixth-sense/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 105, storyTime: 7,  kind: 'emphasis', periodId: 'rev',                     label: '아내와 작별' , image: './images/77_sixth-sense/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
