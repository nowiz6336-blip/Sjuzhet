// 어톤먼트 — Frame (작가가 쓴 ‘속죄’ 소설의 픽션 + 진실)
// TODO: filmTime 정밀 측정 필요.

export const atonement = {
  id: 'atonement',
  title: '어톤먼트',
  titleEn: 'Atonement',
  director: '조 라이트',
  directorEn: 'Joe Wright',
  year: 2007,
  runtime: 123,
  type: 'frame-narrative',
  totalShots: 1300,
  poster: './images/47_atonement/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1935,
    max: 1999,
    note: '1935 분기 + 1940 전쟁 + 1999 노년 폭로.',
  },

  events: [
    { id: 'lie',    label: 'Briony 거짓 증언', color: '#E53935' },
    { id: 'sep',    label: '연인 이별',        color: '#1E88E5' },
    { id: 'truth',  label: '진실 폭로',        color: '#F9A825' },
  ],

  periods: [
    { id: 'estate', label: '1935 — 저택 여름',   labelEn: 'ESTATE',  shape: 'circle'   },
    { id: 'war',    label: '1940 — 전쟁',        labelEn: 'WAR',     shape: 'square'   },
    { id: 'old',    label: '1999 — Briony 노년', labelEn: 'OLD',     shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1935, kind: 'emphasis', periodId: 'estate',                    label: '타자기와 소녀', image: './images/47_atonement/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1935, kind: 'emphasis', periodId: 'estate',                    label: '분수의 장면', image: './images/47_atonement/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 1935, kind: 'emphasis', periodId: 'estate', eventId: 'lie',  label: '잘못 전해진 편지', image: './images/47_atonement/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1935, kind: 'emphasis', periodId: 'estate', eventId: 'lie',  label: 'Briony의 거짓 지목', image: './images/47_atonement/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 1935, kind: 'emphasis', periodId: 'estate', eventId: 'sep', label: 'Robbie의 체포', image: './images/47_atonement/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58,  storyTime: 1940, kind: 'emphasis', periodId: 'war',                       label: '됭케르크 해변', image: './images/47_atonement/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 1940, kind: 'emphasis', periodId: 'war',                       label: '간호사 훈련', image: './images/47_atonement/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 1940, kind: 'emphasis', periodId: 'war',  eventId: 'sep',    label: '두 연인과의 재회', image: './images/47_atonement/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 1940, kind: 'emphasis', periodId: 'war',                       label: '해변의 작별', image: './images/47_atonement/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 110, storyTime: 1999, kind: 'emphasis', periodId: 'old',  eventId: 'truth',  label: '노년의 인터뷰', image: './images/47_atonement/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 118, storyTime: 1999, kind: 'emphasis', periodId: 'old',  eventId: 'truth',  label: '진실의 폭로', image: './images/47_atonement/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
