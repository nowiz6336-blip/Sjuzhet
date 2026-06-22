// 히로시마 내 사랑 — Memory fragment (현재 일본 + 14년 전 프랑스 회상)
// TODO: filmTime 정밀 측정 필요.

export const hiroshimaMonAmour = {
  id: 'hiroshima-mon-amour',
  title: '히로시마 내 사랑',
  titleEn: 'Hiroshima Mon Amour',
  director: '알랭 레네',
  directorEn: 'Alain Resnais',
  year: 1959,
  runtime: 90,
  type: 'memory-collage',
  totalShots: 700,
  poster: './images/37_hiroshima-mon-amour/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1944,
    max: 1959,
    note: '1944 느베르 ↔ 1959 히로시마 단편 교차.',
  },

  events: [
    { id: 'love',  label: '사랑/이별',     color: '#F9A825' },
    { id: 'death', label: '죽음 (독일군)',  color: '#E53935' },
    { id: 'bomb',  label: '원폭 기억',     color: '#1E88E5' },
  ],

  periods: [
    { id: 'hiro',  label: '1959 — 히로시마',  labelEn: 'HIROSHIMA', shape: 'circle'   },
    { id: 'nevers', label: '1944 — 느베르',   labelEn: 'NEVERS',    shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 1959, kind: 'emphasis', periodId: 'hiro',  eventId: 'bomb',  label: '두 몸과 잿더미' , image: './images/37_hiroshima-mon-amour/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 1959, kind: 'emphasis', periodId: 'hiro',                     label: '영화 촬영과 일본 남자' , image: './images/37_hiroshima-mon-amour/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 1944, kind: 'emphasis', periodId: 'nevers', eventId: 'love', label: '독일 병사와의 사랑' , image: './images/37_hiroshima-mon-amour/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38, storyTime: 1944, kind: 'emphasis', periodId: 'nevers', eventId: 'death',label: '병사의 죽음과 광기' , image: './images/37_hiroshima-mon-amour/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50, storyTime: 1944, kind: 'emphasis', periodId: 'nevers',                   label: '삭발과 지하실' , image: './images/37_hiroshima-mon-amour/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62, storyTime: 1959, kind: 'emphasis', periodId: 'hiro',                     label: '카페의 고백' , image: './images/37_hiroshima-mon-amour/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75, storyTime: 1959, kind: 'emphasis', periodId: 'hiro',                     label: '거리의 방황' , image: './images/37_hiroshima-mon-amour/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 1959, kind: 'emphasis', periodId: 'hiro',  eventId: 'love',  label: '히로시마와 느베르' , image: './images/37_hiroshima-mon-amour/p8-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress'  },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress'  },
    { from: 'p4', to: 'p5', kind: 'progress'  },
    { from: 'p5', to: 'p6', kind: 'jump'      },
    { from: 'p6', to: 'p7', kind: 'progress'  },
    { from: 'p7', to: 'p8', kind: 'progress'  },
  ],

  omissions: [],
};
