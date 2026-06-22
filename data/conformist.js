// 순응자 — Flashback (파시스트 암살 임무 + 어린 시절 트라우마)
// TODO: filmTime 정밀 측정 필요.

export const conformist = {
  id: 'conformist',
  title: '순응자',
  titleEn: 'The Conformist',
  director: '베르나르도 베르톨루치',
  directorEn: 'Bernardo Bertolucci',
  year: 1970,
  runtime: 113,
  type: 'flashback',
  totalShots: 1000,
  poster: './images/43_conformist/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1917,
    max: 1943,
    note: '1938 임무 + 1917 어린시절 + 1943 전후.',
  },

  events: [
    { id: 'trauma',label: '어린 시절 살해',  color: '#E53935' },
    { id: 'mar',   label: '결혼',           color: '#F9A825' },
    { id: 'kill',  label: '암살 임무',      color: '#1E88E5' },
  ],

  periods: [
    { id: 'car',   label: '1938 — 자동차 추격',  labelEn: 'CAR 1938',  shape: 'diamond'  },
    { id: 'past',  label: '1917 — 어린 시절',    labelEn: 'PAST 1917', shape: 'triangle' },
    { id: 'paris', label: '1938 — 파리',         labelEn: 'PARIS 1938',shape: 'circle'   },
    { id: 'post',  label: '1943 — 전후',         labelEn: 'POST 1943', shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1938, kind: 'emphasis', periodId: 'car',  eventId: 'kill',   label: '호텔의 새벽 출발' , image: './images/43_conformist/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1917, kind: 'emphasis', periodId: 'past', eventId: 'trauma',label: 'Lino의 차' , image: './images/43_conformist/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 1917, kind: 'emphasis', periodId: 'past', eventId: 'trauma',label: 'Lino 사살' , image: './images/43_conformist/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1938, kind: 'emphasis', periodId: 'paris',                    label: '결혼식과 만찬' , image: './images/43_conformist/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52,  storyTime: 1938, kind: 'emphasis', periodId: 'paris',                    label: '신혼여행, 위장 임무' , image: './images/43_conformist/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65,  storyTime: 1938, kind: 'emphasis', periodId: 'paris',                    label: 'Quadri 부부와 재회' , image: './images/43_conformist/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78,  storyTime: 1938, kind: 'emphasis', periodId: 'paris', eventId: 'mar',  label: 'Anna와의 끌림' , image: './images/43_conformist/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 90,  storyTime: 1938, kind: 'emphasis', periodId: 'car',  eventId: 'kill',  label: '숲속, Quadri와 Anna 살해' , image: './images/43_conformist/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 1943, kind: 'emphasis', periodId: 'post',                     label: '무솔리니 몰락, Lino 발견' , image: './images/43_conformist/p9-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'jump' },
  ],

  omissions: [],
};
