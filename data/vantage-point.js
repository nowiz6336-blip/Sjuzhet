// 밴티지 포인트 — Perspective cycle (같은 23분, 8가지 시점)
// TODO: filmTime 정밀 측정 필요.

export const vantagePoint = {
  id: 'vantage-point',
  title: '밴티지 포인트',
  titleEn: 'Vantage Point',
  director: '피트 트래비스',
  directorEn: 'Pete Travis',
  year: 2008,
  runtime: 90,
  type: 'multiple-perspective',
  totalShots: 1500,
  poster: './images/30_vantage-point/poster.jpg',

  storyTime: {
    unit: 'minute',
    min: 0,
    max: 23,
    note: '23분 × 8 시점 반복.',
  },

  events: [
    { id: 'shot', label: '저격 (12:00)',     color: '#E53935' },
    { id: 'bomb', label: '폭발 (12:15)',     color: '#F9A825' },
    { id: 'rev',  label: '시점 전환',         color: '#1E88E5' },
  ],

  periods: [
    { id: 'tv',     label: 'TV 뉴스 (1st)',         labelEn: 'TV',      shape: 'circle'   },
    { id: 'agent',  label: '비밀요원 Barnes (2nd)', labelEn: 'AGENT',   shape: 'square'   },
    { id: 'cop',    label: '스페인 경찰 (3rd)',     labelEn: 'COP',     shape: 'triangle' },
    { id: 'tour',   label: '관광객 Howard (4th)',   labelEn: 'TOURIST', shape: 'diamond'  },
    { id: 'terror', label: '테러범 (5th)',          labelEn: 'TERROR',  shape: 'pentagon' },
    { id: 'pres',   label: '대통령 (6th)',          labelEn: 'PRES',    shape: 'hexagon'  },
    { id: 'merge',  label: '8시점 수렴 (7~8th)',    labelEn: 'MERGE',   shape: 'circle'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 12,   kind: 'emphasis', periodId: 'tv',    eventId: 'shot', label: 'TV 부조정실의 저격' , image: './images/30_vantage-point/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 0,    kind: 'emphasis', periodId: 'tv',    eventId: 'rev', label: '테이프 리와인드' , image: './images/30_vantage-point/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 24,  storyTime: 0,    kind: 'emphasis', periodId: 'agent',                  label: 'Barnes 광장 진입' , image: './images/30_vantage-point/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 36,  storyTime: 12,   kind: 'emphasis', periodId: 'agent', eventId: 'shot', label: '총소리와 추격' , image: './images/30_vantage-point/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45,  storyTime: 0,    kind: 'emphasis', periodId: 'cop',                    label: '스페인 경찰 시점' , image: './images/30_vantage-point/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55,  storyTime: 0,    kind: 'emphasis', periodId: 'tour',                   label: 'Howard의 캠코더' , image: './images/30_vantage-point/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 62,  storyTime: 15,   kind: 'emphasis', periodId: 'tour',  eventId: 'bomb',label: '폭발 시점 영상' , image: './images/30_vantage-point/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 70,  storyTime: 0,    kind: 'emphasis', periodId: 'terror',                 label: '테러범 시점, 가짜 대통령' , image: './images/30_vantage-point/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78,  storyTime: 8,    kind: 'emphasis', periodId: 'pres',                   label: '호텔, body double' , image: './images/30_vantage-point/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 84,  storyTime: 20,   kind: 'emphasis', periodId: 'merge', eventId: 'rev', label: '8시점 수렴' , image: './images/30_vantage-point/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 88,  storyTime: 23,   kind: 'emphasis', periodId: 'merge',                  label: '대통령 구출' , image: './images/30_vantage-point/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'loop' },
    { from: 'p2', to: 'p3', kind: 'loop' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'loop' },
    { from: 'p5', to: 'p6', kind: 'loop' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'loop' },
    { from: 'p8', to: 'p9', kind: 'loop' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
