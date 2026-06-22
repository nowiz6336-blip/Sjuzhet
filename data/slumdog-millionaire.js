// 슬럼독 밀리어네어 — Frame (퀴즈쇼 + 회상 + 심문 3중 프레임)
// TODO: filmTime 정밀 측정 필요.

export const slumdogMillionaire = {
  id: 'slumdog-millionaire',
  title: '슬럼독 밀리어네어',
  titleEn: 'Slumdog Millionaire',
  director: '대니 보일',
  directorEn: 'Danny Boyle',
  year: 2008,
  runtime: 120,
  type: 'flashback',
  totalShots: 1600,
  poster: './images/49_slumdog-millionaire/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1990,
    max: 2006,
    note: '1990 아동 → 2006 퀴즈쇼 + 정답마다 회상.',
  },

  events: [
    { id: 'quiz',   label: '퀴즈쇼 (현재)',    color: '#1E88E5' },
    { id: 'mem',    label: '회상 — 답의 출처',  color: '#F9A825' },
    { id: 'love',   label: 'Latika',          color: '#E53935' },
  ],

  periods: [
    { id: 'quiz', label: '퀴즈쇼 — 2006',  labelEn: 'QUIZ',     shape: 'circle'   },
    { id: 'inter', label: '심문',         labelEn: 'INTERROG', shape: 'diamond'  },
    { id: 'slum',  label: '슬럼 — 어린 시절', labelEn: 'SLUM',    shape: 'triangle' },
    { id: 'street',label: '거리 — 청소년',   labelEn: 'STREET',  shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 2006, kind: 'emphasis', periodId: 'inter', eventId: 'quiz',   label: 'Jamal 심문' , image: './images/49_slumdog-millionaire/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 2006, kind: 'emphasis', periodId: 'quiz',  eventId: 'quiz',   label: '퀴즈쇼와 첫 문제' , image: './images/49_slumdog-millionaire/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 16, storyTime: 1990, kind: 'emphasis', periodId: 'slum',  eventId: 'mem',    label: 'Amitabh 사인' , image: './images/49_slumdog-millionaire/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 1992, kind: 'emphasis', periodId: 'slum',                       label: '엄마 살해, Latika 만남' , image: './images/49_slumdog-millionaire/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40, storyTime: 1994, kind: 'emphasis', periodId: 'street',                     label: '고아원과 강제 노동' , image: './images/49_slumdog-millionaire/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52, storyTime: 1995, kind: 'emphasis', periodId: 'street', eventId: 'love',  label: 'Latika와 헤어짐' , image: './images/49_slumdog-millionaire/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65, storyTime: 1998, kind: 'emphasis', periodId: 'street',                     label: '타지마할 가이드' , image: './images/49_slumdog-millionaire/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 78, storyTime: 2000, kind: 'emphasis', periodId: 'street',                     label: 'Latika 재회, 갱단 소유' , image: './images/49_slumdog-millionaire/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 90, storyTime: 2005, kind: 'emphasis', periodId: 'street',                     label: '콜센터 취업' , image: './images/49_slumdog-millionaire/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 100, storyTime: 2006, kind: 'emphasis', periodId: 'quiz',                      label: '마지막 문제, 친구 사망' , image: './images/49_slumdog-millionaire/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 110, storyTime: 2006, kind: 'emphasis', periodId: 'quiz',  eventId: 'love',   label: '우승과 Latika 재회' , image: './images/49_slumdog-millionaire/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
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
