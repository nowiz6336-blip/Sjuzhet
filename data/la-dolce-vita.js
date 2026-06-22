// 달콤한 인생 — Episodic (7개 밤, 로마 기자 마르첼로)
// TODO: filmTime 정밀 측정 필요.

export const laDolceVita = {
  id: 'la-dolce-vita',
  title: '달콤한 인생',
  titleEn: 'La Dolce Vita',
  director: '페데리코 펠리니',
  directorEn: 'Federico Fellini',
  year: 1960,
  runtime: 174,
  type: 'multiple-timeline',
  totalShots: 1100,
  poster: './images/81_la-dolce-vita/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 8,
    note: '7개 밤 + 새벽 에피소드 구조.',
  },

  events: [
    { id: 'open',  label: '오프닝 — 헬기 예수상', color: '#F9A825' },
    { id: 'night', label: '밤 에피소드',          color: '#1E88E5' },
    { id: 'fish',  label: '해변 괴물 (엔딩)',     color: '#E53935' },
  ],

  periods: [
    { id: 'chr',   label: '예수 — 오프닝',     labelEn: 'CHRIST',  shape: 'diamond'  },
    { id: 'sylv',  label: 'Sylvia 밤',         labelEn: 'SYLVIA',  shape: 'circle'   },
    { id: 'mir',   label: '기적 보도',         labelEn: 'MIRACLE', shape: 'square'   },
    { id: 'father',label: '아버지 방문',       labelEn: 'FATHER',  shape: 'triangle' },
    { id: 'orgy',  label: '오르지 — 새벽',     labelEn: 'ORGY',    shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'chr',  eventId: 'open',  label: '헬기와 예수상' , image: './images/81_la-dolce-vita/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 18,  storyTime: 1,  kind: 'emphasis', periodId: 'sylv',                     label: 'Sylvia의 도착' , image: './images/81_la-dolce-vita/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 32,  storyTime: 1,  kind: 'emphasis', periodId: 'sylv', eventId: 'night', label: 'Trevi 분수' , image: './images/81_la-dolce-vita/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 50,  storyTime: 2,  kind: 'emphasis', periodId: 'mir',                      label: '거짓 기적과 두 아이' , image: './images/81_la-dolce-vita/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 70,  storyTime: 3,  kind: 'emphasis', periodId: 'mir',                      label: '미디어와 폭우' , image: './images/81_la-dolce-vita/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 88,  storyTime: 4,  kind: 'emphasis', periodId: 'father',                   label: 'Steiner의 가족' , image: './images/81_la-dolce-vita/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 102, storyTime: 5,  kind: 'emphasis', periodId: 'father',                   label: '아버지와 클럽' , image: './images/81_la-dolce-vita/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 118, storyTime: 6,  kind: 'emphasis', periodId: 'father',                   label: '귀족의 성' , image: './images/81_la-dolce-vita/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 135, storyTime: 7,  kind: 'emphasis', periodId: 'father',                   label: 'Steiner의 살해와 자살' , image: './images/81_la-dolce-vita/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 155, storyTime: 8,  kind: 'emphasis', periodId: 'orgy', eventId: 'night', label: '오르지와 새벽' , image: './images/81_la-dolce-vita/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 170, storyTime: 8,  kind: 'emphasis', periodId: 'orgy', eventId: 'fish', label: '해변의 물고기 시신' , image: './images/81_la-dolce-vita/p11-tmdb.jpg' },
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
  ],

  omissions: [],
};
