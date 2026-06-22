// 씬 시티 — Nonlinear vignette (4개 챕터, 인물 교차)
// TODO: filmTime 정밀 측정 필요.

export const sinCity = {
  id: 'sin-city',
  title: '씬 시티',
  titleEn: 'Sin City',
  director: '로버트 로드리게스·프랭크 밀러',
  directorEn: 'Robert Rodriguez & Frank Miller',
  year: 2005,
  runtime: 124,
  type: 'memory-collage',
  totalShots: 1500,
  poster: './images/21_sin-city/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 8,
    note: '4개 챕터 시간차 + The Customer 오프닝/엔딩 동일.',
  },

  events: [
    { id: 'kill',  label: '살해',         color: '#E53935' },
    { id: 'rev',   label: '복수',         color: '#1E88E5' },
    { id: 'save',  label: '구조',         color: '#F9A825' },
  ],

  periods: [
    { id: 'cust',  label: 'The Customer (프롤로그)', labelEn: 'CUSTOMER', shape: 'diamond'  },
    { id: 'hardy', label: 'That Yellow Bastard',     labelEn: 'YELLOW',   shape: 'circle'   },
    { id: 'marv',  label: 'The Hard Goodbye',       labelEn: 'GOODBYE',  shape: 'triangle' },
    { id: 'dwight',label: 'The Big Fat Kill',        labelEn: 'KILL',     shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'cust', eventId: 'kill', label: 'Salesman의 키스' , image: './images/21_sin-city/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'hardy',                  label: 'Hartigan과 Nancy 구조' , image: './images/21_sin-city/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 8,  kind: 'emphasis', periodId: 'hardy', eventId: 'save', label: '8년 후 출소' , image: './images/21_sin-city/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38, storyTime: 0,  kind: 'emphasis', periodId: 'marv',                   label: 'Marv와 Goldie' , image: './images/21_sin-city/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52, storyTime: 0.1,kind: 'emphasis', periodId: 'marv',  eventId: 'kill', label: 'Goldie 사망' , image: './images/21_sin-city/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65, storyTime: 0.5,kind: 'emphasis', periodId: 'marv',  eventId: 'rev', label: '복수와 Kevin' , image: './images/21_sin-city/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78, storyTime: 1,  kind: 'emphasis', periodId: 'marv',                   label: 'Roark 신부의 폭로' , image: './images/21_sin-city/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88, storyTime: 0,  kind: 'emphasis', periodId: 'dwight',                  label: 'Shellie 보호, Jack 사살' , image: './images/21_sin-city/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 0.2,kind: 'emphasis', periodId: 'dwight',                 label: '갱과 Old Town' , image: './images/21_sin-city/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 112, storyTime: 0.3,kind: 'emphasis', periodId: 'dwight', eventId: 'kill',label: '거대 학살전' , image: './images/21_sin-city/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 122, storyTime: 0, kind: 'emphasis', periodId: 'cust',  eventId: 'kill', label: 'Customer 반복' , image: './images/21_sin-city/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'jump' },
  ],

  omissions: [],
};
