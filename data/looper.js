// 루퍼 — 시간여행 (2074에서 2044 자신에게 송환되는 청부살)
// TODO: filmTime 정밀 측정 필요.

export const looper = {
  id: 'looper',
  title: '루퍼',
  titleEn: 'Looper',
  director: '라이언 존슨',
  directorEn: 'Rian Johnson',
  year: 2012,
  runtime: 119,
  type: 'time-travel',
  totalShots: 1500,
  poster: './images/58_looper/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 2044,
    max: 2074,
    note: '2044 (Joe) ↔ 2074 (Old Joe) 30년 차.',
  },

  events: [
    { id: 'send',  label: '미래에서 송환', color: '#1E88E5' },
    { id: 'close', label: '루프 닫기',    color: '#E53935' },
    { id: 'sac',   label: '희생/자결',    color: '#F9A825' },
  ],

  periods: [
    { id: '2044', label: '2044 — 청년 Joe', labelEn: '2044',  shape: 'circle'   },
    { id: '2074', label: '2074 — Old Joe', labelEn: '2074',  shape: 'triangle' },
    { id: 'farm', label: '농장 — Sara·Cid', labelEn: 'FARM',  shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 2044, kind: 'emphasis', periodId: '2044',                       label: '루퍼의 일과' , image: './images/58_looper/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 2044, kind: 'emphasis', periodId: '2044', eventId: 'send',     label: '시드와 루프 닫기' , image: './images/58_looper/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 2044, kind: 'emphasis', periodId: '2044', eventId: 'close',   label: 'Old Joe의 도주' , image: './images/58_looper/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 2074, kind: 'emphasis', periodId: '2074',                       label: '2074의 아내' , image: './images/58_looper/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45,  storyTime: 2074, kind: 'emphasis', periodId: '2074',                       label: 'Rainmaker와 루프' , image: './images/58_looper/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55,  storyTime: 2044, kind: 'emphasis', periodId: '2044',                       label: '식당의 두 Joe' , image: './images/58_looper/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65,  storyTime: 2044, kind: 'emphasis', periodId: 'farm',                       label: 'Sara·Cid의 농장' , image: './images/58_looper/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 80,  storyTime: 2044, kind: 'emphasis', periodId: 'farm',                       label: 'Cid의 TK 능력' , image: './images/58_looper/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95,  storyTime: 2044, kind: 'emphasis', periodId: 'farm',                       label: 'Old Joe의 진입' , image: './images/58_looper/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 108, storyTime: 2044, kind: 'emphasis', periodId: 'farm', eventId: 'sac',     label: '자살과 루프 차단' , image: './images/58_looper/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 115, storyTime: 2044, kind: 'emphasis', periodId: 'farm',                       label: 'Old Joe 소멸, Cid 생존' , image: './images/58_looper/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
