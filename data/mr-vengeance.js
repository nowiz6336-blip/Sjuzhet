// 복수는 나의 것 — Multi-perspective (류 + 동진 두 시점 교차)
// TODO: filmTime 정밀 측정 필요.

export const mrVengeance = {
  id: 'mr-vengeance',
  title: '복수는 나의 것',
  titleEn: 'Sympathy for Mr. Vengeance',
  director: '박찬욱',
  directorEn: 'Park Chan-wook',
  year: 2002,
  runtime: 121,
  type: 'multiple-perspective',
  totalShots: 1100,
  poster: './images/91_mr-vengeance/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 3,
    note: '3개월, 신장 사기 → 납치 → 복수.',
  },

  events: [
    { id: 'kid',   label: '아이 납치',     color: '#1E88E5' },
    { id: 'die',   label: '아이 익사',     color: '#E53935' },
    { id: 'rev',   label: '동진의 복수',   color: '#F9A825' },
  ],

  periods: [
    { id: 'ryu',   label: '류 — 신장',       labelEn: 'RYU',     shape: 'circle'   },
    { id: 'plan',  label: '납치 계획',       labelEn: 'PLAN',    shape: 'square'   },
    { id: 'death', label: '익사',            labelEn: 'DEATH',   shape: 'triangle' },
    { id: 'rev',   label: '동진의 복수',     labelEn: 'REVENGE', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'ryu',                       label: '청각장애 노동자 류' , image: './images/91_mr-vengeance/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 0.3,kind: 'emphasis', periodId: 'ryu',                       label: '신장 거래 사기' , image: './images/91_mr-vengeance/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 0.5,kind: 'emphasis', periodId: 'plan',  eventId: 'kid', label: '여자친구의 납치 제안' , image: './images/91_mr-vengeance/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40, storyTime: 0.7,kind: 'emphasis', periodId: 'plan',                       label: '아이 납치' , image: './images/91_mr-vengeance/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55, storyTime: 0.9,kind: 'emphasis', periodId: 'death', eventId: 'die', label: '강가의 익사' , image: './images/91_mr-vengeance/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 68, storyTime: 1,  kind: 'emphasis', periodId: 'rev',                        label: '동진의 슬픔' , image: './images/91_mr-vengeance/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 82, storyTime: 1.5,kind: 'emphasis', periodId: 'rev',                        label: '여자친구 살해' , image: './images/91_mr-vengeance/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 95, storyTime: 2,  kind: 'emphasis', periodId: 'rev',                        label: '의사들 처단' , image: './images/91_mr-vengeance/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 108, storyTime: 2.5,kind: 'emphasis', periodId: 'rev',  eventId: 'rev', label: '강가의 류 살해' , image: './images/91_mr-vengeance/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 118, storyTime: 3,  kind: 'emphasis', periodId: 'rev',                        label: '동진의 살해' , image: './images/91_mr-vengeance/p10-tmdb.jpg' },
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
  ],

  omissions: [],
};
