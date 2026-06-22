// 8과 1/2 — Dream/Fantasy (감독의 슬럼프, 회상·환상·현실 혼재)
// TODO: filmTime 정밀 측정 필요.

export const eightAndAHalf = {
  id: 'eight-and-a-half',
  title: '8과 1/2',
  titleEn: '8½',
  director: '페데리코 펠리니',
  directorEn: 'Federico Fellini',
  year: 1963,
  runtime: 138,
  type: 'time-loop',
  totalShots: 800,
  poster: './images/41_eight-and-a-half/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1923,
    max: 1963,
    note: '며칠 현실 + 회상 + 환상.',
  },

  events: [
    { id: 'dream',  label: '꿈/환상',       color: '#1E88E5' },
    { id: 'mem',    label: '어린 시절 회상',  color: '#F9A825' },
    { id: 'crisis', label: '제작 위기',      color: '#E53935' },
  ],

  periods: [
    { id: 'present', label: '현재 — 스파/촬영', labelEn: 'PRESENT', shape: 'circle'   },
    { id: 'dream',   label: '꿈',             labelEn: 'DREAM',   shape: 'diamond'  },
    { id: 'mem',     label: '회상',           labelEn: 'MEMORY',  shape: 'triangle' },
    { id: 'fantasy', label: '환상 — 하렘',    labelEn: 'FANTASY', shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1963, kind: 'emphasis', periodId: 'dream',   eventId: 'dream', label: '교통체증과 풍선' , image: './images/41_eight-and-a-half/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: 1963, kind: 'emphasis', periodId: 'present', eventId: 'crisis',label: '스파, 슬럼프' , image: './images/41_eight-and-a-half/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 1963, kind: 'emphasis', periodId: 'present',                    label: 'Carla와 호텔' , image: './images/41_eight-and-a-half/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40,  storyTime: 1923, kind: 'emphasis', periodId: 'mem',     eventId: 'mem',  label: '욕조 회상' , image: './images/41_eight-and-a-half/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 1923, kind: 'emphasis', periodId: 'mem',                        label: 'Saraghina의 댄스' , image: './images/41_eight-and-a-half/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70,  storyTime: 1963, kind: 'emphasis', periodId: 'present',                    label: 'Luisa 도착' , image: './images/41_eight-and-a-half/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 88,  storyTime: 1963, kind: 'emphasis', periodId: 'fantasy', eventId: 'dream',label: '하렘 환상' , image: './images/41_eight-and-a-half/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 105, storyTime: 1963, kind: 'emphasis', periodId: 'present', eventId: 'crisis',label: '스크린 테스트, 위기' , image: './images/41_eight-and-a-half/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 120, storyTime: 1963, kind: 'emphasis', periodId: 'present',                    label: '기자회견, 자살 환상' , image: './images/41_eight-and-a-half/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 132, storyTime: 1963, kind: 'emphasis', periodId: 'fantasy',                    label: '카니발 행진' , image: './images/41_eight-and-a-half/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'flashback' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
