// 페르소나 — 정체성 융합 (두 여자, 점차 하나로)
// TODO: filmTime 정밀 측정 필요.

export const persona = {
  id: 'persona',
  title: '페르소나',
  titleEn: 'Persona',
  director: '잉마르 베리만',
  directorEn: 'Ingmar Bergman',
  year: 1966,
  runtime: 83,
  type: 'unreliable-narrator',
  totalShots: 500,
  poster: './images/42_persona/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 30,
    note: '병원 → 별장 1개월.',
  },

  events: [
    { id: 'mute',  label: 'Elisabet 침묵',  color: '#1E88E5' },
    { id: 'tell',  label: 'Alma 고백',     color: '#F9A825' },
    { id: 'merge', label: '얼굴 융합',     color: '#E53935' },
  ],

  periods: [
    { id: 'meta',  label: '메타 — 필름 자체', labelEn: 'META',     shape: 'diamond'  },
    { id: 'hosp',  label: '병원',           labelEn: 'HOSPITAL', shape: 'circle'   },
    { id: 'beach', label: '별장 — 해변',     labelEn: 'BEACH',    shape: 'square'   },
    { id: 'merge', label: '융합',           labelEn: 'MERGE',    shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'meta',                       label: '영사기와 소년' , image: './images/42_persona/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 1,  kind: 'emphasis', periodId: 'hosp',  eventId: 'mute',   label: '무대 위의 침묵' , image: './images/42_persona/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 3,  kind: 'emphasis', periodId: 'hosp',                       label: '간호사 Alma' , image: './images/42_persona/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 7,  kind: 'emphasis', periodId: 'beach',                      label: '별장의 휴양' , image: './images/42_persona/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 38, storyTime: 12, kind: 'emphasis', periodId: 'beach', eventId: 'tell',   label: '해변의 고백' , image: './images/42_persona/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 50, storyTime: 18, kind: 'emphasis', periodId: 'beach',                      label: '편지와 비웃음' , image: './images/42_persona/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 62, storyTime: 24, kind: 'emphasis', periodId: 'merge', eventId: 'merge',  label: '얼굴의 이중노출' , image: './images/42_persona/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 72, storyTime: 28, kind: 'emphasis', periodId: 'merge',                      label: '아이 이야기의 반복' , image: './images/42_persona/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 80, storyTime: 30, kind: 'emphasis', periodId: 'meta',                       label: '필름의 끊김' , image: './images/42_persona/p9-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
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
