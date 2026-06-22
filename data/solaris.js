// 솔라리스 — Memory (행성의 기억 구현 — 죽은 아내 환영)
// TODO: filmTime 정밀 측정 필요.

export const solaris = {
  id: 'solaris',
  title: '솔라리스',
  titleEn: 'Solaris',
  director: '안드레이 타르콥스키',
  directorEn: 'Andrei Tarkovsky',
  year: 1972,
  runtime: 167,
  type: 'memory-collage',
  totalShots: 300,
  poster: './images/83_solaris/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 30,
    note: '지구 출발 + 솔라리스 정거장 1개월.',
  },

  events: [
    { id: 'launch',label: '발사 — 솔라리스',  color: '#1E88E5' },
    { id: 'hari',  label: 'Hari 환영',        color: '#F9A825' },
    { id: 'return',label: '귀환 (또는 환영)', color: '#E53935' },
  ],

  periods: [
    { id: 'earth', label: '지구 — 출발 전',  labelEn: 'EARTH',  shape: 'circle'   },
    { id: 'sta',   label: '솔라리스 정거장', labelEn: 'STATION', shape: 'square'  },
    { id: 'hari',  label: 'Hari 환영기',     labelEn: 'HARI',   shape: 'triangle' },
    { id: 'end',   label: '엔딩 — 섬',       labelEn: 'END',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: -10, kind: 'emphasis', periodId: 'earth',                       label: 'Kris와 아버지 집' , image: './images/83_solaris/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 25,  storyTime: -5,  kind: 'emphasis', periodId: 'earth',                       label: 'Berton의 증언' , image: './images/83_solaris/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 42,  storyTime: -1,  kind: 'emphasis', periodId: 'earth',  eventId: 'launch', label: '발사 준비' , image: './images/83_solaris/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 55,  storyTime: 0,   kind: 'emphasis', periodId: 'sta',                         label: '정거장과 무질서' , image: './images/83_solaris/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 70,  storyTime: 2,   kind: 'emphasis', periodId: 'sta',                         label: 'Snaut과 Sartorius' , image: './images/83_solaris/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 85,  storyTime: 4,   kind: 'emphasis', periodId: 'hari',   eventId: 'hari',   label: 'Hari, 죽은 아내' , image: './images/83_solaris/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 105, storyTime: 7,   kind: 'emphasis', periodId: 'hari',                        label: 'Hari의 자각' , image: './images/83_solaris/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 125, storyTime: 12,  kind: 'emphasis', periodId: 'hari',                        label: 'Hari 자살과 재생' , image: './images/83_solaris/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 145, storyTime: 20,  kind: 'emphasis', periodId: 'sta',                         label: 'Hari 사라짐' , image: './images/83_solaris/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 160, storyTime: 30,  kind: 'emphasis', periodId: 'end',    eventId: 'return', label: '아버지 집, 솔라리스 섬' , image: './images/83_solaris/p10-tmdb.jpg' },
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
