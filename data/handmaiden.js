// 아가씨 — Three-part retelling (3부 구조, 각자 다른 진실)
// TODO: filmTime 정밀 측정 필요.

export const handmaiden = {
  id: 'handmaiden',
  title: '아가씨',
  titleEn: 'The Handmaiden',
  director: '박찬욱',
  directorEn: 'Park Chan-wook',
  year: 2016,
  runtime: 145,
  type: 'multiple-timeline',
  totalShots: 1500,
  poster: './images/92_handmaiden/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 6,
    note: '6개월 + 동일 사건 2회 시점 재구성.',
  },

  events: [
    { id: 'plot',  label: '계략',         color: '#1E88E5' },
    { id: 'flip',  label: '반전 — 진실 폭로', color: '#F9A825' },
    { id: 'kill',  label: '복수',         color: '#E53935' },
  ],

  periods: [
    { id: 'p1',   label: 'Part 1 — 숙희 시점',  labelEn: 'PART 1', shape: 'circle', image: './images/92_handmaiden/p1-tmdb.jpg' },
    { id: 'p2',   label: 'Part 2 — 히데코 시점', labelEn: 'PART 2', shape: 'square', image: './images/92_handmaiden/p2-tmdb.jpg' },
    { id: 'p3',   label: 'Part 3 — 함께 도주',  labelEn: 'PART 3', shape: 'triangle', image: './images/92_handmaiden/p3-tmdb.jpg' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'p1',  eventId: 'plot', label: '백작의 의뢰', image: './images/92_handmaiden/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15, storyTime: 0.5,kind: 'emphasis', periodId: 'p1',                    label: '저택과 히데코', image: './images/92_handmaiden/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 30, storyTime: 1,  kind: 'emphasis', periodId: 'p1',                    label: '두 여자의 밀착', image: './images/92_handmaiden/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 45, storyTime: 1.5,kind: 'emphasis', periodId: 'p1',                    label: '백작과 위장 결혼', image: './images/92_handmaiden/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 58, storyTime: 2,  kind: 'emphasis', periodId: 'p1',  eventId: 'flip', label: '숙희의 정신병원 입원', image: './images/92_handmaiden/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70, storyTime: 0,  kind: 'emphasis', periodId: 'p2',                    label: '히데코의 어린 시절', image: './images/92_handmaiden/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85, storyTime: 1,  kind: 'emphasis', periodId: 'p2',                    label: '백작과의 사전 음모', image: './images/92_handmaiden/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 1.5,kind: 'emphasis', periodId: 'p2', eventId: 'flip', label: '두 여자의 사랑', image: './images/92_handmaiden/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 2, kind: 'emphasis', periodId: 'p2',                    label: '합심과 백작 기만', image: './images/92_handmaiden/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 128, storyTime: 3, kind: 'emphasis', periodId: 'p3',                    label: '일본 도주', image: './images/92_handmaiden/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 138, storyTime: 5, kind: 'emphasis', periodId: 'p3',  eventId: 'kill', label: '두 여자의 자유, 백작의 처형', image: './images/92_handmaiden/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'flashback' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
