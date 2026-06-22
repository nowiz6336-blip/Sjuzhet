// 매그놀리아 — Hyperlink (LA 9개 인생이 한 폭우/개구리비로 수렴)
// TODO: filmTime 정밀 측정 필요.

export const magnolia = {
  id: 'magnolia',
  title: '매그놀리아',
  titleEn: 'Magnolia',
  director: '폴 토머스 앤더슨',
  directorEn: 'Paul Thomas Anderson',
  year: 1999,
  runtime: 188,
  type: 'hyperlink',
  totalShots: 1700,
  poster: './images/24_magnolia/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 24,
    note: 'LA 하루. 개구리비 = 클라이맥스.',
  },

  events: [
    { id: 'frogs',     label: '개구리비 (수렴점)', color: '#1E88E5' },
    { id: 'confront',  label: '대면/고백',        color: '#E53935' },
    { id: 'prologue',  label: '프롤로그 (우연)',  color: '#F9A825' },
  ],

  periods: [
    { id: 'prol',  label: '프롤로그 — 세 우연', labelEn: 'PROLOGUE', shape: 'triangle' },
    { id: 'morn',  label: '아침',               labelEn: 'MORNING',  shape: 'circle'   },
    { id: 'aft',   label: '오후',               labelEn: 'AFTERNOON', shape: 'square'  },
    { id: 'night', label: '밤 — 개구리비',      labelEn: 'NIGHT',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: -50, kind: 'emphasis', periodId: 'prol',  eventId: 'prologue', label: '세 가지 우연' , image: './images/24_magnolia/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: 7,   kind: 'emphasis', periodId: 'morn',                        label: '얼의 임종과 간호사' , image: './images/24_magnolia/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20,  storyTime: 8,   kind: 'emphasis', periodId: 'morn',                        label: '프랭크의 세미나' , image: './images/24_magnolia/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 9,   kind: 'emphasis', periodId: 'morn',                        label: '도니의 퀴즈쇼' , image: './images/24_magnolia/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 11,  kind: 'emphasis', periodId: 'morn',                        label: '스탠리의 퀴즈쇼' , image: './images/24_magnolia/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 75,  storyTime: 13,  kind: 'emphasis', periodId: 'aft',                         label: '클로디아와 짐' , image: './images/24_magnolia/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 95,  storyTime: 15,  kind: 'emphasis', periodId: 'aft',  eventId: 'confront',  label: '프랭크 인터뷰와 아버지' , image: './images/24_magnolia/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 115, storyTime: 17,  kind: 'emphasis', periodId: 'aft',                         label: '린다의 약국' , image: './images/24_magnolia/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 135, storyTime: 19,  kind: 'emphasis', periodId: 'aft',  eventId: 'confront',  label: '프랭크와 얼의 화해' , image: './images/24_magnolia/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 150, storyTime: 21,  kind: 'emphasis', periodId: 'night',                       label: '단체 노래 Wise Up' , image: './images/24_magnolia/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 165, storyTime: 22,  kind: 'emphasis', periodId: 'night', eventId: 'frogs',    label: '개구리비의 시작' , image: './images/24_magnolia/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 180, storyTime: 23,  kind: 'emphasis', periodId: 'night',                       label: '여명과 클로디아의 미소' , image: './images/24_magnolia/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump'     },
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
