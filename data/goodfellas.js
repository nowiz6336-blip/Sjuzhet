// 좋은 친구들 — Narration + 다중 회상 (1955 ~ 1980)
// TODO: filmTime 정밀 측정 필요.

export const goodfellas = {
  id: 'goodfellas',
  title: '좋은 친구들',
  titleEn: 'Goodfellas',
  director: '마틴 스코세이지',
  directorEn: 'Martin Scorsese',
  year: 1990,
  runtime: 146,
  type: 'flashback',
  totalShots: 1500,
  poster: './images/45_goodfellas/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1955,
    max: 1980,
    note: '25년 마피아 인생 + 1980 패러독스 편집.',
  },

  events: [
    { id: 'narr',  label: 'Voice-over (Henry/Karen)', color: '#1E88E5' },
    { id: 'kill',  label: '살해/사건',           color: '#E53935' },
    { id: 'heist', label: '강도 (Lufthansa)',    color: '#F9A825' },
  ],

  periods: [
    { id: 'rise',  label: '입문 — 1955~1963',  labelEn: 'RISE',    shape: 'circle'   },
    { id: 'glory', label: '전성기 — 1963~1978', labelEn: 'GLORY',  shape: 'square'   },
    { id: 'heist', label: 'Lufthansa — 1978',  labelEn: 'HEIST',  shape: 'diamond'  },
    { id: 'fall',  label: '몰락 — 1978~1980',  labelEn: 'FALL',    shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1970, kind: 'emphasis', periodId: 'glory', eventId: 'kill',  label: 'Billy Batts 시신' , image: './images/45_goodfellas/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 1955, kind: 'emphasis', periodId: 'rise',  eventId: 'narr', label: '어린 시절의 동경' , image: './images/45_goodfellas/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 1963, kind: 'emphasis', periodId: 'rise',                    label: 'Karen과 결혼' , image: './images/45_goodfellas/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1965, kind: 'emphasis', periodId: 'glory',                   label: '클럽 옆문 입장' , image: './images/45_goodfellas/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50,  storyTime: 1970, kind: 'emphasis', periodId: 'glory', eventId: 'kill', label: 'Spider 사살' , image: './images/45_goodfellas/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65,  storyTime: 1970, kind: 'emphasis', periodId: 'glory', eventId: 'kill', label: 'Billy Batts 사망' , image: './images/45_goodfellas/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 82,  storyTime: 1978, kind: 'emphasis', periodId: 'heist', eventId: 'heist', label: 'Lufthansa 강도' , image: './images/45_goodfellas/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 95,  storyTime: 1979, kind: 'emphasis', periodId: 'heist',                   label: '가담자 살해' , image: './images/45_goodfellas/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 110, storyTime: 1980, kind: 'emphasis', periodId: 'fall',                    label: 'Tommy 처형' , image: './images/45_goodfellas/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 122, storyTime: 1980, kind: 'emphasis', periodId: 'fall',                    label: '헬리콥터 편집증' , image: './images/45_goodfellas/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 135, storyTime: 1980, kind: 'emphasis', periodId: 'fall',                    label: '체포와 증인 보호' , image: './images/45_goodfellas/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 144, storyTime: 1981, kind: 'emphasis', periodId: 'fall',  eventId: 'narr',  label: '평범한 사람' , image: './images/45_goodfellas/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
