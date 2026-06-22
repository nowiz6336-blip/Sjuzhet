// 산딸기 — Memory (노교수의 하루, 회상과 꿈 끼어듦)
// TODO: filmTime 정밀 측정 필요.

export const wildStrawberries = {
  id: 'wild-strawberries',
  title: '산딸기',
  titleEn: 'Wild Strawberries',
  director: '잉마르 베리만',
  directorEn: 'Ingmar Bergman',
  year: 1957,
  runtime: 91,
  type: 'memory-collage',
  totalShots: 700,
  poster: './images/39_wild-strawberries/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1900,
    max: 1957,
    note: '1957 명예학위 하루 + 50년 전 회상 + 꿈.',
  },

  events: [
    { id: 'dream',  label: '꿈',             color: '#1E88E5' },
    { id: 'mem',    label: '회상',           color: '#F9A825' },
    { id: 'award',  label: '명예학위',       color: '#E53935' },
  ],

  periods: [
    { id: 'today', label: '오늘 — 자동차 여행', labelEn: 'TODAY',   shape: 'circle'   },
    { id: 'youth', label: '청춘 — 산딸기 밭',  labelEn: 'YOUTH',   shape: 'triangle' },
    { id: 'dream', label: '꿈 — 시계, 자기 시신', labelEn: 'DREAM', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 1957, kind: 'emphasis', periodId: 'today',  eventId: 'dream', label: '시계 없는 꿈, 자기 시신' , image: './images/39_wild-strawberries/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 1957, kind: 'emphasis', periodId: 'today',                     label: '며느리와 자동차' , image: './images/39_wild-strawberries/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1907, kind: 'emphasis', periodId: 'youth',  eventId: 'mem',  label: '산딸기 밭' , image: './images/39_wild-strawberries/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32, storyTime: 1907, kind: 'emphasis', periodId: 'youth',                     label: '사촌 Sara와 첫 사랑' , image: './images/39_wild-strawberries/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42, storyTime: 1957, kind: 'emphasis', periodId: 'today',                     label: '히치하이커 3인방' , image: './images/39_wild-strawberries/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55, storyTime: 1957, kind: 'emphasis', periodId: 'today',                     label: '어머니 방문, 차가운 가족' , image: './images/39_wild-strawberries/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 68, storyTime: 1957, kind: 'emphasis', periodId: 'dream',  eventId: 'dream',label: '시험 꿈과 실패' , image: './images/39_wild-strawberries/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 80, storyTime: 1957, kind: 'emphasis', periodId: 'today',  eventId: 'award',label: 'Lund 대성당, 명예학위' , image: './images/39_wild-strawberries/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 88, storyTime: 1907, kind: 'emphasis', periodId: 'youth',  eventId: 'mem',  label: '부모님의 미소' , image: './images/39_wild-strawberries/p9-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress'  },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress'  },
    { from: 'p4', to: 'p5', kind: 'jump'      },
    { from: 'p5', to: 'p6', kind: 'progress'  },
    { from: 'p6', to: 'p7', kind: 'jump'      },
    { from: 'p7', to: 'p8', kind: 'progress'  },
    { from: 'p8', to: 'p9', kind: 'flashback' },
  ],

  omissions: [],
};
