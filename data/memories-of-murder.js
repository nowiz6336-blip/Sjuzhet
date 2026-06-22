// 살인의 추억 — Episodic (화성 연쇄살인 수사, 5년)
// TODO: filmTime 정밀 측정 필요.

export const memoriesOfMurder = {
  id: 'memories-of-murder',
  title: '살인의 추억',
  titleEn: 'Memories of Murder',
  director: '봉준호',
  directorEn: 'Bong Joon-ho',
  year: 2003,
  runtime: 132,
  type: 'multiple-timeline',
  totalShots: 1700,
  poster: './images/84_memories-of-murder/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1986,
    max: 2003,
    note: '1986~1991 화성 사건 + 2003 에필로그.',
  },

  events: [
    { id: 'kill',  label: '연쇄살인',     color: '#E53935' },
    { id: 'sus',   label: '용의자 체포',   color: '#1E88E5' },
    { id: 'end',   label: '미해결 — 2003', color: '#F9A825' },
  ],

  periods: [
    { id: 'open',  label: '1986 — 첫 시신',    labelEn: 'OPEN',    shape: 'circle'   },
    { id: 'invest',label: '수사 — 박두만',     labelEn: 'INVEST',  shape: 'square'   },
    { id: 'seoul', label: '서태윤 합류',       labelEn: 'SEOUL',   shape: 'triangle' },
    { id: 'last',  label: '마지막 사건',       labelEn: 'LAST',    shape: 'diamond'  },
    { id: 'epi',   label: '2003 — 에필로그',  labelEn: 'EPIL',    shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 1986, kind: 'emphasis', periodId: 'open', eventId: 'kill', label: '농수로의 시신' , image: './images/84_memories-of-murder/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 1986, kind: 'emphasis', periodId: 'invest',                  label: '박두만, 폭력 수사' , image: './images/84_memories-of-murder/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 1986, kind: 'emphasis', periodId: 'invest',eventId: 'sus', label: '백광호 자백 강요' , image: './images/84_memories-of-murder/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38, storyTime: 1986, kind: 'emphasis', periodId: 'seoul',                   label: '서태윤 합류' , image: './images/84_memories-of-murder/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52, storyTime: 1986, kind: 'emphasis', periodId: 'seoul',                   label: '검문과 용의자 놓침' , image: './images/84_memories-of-murder/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65, storyTime: 1987, kind: 'emphasis', periodId: 'invest',eventId: 'kill', label: '비 오는 밤의 살인' , image: './images/84_memories-of-murder/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 80, storyTime: 1987, kind: 'emphasis', periodId: 'invest',                  label: '라디오 노래 패턴' , image: './images/84_memories-of-murder/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 92, storyTime: 1988, kind: 'emphasis', periodId: 'last',                    label: '여중생 시신' , image: './images/84_memories-of-murder/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 1988, kind: 'emphasis', periodId: 'last', eventId: 'sus',  label: '박현규 용의자' , image: './images/84_memories-of-murder/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 115, storyTime: 1988, kind: 'emphasis', periodId: 'last',                   label: 'DNA 무관 결과' , image: './images/84_memories-of-murder/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 125, storyTime: 1988, kind: 'emphasis', periodId: 'last',                   label: '터널, 밥은 먹고 다니냐' , image: './images/84_memories-of-murder/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 130, storyTime: 2003, kind: 'emphasis', periodId: 'epi',  eventId: 'end', label: '농수로, 카메라 응시' , image: './images/84_memories-of-murder/p12-tmdb.jpg' },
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
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'jump' },
  ],

  omissions: [],
};
