// 숏 컷 — Hyperlink (LA 22명 인생이 지진/낚시여행으로 수렴)
// TODO: filmTime 정밀 측정 필요.

export const shortCuts = {
  id: 'short-cuts',
  title: '숏 컷',
  titleEn: 'Short Cuts',
  director: '로버트 알트먼',
  directorEn: 'Robert Altman',
  year: 1993,
  runtime: 188,
  type: 'hyperlink',
  totalShots: 1400,
  poster: './images/25_short-cuts/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 4,
    note: 'LA 4일 + 다수 가족 교차.',
  },

  events: [
    { id: 'quake',     label: '지진 (수렴점)',  color: '#E53935' },
    { id: 'fishing',   label: '낚시 여행 (시체)', color: '#1E88E5' },
    { id: 'aerial',    label: '항공 살충제 살포', color: '#F9A825' },
  ],

  periods: [
    { id: 'd1',  label: '1일차 — 살충 비행', labelEn: 'DAY 1', shape: 'circle'   },
    { id: 'd2',  label: '2일차 — 가족 일상', labelEn: 'DAY 2', shape: 'square'   },
    { id: 'd3',  label: '3일차 — 낚시 여행', labelEn: 'DAY 3', shape: 'triangle' },
    { id: 'd4',  label: '4일차 — 지진',     labelEn: 'DAY 4', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,   kind: 'emphasis', periodId: 'd1', eventId: 'aerial',  label: '항공 살충제' , image: './images/25_short-cuts/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 0.5, kind: 'emphasis', periodId: 'd1',                      label: '얼과 도린의 다툼' , image: './images/25_short-cuts/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 30,  storyTime: 0.8, kind: 'emphasis', periodId: 'd1',                      label: '랠프와 매리언, 식당' , image: './images/25_short-cuts/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 50,  storyTime: 1.5, kind: 'emphasis', periodId: 'd2',                      label: '클레어의 광대 분장' , image: './images/25_short-cuts/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 70,  storyTime: 1.8, kind: 'emphasis', periodId: 'd2',                      label: '재즈 클럽, 테스와 조이' , image: './images/25_short-cuts/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 88,  storyTime: 2,   kind: 'emphasis', periodId: 'd2',                      label: '하워드 가족, 아이 사고' , image: './images/25_short-cuts/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 105, storyTime: 2.5, kind: 'emphasis', periodId: 'd3', eventId: 'fishing', label: '낚시와 시체' , image: './images/25_short-cuts/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 120, storyTime: 2.7, kind: 'emphasis', periodId: 'd3',                      label: '도로시와 폴' , image: './images/25_short-cuts/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 138, storyTime: 3,   kind: 'emphasis', periodId: 'd3',                      label: '베이커의 케이크' , image: './images/25_short-cuts/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 155, storyTime: 3.5, kind: 'emphasis', periodId: 'd3',                      label: '카지의 살해' , image: './images/25_short-cuts/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 172, storyTime: 4,   kind: 'emphasis', periodId: 'd4', eventId: 'quake',   label: '지진' , image: './images/25_short-cuts/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 186, storyTime: 4,   kind: 'emphasis', periodId: 'd4',                      label: '여진과 일상' , image: './images/25_short-cuts/p12-tmdb.jpg' },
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
