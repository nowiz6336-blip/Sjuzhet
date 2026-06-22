// 저수지의 개들 — Fragmented (강도 전/도주 후 + 각자 회상)
// TODO: filmTime 정밀 측정 필요.

export const reservoirDogs = {
  id: 'reservoir-dogs',
  title: '저수지의 개들',
  titleEn: 'Reservoir Dogs',
  director: '쿠엔틴 타란티노',
  directorEn: 'Quentin Tarantino',
  year: 1992,
  runtime: 99,
  type: 'memory-collage',
  totalShots: 700,
  poster: './images/97_reservoir-dogs/poster.jpg',

  storyTime: {
    unit: 'day',
    min: -7,
    max: 0,
    note: '7일 + 강도 장면 생략.',
  },

  events: [
    { id: 'meet',  label: '식당 회식 (시작)',  color: '#1E88E5' },
    { id: 'heist', label: '강도 (실패, 생략)',  color: '#F9A825' },
    { id: 'kill',  label: '학살 (창고)',       color: '#E53935' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 식당',     labelEn: 'OPEN',     shape: 'circle'   },
    { id: 'pre',   label: '준비 — 회상',       labelEn: 'PREP',     shape: 'square'   },
    { id: 'house', label: '창고 — 도주 후',    labelEn: 'WAREHOUSE',shape: 'triangle' },
    { id: 'rev',   label: '미스터 오렌지 폭로', labelEn: 'REVEAL',   shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: -7, kind: 'emphasis', periodId: 'open', eventId: 'meet',  label: '식당 회식과 팁 논쟁' , image: './images/97_reservoir-dogs/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'house',                    label: '화이트와 오렌지의 차' , image: './images/97_reservoir-dogs/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 0,  kind: 'emphasis', periodId: 'house',                    label: '오렌지의 부상' , image: './images/97_reservoir-dogs/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 0.1,kind: 'emphasis', periodId: 'house',                    label: '핑크 도착과 내통자 의심' , image: './images/97_reservoir-dogs/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40, storyTime: -3, kind: 'emphasis', periodId: 'pre',                       label: '블론드의 모집' , image: './images/97_reservoir-dogs/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52, storyTime: 0.2,kind: 'emphasis', periodId: 'house', eventId: 'kill',  label: '경찰 고문과 귀 자름' , image: './images/97_reservoir-dogs/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65, storyTime: -1, kind: 'emphasis', periodId: 'pre',  eventId: 'meet',  label: '오렌지의 위장 연습' , image: './images/97_reservoir-dogs/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 78, storyTime: 0.3,kind: 'emphasis', periodId: 'house', eventId: 'kill', label: '핑크 도주' , image: './images/97_reservoir-dogs/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 90, storyTime: 0.4,kind: 'emphasis', periodId: 'rev',  eventId: 'kill', label: '오렌지의 자백' , image: './images/97_reservoir-dogs/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 96, storyTime: 0.5,kind: 'emphasis', periodId: 'rev',                      label: '스탠드오프와 전원 사망' , image: './images/97_reservoir-dogs/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'flashback' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'flashback' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
