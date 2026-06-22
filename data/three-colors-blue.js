// 블루 — Lyrical (남편/딸 사망 후 자유 추구)
// TODO: filmTime 정밀 측정 필요.

export const threeColorsBlue = {
  id: 'three-colors-blue',
  title: '블루',
  titleEn: 'Three Colors: Blue',
  director: '크쥐슈토프 키에슬로프스키',
  directorEn: 'Krzysztof Kieślowski',
  year: 1993,
  runtime: 94,
  type: 'flashback',
  totalShots: 600,
  poster: './images/34_three-colors-blue/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 12,
    note: '사고 후 3개월.',
  },

  events: [
    { id: 'crash',  label: '사고',         color: '#E53935' },
    { id: 'mem',    label: '음악 회상',    color: '#1E88E5' },
    { id: 'release',label: '해방',         color: '#F9A825' },
  ],

  periods: [
    { id: 'crash', label: '사고 — 오프닝',     labelEn: 'CRASH',    shape: 'diamond'  },
    { id: 'hosp',  label: '병원 — 슬픔',      labelEn: 'HOSPITAL', shape: 'triangle' },
    { id: 'flee',  label: '도주 — 빈집',      labelEn: 'FLEE',     shape: 'square'   },
    { id: 'fin',   label: '해방 — 음악 완성', labelEn: 'FINAL',    shape: 'circle'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'crash', eventId: 'crash', label: '자동차 사고' , image: './images/34_three-colors-blue/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0.5,kind: 'emphasis', periodId: 'hosp',                     label: '병원에서 깨어남' , image: './images/34_three-colors-blue/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 1,  kind: 'emphasis', periodId: 'hosp',                     label: '집과 처분' , image: './images/34_three-colors-blue/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 2,  kind: 'emphasis', periodId: 'flee',                     label: '파리 익명 아파트' , image: './images/34_three-colors-blue/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40, storyTime: 4,  kind: 'emphasis', periodId: 'flee', eventId: 'mem',    label: '수영장과 음악' , image: './images/34_three-colors-blue/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52, storyTime: 6,  kind: 'emphasis', periodId: 'flee',                     label: 'Lucille과의 만남' , image: './images/34_three-colors-blue/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 64, storyTime: 8,  kind: 'emphasis', periodId: 'flee',                     label: 'Olivier와 미완성 악보' , image: './images/34_three-colors-blue/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 75, storyTime: 9,  kind: 'emphasis', periodId: 'flee',                     label: '남편의 외도, 정부의 임신' , image: './images/34_three-colors-blue/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 85, storyTime: 11, kind: 'emphasis', periodId: 'fin',  eventId: 'release',label: '음악 완성과 합창' , image: './images/34_three-colors-blue/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 92, storyTime: 12, kind: 'emphasis', periodId: 'fin',                     label: 'Julie의 미소, 자유' , image: './images/34_three-colors-blue/p10-tmdb.jpg' },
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
  ],

  omissions: [],
};
