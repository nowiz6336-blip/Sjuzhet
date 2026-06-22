// 시 — Linear (할머니의 시 수업 + 손자 사건)
// TODO: filmTime 정밀 측정 필요.

export const poetry = {
  id: 'poetry',
  title: '시',
  titleEn: 'Poetry',
  director: '이창동',
  directorEn: 'Lee Chang-dong',
  year: 2010,
  runtime: 139,
  type: 'linear',
  totalShots: 700,
  poster: './images/88_poetry/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 3,
    note: '시 수업 1개월 + 사건 처리.',
  },

  events: [
    { id: 'poem',  label: '시 수업',         color: '#1E88E5' },
    { id: 'rev',   label: '손자의 죄 폭로',   color: '#E53935' },
    { id: 'poem-fin', label: '시 완성',     color: '#F9A825' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 학생 시신', labelEn: 'OPEN',    shape: 'circle'   },
    { id: 'class', label: '시 수업',           labelEn: 'CLASS',   shape: 'square'   },
    { id: 'family',label: '가족 — 손자',       labelEn: 'FAMILY',  shape: 'triangle' },
    { id: 'rev',   label: '진실',             labelEn: 'REVEAL',  shape: 'diamond'  },
    { id: 'end',   label: '시 — 엔딩',        labelEn: 'POEM',    shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'open',                      label: '강가의 시신' , image: './images/88_poetry/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 0.5,kind: 'emphasis', periodId: 'class', eventId: 'poem', label: '시 수업' , image: './images/88_poetry/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 0.7,kind: 'emphasis', periodId: 'family',                    label: '욱의 일상' , image: './images/88_poetry/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38, storyTime: 0.8,kind: 'emphasis', periodId: 'family',                    label: '노인의 욕망' , image: './images/88_poetry/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52, storyTime: 1,  kind: 'emphasis', periodId: 'rev',  eventId: 'rev',  label: '아버지들의 회의' , image: './images/88_poetry/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65, storyTime: 1.2,kind: 'emphasis', periodId: 'rev',                       label: '미자가 짊어진 진실' , image: './images/88_poetry/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 80, storyTime: 1.5,kind: 'emphasis', periodId: 'family',                    label: '돈과 굴복' , image: './images/88_poetry/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 95, storyTime: 2,  kind: 'emphasis', periodId: 'family',                    label: '말 없는 방문' , image: './images/88_poetry/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 110, storyTime: 2.5,kind: 'emphasis', periodId: 'end',  eventId: 'poem-fin', label: '욱의 체포' , image: './images/88_poetry/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 125, storyTime: 3,  kind: 'emphasis', periodId: 'end',  eventId: 'poem-fin', label: '미자의 시, 학생의 목소리' , image: './images/88_poetry/p10-tmdb.jpg' },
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
