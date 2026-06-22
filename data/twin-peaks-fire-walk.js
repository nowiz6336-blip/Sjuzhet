// 트윈 픽스: 파이어 워크 위드 미 — Prequel + Laura 최후 7일
// TODO: filmTime 정밀 측정 필요.

export const twinPeaksFireWalk = {
  id: 'twin-peaks-fire-walk',
  title: '트윈 픽스: 파이어 워크 위드 미',
  titleEn: 'Twin Peaks: Fire Walk with Me',
  director: '데이비드 린치',
  directorEn: 'David Lynch',
  year: 1992,
  runtime: 134,
  type: 'flashback',
  totalShots: 1300,
  poster: './images/72_twin-peaks-fire-walk/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 7,
    note: 'Laura D-7 + Deer Meadow 1년 전.',
  },

  events: [
    { id: 'kill',  label: '실종/살해',       color: '#E53935' },
    { id: 'bob',   label: 'BOB 환영',       color: '#1E88E5' },
    { id: 'red',   label: 'Red Room',      color: '#F9A825' },
  ],

  periods: [
    { id: 'deer',  label: 'Deer Meadow — 1년 전', labelEn: 'DEER',    shape: 'triangle' },
    { id: 'tp',    label: 'Twin Peaks — 7일 전',  labelEn: 'TWIN',    shape: 'circle'   },
    { id: 'last',  label: '마지막 밤',           labelEn: 'LAST',    shape: 'square'   },
    { id: 'red',   label: 'Red Room',            labelEn: 'RED',     shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: -365, kind: 'emphasis', periodId: 'deer', eventId: 'kill', label: 'Teresa Banks 시신' , image: './images/72_twin-peaks-fire-walk/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 18,  storyTime: -360, kind: 'emphasis', periodId: 'deer',                    label: 'FBI 수사' , image: './images/72_twin-peaks-fire-walk/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 30,  storyTime: -355, kind: 'emphasis', periodId: 'deer',                    label: 'Desmond와 트레일러파크' , image: './images/72_twin-peaks-fire-walk/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 42,  storyTime: 0,    kind: 'emphasis', periodId: 'tp',                       label: 'Laura의 학교 일상' , image: './images/72_twin-peaks-fire-walk/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 1,    kind: 'emphasis', periodId: 'tp',                       label: '약물, Bobby와 James' , image: './images/72_twin-peaks-fire-walk/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 68,  storyTime: 3,    kind: 'emphasis', periodId: 'tp',  eventId: 'bob',    label: 'BOB 환영' , image: './images/72_twin-peaks-fire-walk/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 82,  storyTime: 5,    kind: 'emphasis', periodId: 'tp',                       label: 'Donna와 클럽, Jacques' , image: './images/72_twin-peaks-fire-walk/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 95,  storyTime: 6,    kind: 'emphasis', periodId: 'last',                     label: '폐쇄된 일기 페이지' , image: './images/72_twin-peaks-fire-walk/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 110, storyTime: 7,    kind: 'emphasis', periodId: 'last', eventId: 'kill', label: '통나무집 살해' , image: './images/72_twin-peaks-fire-walk/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 125, storyTime: 7,    kind: 'emphasis', periodId: 'red',  eventId: 'red',  label: 'Red Room의 천사' , image: './images/72_twin-peaks-fire-walk/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
