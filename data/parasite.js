// 기생충 — Linear shift (상승 → 지하 폭로 → 추락)
// TODO: filmTime 정밀 측정 필요.

export const parasite = {
  id: 'parasite',
  title: '기생충',
  titleEn: 'Parasite',
  director: '봉준호',
  directorEn: 'Bong Joon-ho',
  year: 2019,
  runtime: 132,
  type: 'multiple-timeline',
  totalShots: 960,
  poster: './images/85_parasite/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 6,
    note: '6개월 + 미래 환상 epilogue.',
  },

  events: [
    { id: 'infi',  label: '침투 (가족 위장 취업)', color: '#1E88E5' },
    { id: 'storm', label: '폭우 — 전환점',     color: '#F9A825' },
    { id: 'kill',  label: '생일 파티 학살',     color: '#E53935' },
  ],

  periods: [
    { id: 'base',  label: '반지하 — 출발',     labelEn: 'BASEMENT', shape: 'circle'   },
    { id: 'inf',   label: '침투 — 박 집안',    labelEn: 'INFILTRATE',shape: 'square'  },
    { id: 'rev',   label: '폭로 — 지하실',    labelEn: 'REVEAL',   shape: 'triangle' },
    { id: 'mass',  label: '학살 — 생일 파티',  labelEn: 'MASSACRE', shape: 'diamond'  },
    { id: 'epi',   label: '에필로그 — 환상',  labelEn: 'EPILOGUE', shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'base',                       label: '반지하의 WiFi' , image: './images/85_parasite/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 0.2,kind: 'emphasis', periodId: 'base',                       label: '영어 과외 추천' , image: './images/85_parasite/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 0.3,kind: 'emphasis', periodId: 'inf',  eventId: 'infi',   label: '기우의 과외' , image: './images/85_parasite/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 1,  kind: 'emphasis', periodId: 'inf',  eventId: 'infi',   label: '기정의 위장' , image: './images/85_parasite/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48, storyTime: 1.5,kind: 'emphasis', periodId: 'inf',  eventId: 'infi',   label: '아버지 운전기사' , image: './images/85_parasite/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60, storyTime: 2,  kind: 'emphasis', periodId: 'inf',  eventId: 'infi',   label: '어머니와 문광 해고' , image: './images/85_parasite/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 3,  kind: 'emphasis', periodId: 'rev',                       label: '박 가족 캠핑' , image: './images/85_parasite/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 82, storyTime: 3,  kind: 'emphasis', periodId: 'rev',                       label: '지하실 폭로' , image: './images/85_parasite/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95, storyTime: 3,  kind: 'emphasis', periodId: 'rev',  eventId: 'storm', label: '폭우와 침수' , image: './images/85_parasite/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 108, storyTime: 4, kind: 'emphasis', periodId: 'mass', eventId: 'kill', label: '생일 파티 학살' , image: './images/85_parasite/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 122, storyTime: 5, kind: 'emphasis', periodId: 'mass',                      label: '기택의 지하실' , image: './images/85_parasite/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 128, storyTime: 6, kind: 'emphasis', periodId: 'epi',                       label: '기우의 환상' , image: './images/85_parasite/p12-tmdb.jpg' },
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
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
