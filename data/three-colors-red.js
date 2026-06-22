// 레드 — 평행 (모델 + 노판사의 우정, 전 시리즈 인물 마지막 수렴)
// TODO: filmTime 정밀 측정 필요.

export const threeColorsRed = {
  id: 'three-colors-red',
  title: '레드',
  titleEn: 'Three Colors: Red',
  director: '크쥐슈토프 키에슬로프스키',
  directorEn: 'Krzysztof Kieślowski',
  year: 1994,
  runtime: 99,
  type: 'multiple-timeline',
  totalShots: 800,
  poster: './images/36_three-colors-red/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 6,
    note: '6주 + Valentine·노판사 우정.',
  },

  events: [
    { id: 'meet',  label: '우연 만남',         color: '#1E88E5' },
    { id: 'spy',   label: '도청 (모티프)',     color: '#F9A825' },
    { id: 'merge', label: '3색 인물 수렴',     color: '#E53935' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 케이블',  labelEn: 'OPEN',     shape: 'diamond'  },
    { id: 'val',   label: 'Valentine 일상',  labelEn: 'VALENTINE',shape: 'circle'   },
    { id: 'jud',   label: '노판사 만남',     labelEn: 'JUDGE',    shape: 'square'   },
    { id: 'mer',   label: '수렴',            labelEn: 'MERGE',    shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'open',                       label: '전화선과 해저' , image: './images/36_three-colors-red/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0.5,kind: 'emphasis', periodId: 'val', eventId: 'meet',    label: '개와 주인' , image: './images/36_three-colors-red/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1,  kind: 'emphasis', periodId: 'jud', eventId: 'spy',     label: '도청 발견' , image: './images/36_three-colors-red/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 2,  kind: 'emphasis', periodId: 'jud',                       label: '인생 회고와 판결' , image: './images/36_three-colors-red/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48, storyTime: 3,  kind: 'emphasis', periodId: 'val',                       label: '빨간 배경 화보' , image: './images/36_three-colors-red/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60, storyTime: 4,  kind: 'emphasis', periodId: 'jud',                       label: '자수와 이웃 알림' , image: './images/36_three-colors-red/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 5,  kind: 'emphasis', periodId: 'val',                       label: '통화와 어긋남' , image: './images/36_three-colors-red/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 6,  kind: 'emphasis', periodId: 'mer', eventId: 'merge',  label: '페리 침몰, 생존' , image: './images/36_three-colors-red/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95, storyTime: 6,  kind: 'emphasis', periodId: 'mer', eventId: 'merge',  label: '3편 주인공 수렴' , image: './images/36_three-colors-red/p9-tmdb.jpg' },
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
  ],

  omissions: [],
};
