// 스토커 — Journey (Zone 안의 정신적 여정)
// TODO: filmTime 정밀 측정 필요.

export const stalker = {
  id: 'stalker',
  title: '스토커',
  titleEn: 'Stalker',
  director: '안드레이 타르콥스키',
  directorEn: 'Andrei Tarkovsky',
  year: 1979,
  runtime: 162,
  type: 'linear',
  totalShots: 142,
  poster: './images/82_stalker/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 1,
    note: '하루 + Zone 여정.',
  },

  events: [
    { id: 'enter', label: 'Zone 진입',     color: '#1E88E5' },
    { id: 'room',  label: 'Room (소망)',   color: '#F9A825' },
    { id: 'fail',  label: '소망 거부',     color: '#E53935' },
  ],

  periods: [
    { id: 'bar',   label: '술집 — 만남',     labelEn: 'BAR',     shape: 'circle'   },
    { id: 'edge',  label: 'Zone 경계 — 차',  labelEn: 'EDGE',    shape: 'square'   },
    { id: 'zone',  label: 'Zone 내부',      labelEn: 'ZONE',    shape: 'triangle' },
    { id: 'room',  label: 'Room — 결단',    labelEn: 'ROOM',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'bar',                        label: 'Stalker의 가정, 흑백' , image: './images/82_stalker/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 18, storyTime: 0.1, kind: 'emphasis', periodId: 'bar',                        label: 'Writer와 Professor' , image: './images/82_stalker/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 32, storyTime: 0.2, kind: 'emphasis', periodId: 'edge', eventId: 'enter', label: '도주와 차량 진입' , image: './images/82_stalker/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 45, storyTime: 0.3, kind: 'emphasis', periodId: 'zone',                       label: 'Zone 진입, 컬러 전환' , image: './images/82_stalker/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 65, storyTime: 0.4, kind: 'emphasis', periodId: 'zone',                       label: '멈춘 풍경' , image: './images/82_stalker/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 85, storyTime: 0.5, kind: 'emphasis', periodId: 'zone',                       label: 'Writer의 회의' , image: './images/82_stalker/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 110, storyTime: 0.6,kind: 'emphasis', periodId: 'zone',                       label: 'Professor의 폭탄' , image: './images/82_stalker/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 130, storyTime: 0.7,kind: 'emphasis', periodId: 'room', eventId: 'room',   label: 'Room 앞, 진입 거부' , image: './images/82_stalker/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 150, storyTime: 0.9,kind: 'emphasis', periodId: 'room', eventId: 'fail',   label: '귀로의 침묵' , image: './images/82_stalker/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 158, storyTime: 1,  kind: 'emphasis', periodId: 'bar',                        label: '딸 Monkey의 초능력' , image: './images/82_stalker/p10-tmdb.jpg' },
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
