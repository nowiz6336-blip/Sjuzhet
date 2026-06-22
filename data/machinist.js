// 머시니스트 — Unreliable (1년 불면, 환영, 죄책감 폭로)
// TODO: filmTime 정밀 측정 필요.

export const machinist = {
  id: 'machinist',
  title: '머시니스트',
  titleEn: 'The Machinist',
  director: '브래드 앤더슨',
  directorEn: 'Brad Anderson',
  year: 2004,
  runtime: 101,
  type: 'unreliable-narrator',
  totalShots: 1000,
  poster: './images/74_machinist/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -1,
    max: 0,
    note: '사고 1년 전 + 현재.',
  },

  events: [
    { id: 'crash', label: '사고 (트라우마)',  color: '#E53935' },
    { id: 'ivan', label: 'Ivan — 환영',     color: '#1E88E5' },
    { id: 'turn', label: '진실 깨달음',     color: '#F9A825' },
  ],

  periods: [
    { id: 'fact',  label: '공장 — 일상',     labelEn: 'FACTORY', shape: 'circle'   },
    { id: 'ivan',  label: 'Ivan 출현',      labelEn: 'IVAN',    shape: 'triangle' },
    { id: 'paranoia', label: '편집 심화',   labelEn: 'PARANOIA',shape: 'square'   },
    { id: 'reveal', label: '진실 폭로',     labelEn: 'REVEAL',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,    kind: 'emphasis', periodId: 'fact',                       label: '바다에 시신' , image: './images/74_machinist/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: -0.1, kind: 'emphasis', periodId: 'fact',                       label: '공장의 일상' , image: './images/74_machinist/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: -0.05,kind: 'emphasis', periodId: 'ivan', eventId: 'ivan',    label: 'Ivan과 동료 사고' , image: './images/74_machinist/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 0,    kind: 'emphasis', periodId: 'paranoia',                   label: '동료들의 음모' , image: './images/74_machinist/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 0,    kind: 'emphasis', periodId: 'paranoia',                   label: 'Stevie와 관계' , image: './images/74_machinist/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60,  storyTime: 0,    kind: 'emphasis', periodId: 'paranoia',                   label: 'Marie와 식당' , image: './images/74_machinist/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72,  storyTime: 0,    kind: 'emphasis', periodId: 'paranoia',                   label: '아파트의 흔적' , image: './images/74_machinist/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85,  storyTime: -1,   kind: 'emphasis', periodId: 'reveal', eventId: 'crash', label: '어린이 치사와 도주' , image: './images/74_machinist/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 92,  storyTime: 0,    kind: 'emphasis', periodId: 'reveal', eventId: 'turn',  label: 'Ivan은 환영' , image: './images/74_machinist/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 99,  storyTime: 0,    kind: 'emphasis', periodId: 'reveal',                     label: '자수와 잠' , image: './images/74_machinist/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'flashback' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
