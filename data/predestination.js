// 프리데스티네이션 — 시간루프 (자기 자신과 만나는 폐쇄 고리)
// TODO: filmTime 정밀 측정 필요.

export const predestination = {
  id: 'predestination',
  title: '프리데스티네이션',
  titleEn: 'Predestination',
  director: '스피어리그 형제',
  directorEn: 'The Spierig Brothers',
  year: 2014,
  runtime: 97,
  type: 'time-loop',
  totalShots: 1100,
  poster: './images/60_predestination/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1945,
    max: 1992,
    note: '1945~1992 폐쇄 고리. 자기 자신의 부모이자 자식.',
  },

  events: [
    { id: 'birth', label: '출생/입양',     color: '#F9A825' },
    { id: 'jump',  label: '시간 점프',     color: '#1E88E5' },
    { id: 'reveal',label: '정체 폭로',     color: '#E53935' },
  ],

  periods: [
    { id: 'bar',   label: '바 (프레임)',          labelEn: 'BAR',     shape: 'circle'   },
    { id: 'jane',  label: 'Jane — 어린 시절',     labelEn: 'JANE',    shape: 'triangle' },
    { id: 'john',  label: 'John — 성전환 후',     labelEn: 'JOHN',    shape: 'square'   },
    { id: 'agent', label: '요원 — 시간경찰',      labelEn: 'AGENT',   shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 1970, kind: 'emphasis', periodId: 'bar',                         label: '바텐더와 John' , image: './images/60_predestination/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 1945, kind: 'emphasis', periodId: 'jane', eventId: 'birth',     label: 'Jane의 입양' , image: './images/60_predestination/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1963, kind: 'emphasis', periodId: 'jane',                        label: '우주 탐사대 시험' , image: './images/60_predestination/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32, storyTime: 1964, kind: 'emphasis', periodId: 'jane',                        label: '미스터리 남자와 임신' , image: './images/60_predestination/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42, storyTime: 1964, kind: 'emphasis', periodId: 'jane', eventId: 'birth',     label: '딸 출산과 납치' , image: './images/60_predestination/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 50, storyTime: 1965, kind: 'emphasis', periodId: 'john', eventId: 'reveal',   label: 'John으로 성전환' , image: './images/60_predestination/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 60, storyTime: 1970, kind: 'emphasis', periodId: 'bar',                         label: '미래의 자기 자신' , image: './images/60_predestination/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 70, storyTime: 1964, kind: 'emphasis', periodId: 'agent', eventId: 'jump',     label: 'Jane을 임신시킴' , image: './images/60_predestination/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 80, storyTime: 1945, kind: 'emphasis', periodId: 'agent', eventId: 'jump',     label: '딸을 고아원에' , image: './images/60_predestination/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88, storyTime: 1992, kind: 'emphasis', periodId: 'agent', eventId: 'reveal',   label: 'Fizzle 폭탄범의 정체' , image: './images/60_predestination/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 95, storyTime: 1992, kind: 'emphasis', periodId: 'agent',                       label: '거울 속 자신' , image: './images/60_predestination/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'flashback' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
