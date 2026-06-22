// 나비효과 — 시간여행 (일기로 과거 변경, 매번 결과 악화)
// TODO: filmTime 정밀 측정 필요.

export const butterflyEffect = {
  id: 'butterfly-effect',
  title: '나비효과',
  titleEn: 'The Butterfly Effect',
  director: '에릭 브레스',
  directorEn: 'Eric Bress',
  year: 2004,
  runtime: 113,
  type: 'time-travel',
  totalShots: 1300,
  poster: './images/66_butterfly-effect/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1989,
    max: 2003,
    note: '아동/청소년/성인 + 다중 분기.',
  },

  events: [
    { id: 'jump',   label: '일기 시간여행',  color: '#1E88E5' },
    { id: 'reset',  label: 'timeline 재설정', color: '#E53935' },
    { id: 'sac',    label: '최종 희생',     color: '#F9A825' },
  ],

  periods: [
    { id: 'kid',    label: '아동기 — blackout',  labelEn: 'CHILD',     shape: 'circle'   },
    { id: 'teen',   label: '청소년 — 트라우마',  labelEn: 'TEEN',      shape: 'square'   },
    { id: 'adult',  label: '성인 — 일기 발견',   labelEn: 'ADULT',     shape: 'triangle' },
    { id: 'alt',    label: '대체 timeline',      labelEn: 'ALTERNATE', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 2002, kind: 'emphasis', periodId: 'adult', eventId: 'jump',   label: '병원 도주' , image: './images/66_butterfly-effect/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 1989, kind: 'emphasis', periodId: 'kid',                       label: '7세, blackout과 칼' , image: './images/66_butterfly-effect/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: 1996, kind: 'emphasis', periodId: 'teen',                      label: '13세, 지하실 사건' , image: './images/66_butterfly-effect/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28,  storyTime: 1998, kind: 'emphasis', periodId: 'teen',                      label: '15세, 폭발 사건' , image: './images/66_butterfly-effect/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40,  storyTime: 2003, kind: 'emphasis', periodId: 'adult',                     label: '일기의 발견' , image: './images/66_butterfly-effect/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52,  storyTime: 1996, kind: 'emphasis', periodId: 'alt',  eventId: 'reset',  label: 'Reset 1, 지하실 개입' , image: './images/66_butterfly-effect/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65,  storyTime: 1996, kind: 'emphasis', periodId: 'alt',                       label: 'Alt 1, 마비된 자신' , image: './images/66_butterfly-effect/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 78,  storyTime: 1998, kind: 'emphasis', periodId: 'alt',  eventId: 'reset',  label: 'Reset 2, Kayleigh 사망' , image: './images/66_butterfly-effect/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 90,  storyTime: 2003, kind: 'emphasis', periodId: 'alt',                       label: 'Alt 2, 정신병원' , image: './images/66_butterfly-effect/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 100, storyTime: 1989, kind: 'emphasis', periodId: 'kid',  eventId: 'reset',  label: 'Reset Final, 7세에게 경고' , image: './images/66_butterfly-effect/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 110, storyTime: 2003, kind: 'emphasis', periodId: 'adult', eventId: 'sac',   label: '엇갈린 인생' , image: './images/66_butterfly-effect/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
