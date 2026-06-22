// 영웅 (Hero, 2002) — Frame narrative + 색채별 버전 (3개의 다른 진실 + 1개의 실제)
// TODO: filmTime 정밀 측정 필요.

export const hero = {
  id: 'hero',
  title: '영웅',
  titleEn: 'Hero',
  director: '장이머우',
  directorEn: 'Zhang Yimou',
  year: 2002,
  runtime: 99,
  type: 'frame-narrative',
  totalShots: 1500,
  poster: './images/28_hero/poster.jpg',

  storyTime: {
    unit: 'minute',
    min: 0,
    max: 99,
    note: '왕궁 알현 = 현재 + 회상 색채 구분 (빨강·파랑·흰색·녹색).',
  },

  events: [
    { id: 'audience', label: '진왕 알현 (프레임)', color: '#1E88E5' },
    { id: 'duel',     label: '결투 (반복)',       color: '#E53935' },
    { id: 'truth',    label: '진실의 폭로',       color: '#F9A825' },
  ],

  periods: [
    { id: 'present', label: '현재 — 왕궁 알현',     labelEn: 'PRESENT',     shape: 'circle'   },
    { id: 'red',     label: '빨강 버전 (거짓말)',   labelEn: 'RED',         shape: 'diamond'  },
    { id: 'blue',    label: '파랑 버전 (왕의 추측)', labelEn: 'BLUE',        shape: 'square'   },
    { id: 'white',   label: '흰색 버전 (진실)',     labelEn: 'WHITE',       shape: 'triangle' },
    { id: 'green',   label: '녹색 (3년전)',         labelEn: 'GREEN',       shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 99, kind: 'emphasis', periodId: 'present', eventId: 'audience', label: '왕궁 진입' , image: './images/28_hero/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 99, kind: 'emphasis', periodId: 'present',                       label: '세 자객 처치 보고' , image: './images/28_hero/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 15,  storyTime: 30, kind: 'emphasis', periodId: 'red',     eventId: 'duel',     label: '비검과 비설의 다툼' , image: './images/28_hero/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28,  storyTime: 31, kind: 'emphasis', periodId: 'red',                            label: '비설의 죽음' , image: './images/28_hero/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 38,  storyTime: 32, kind: 'emphasis', periodId: 'blue',                           label: '왕의 추측' , image: './images/28_hero/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 50,  storyTime: 33, kind: 'emphasis', periodId: 'blue',    eventId: 'duel',     label: '검객들의 결투' , image: './images/28_hero/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 62,  storyTime: 99, kind: 'emphasis', periodId: 'present', eventId: 'truth',    label: '진실의 인정' , image: './images/28_hero/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 70,  storyTime: 35, kind: 'emphasis', periodId: 'white',                          label: '비검의 천하' , image: './images/28_hero/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 80,  storyTime: 0,  kind: 'emphasis', periodId: 'green',                          label: '3년 전 비검의 글자' , image: './images/28_hero/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 90,  storyTime: 99, kind: 'emphasis', periodId: 'present', eventId: 'duel',     label: '진왕과의 대면' , image: './images/28_hero/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 97,  storyTime: 99, kind: 'emphasis', periodId: 'present',                       label: '무명의 처형' , image: './images/28_hero/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress'  },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress'  },
    { from: 'p4', to: 'p5', kind: 'jump'      },
    { from: 'p5', to: 'p6', kind: 'progress'  },
    { from: 'p6', to: 'p7', kind: 'jump'      },
    { from: 'p7', to: 'p8', kind: 'flashback' },
    { from: 'p8', to: 'p9', kind: 'flashback' },
    { from: 'p9', to: 'p10', kind: 'jump'    },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
