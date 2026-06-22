// 7인의 사무라이 — Linear (모집 → 훈련 → 방어전)
// TODO: filmTime 정밀 측정 필요.

export const sevenSamurai = {
  id: 'seven-samurai',
  title: '7인의 사무라이',
  titleEn: 'Seven Samurai',
  director: '구로사와 아키라',
  directorEn: 'Akira Kurosawa',
  year: 1954,
  runtime: 207,
  type: 'linear',
  totalShots: 1400,
  poster: './images/95_seven-samurai/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 6,
    note: '6주. 모집 → 훈련 → 전투.',
  },

  events: [
    { id: 'rec',   label: '모집',         color: '#1E88E5' },
    { id: 'train', label: '훈련 / 마을 정착', color: '#F9A825' },
    { id: 'batt',  label: '전투',         color: '#E53935' },
  ],

  periods: [
    { id: 'rec',   label: '모집',          labelEn: 'RECRUIT', shape: 'circle'   },
    { id: 'arr',   label: '마을 도착',     labelEn: 'ARRIVAL', shape: 'square'   },
    { id: 'train', label: '훈련',          labelEn: 'TRAIN',   shape: 'triangle' },
    { id: 'batt',  label: '전투',          labelEn: 'BATTLE',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'rec',                        label: '도적들의 정찰' , image: './images/95_seven-samurai/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 18,  storyTime: 1,  kind: 'emphasis', periodId: 'rec',  eventId: 'rec',     label: '농민과 Kambei' , image: './images/95_seven-samurai/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 35,  storyTime: 1.5,kind: 'emphasis', periodId: 'rec',                        label: '도둑 인질 사건' , image: './images/95_seven-samurai/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 55,  storyTime: 2,  kind: 'emphasis', periodId: 'rec',                        label: '6명과 Kikuchiyo' , image: './images/95_seven-samurai/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 80,  storyTime: 3,  kind: 'emphasis', periodId: 'arr',                        label: '마을과 의심' , image: './images/95_seven-samurai/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 100, storyTime: 3.5,kind: 'emphasis', periodId: 'arr',                        label: 'Kikuchiyo의 폭로' , image: './images/95_seven-samurai/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 120, storyTime: 4,  kind: 'emphasis', periodId: 'train', eventId: 'train', label: '죽창과 방어 계획' , image: './images/95_seven-samurai/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 140, storyTime: 4.5,kind: 'emphasis', periodId: 'train',                      label: 'Katsushiro와 처녀' , image: './images/95_seven-samurai/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 160, storyTime: 5,  kind: 'emphasis', periodId: 'batt',  eventId: 'batt',  label: '첫 공격, 정찰 격파' , image: './images/95_seven-samurai/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 185, storyTime: 5.8,kind: 'emphasis', periodId: 'batt',                       label: '폭우 결전, 도적 전멸' , image: './images/95_seven-samurai/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 200, storyTime: 6,  kind: 'emphasis', periodId: 'batt',                       label: '4명의 무덤, 농민의 봄' , image: './images/95_seven-samurai/p11-tmdb.jpg' },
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
