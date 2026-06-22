// 파이트 클럽 — Unreliable narrator (Tyler = 화자의 분열된 자아)
// TODO: filmTime 정밀 측정 필요.

export const fightClub = {
  id: 'fight-club',
  title: '파이트 클럽',
  titleEn: 'Fight Club',
  director: '데이비드 핀처',
  directorEn: 'David Fincher',
  year: 1999,
  runtime: 139,
  type: 'unreliable-narrator',
  totalShots: 1700,
  poster: './images/76_fight-club/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 12,
    note: '1년 + 마지막 Tyler = 화자 폭로.',
  },

  events: [
    { id: 'meet',  label: 'Tyler 만남',      color: '#1E88E5' },
    { id: 'club',  label: 'Fight Club 결성', color: '#F9A825' },
    { id: 'rev',   label: '정체 폭로',       color: '#E53935' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 입에 총',  labelEn: 'OPEN',    shape: 'diamond'  },
    { id: 'insom', label: '불면 — 지원그룹',   labelEn: 'INSOM',   shape: 'circle'   },
    { id: 'club',  label: 'Fight Club',      labelEn: 'CLUB',    shape: 'square'   },
    { id: 'mayhem',label: 'Mayhem 프로젝트',  labelEn: 'MAYHEM',  shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 12, kind: 'emphasis', periodId: 'open',                       label: '입에 겨눈 총' , image: './images/76_fight-club/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'insom',                      label: 'IKEA와 불면' , image: './images/76_fight-club/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 1,  kind: 'emphasis', periodId: 'insom',                      label: '지원그룹, Marla 등장' , image: './images/76_fight-club/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 30, storyTime: 3,  kind: 'emphasis', periodId: 'insom', eventId: 'meet', label: '비행기, Tyler와의 만남' , image: './images/76_fight-club/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42, storyTime: 4,  kind: 'emphasis', periodId: 'club',  eventId: 'club',  label: '집 폭발' , image: './images/76_fight-club/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55, storyTime: 5,  kind: 'emphasis', periodId: 'club',                      label: 'Fight Club 결성' , image: './images/76_fight-club/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 70, storyTime: 7,  kind: 'emphasis', periodId: 'club',                      label: 'Marla와 Tyler의 잠자리' , image: './images/76_fight-club/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 8,  kind: 'emphasis', periodId: 'mayhem',                    label: 'Project Mayhem' , image: './images/76_fight-club/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 10,kind: 'emphasis', periodId: 'mayhem',                    label: 'Bob 사망' , image: './images/76_fight-club/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 115, storyTime: 11,kind: 'emphasis', periodId: 'mayhem', eventId: 'rev', label: 'Tyler = 화자' , image: './images/76_fight-club/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 125, storyTime: 12,kind: 'emphasis', periodId: 'open',                       label: '자기 머리에 발사' , image: './images/76_fight-club/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 135, storyTime: 12,kind: 'emphasis', periodId: 'open',                       label: 'Marla와 빌딩 붕괴' , image: './images/76_fight-club/p12-tmdb.jpg' },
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
