// 인터스텔라 — 상대론적 시간 (블랙홀 근처 시간팽창, 차원 너머 메시지)
// TODO: filmTime 정밀 측정 필요.

export const interstellar = {
  id: 'interstellar',
  title: '인터스텔라',
  titleEn: 'Interstellar',
  director: '크리스토퍼 놀란',
  directorEn: 'Christopher Nolan',
  year: 2014,
  runtime: 169,
  type: 'time-travel',
  totalShots: 1900,
  poster: './images/68_interstellar/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 2067,
    max: 2156,
    note: '지구 시간 vs 우주 시간 + 행성별 격차.',
  },

  events: [
    { id: 'launch', label: '발사 / 출발',     color: '#1E88E5' },
    { id: 'dilate', label: '시간 팽창 사건',  color: '#E53935' },
    { id: 'message',label: '차원 너머 메시지', color: '#F9A825' },
  ],

  periods: [
    { id: 'earth',  label: '지구 — 농장',      labelEn: 'EARTH',   shape: 'circle'   },
    { id: 'launch', label: '발사 — Endurance', labelEn: 'LAUNCH',  shape: 'square'   },
    { id: 'planets',label: '행성 탐사',       labelEn: 'PLANETS', shape: 'triangle' },
    { id: 'tess',   label: 'Tesseract',       labelEn: 'TESS',    shape: 'diamond'  },
    { id: 'reunion',label: '재회',            labelEn: 'REUNION', shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 2067, kind: 'emphasis', periodId: 'earth',                          label: '농장과 먼지 폭풍', image: './images/68_interstellar/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 2067, kind: 'emphasis', periodId: 'earth', eventId: 'message',     label: '책장의 중력 메시지', image: './images/68_interstellar/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28,  storyTime: 2067, kind: 'emphasis', periodId: 'earth',                          label: 'NASA의 좌표', image: './images/68_interstellar/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40,  storyTime: 2067, kind: 'emphasis', periodId: 'launch', eventId: 'launch',     label: '발사와 Murph와의 작별', image: './images/68_interstellar/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 2069, kind: 'emphasis', periodId: 'launch',                         label: '웜홀의 통과', image: './images/68_interstellar/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70,  storyTime: 2069, kind: 'emphasis', periodId: 'planets', eventId: 'dilate',    label: 'Miller 행성의 시간 팽창', image: './images/68_interstellar/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85,  storyTime: 2092, kind: 'emphasis', periodId: 'planets',                        label: '23년의 손실', image: './images/68_interstellar/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 2092, kind: 'emphasis', periodId: 'planets',                        label: 'Mann 행성의 거짓', image: './images/68_interstellar/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 2092, kind: 'emphasis', periodId: 'planets',                        label: 'Mann의 배신과 도킹 사고', image: './images/68_interstellar/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 130, storyTime: 2092, kind: 'emphasis', periodId: 'tess', eventId: 'dilate',       label: '블랙홀과 Tesseract', image: './images/68_interstellar/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 145, storyTime: 2067, kind: 'emphasis', periodId: 'tess', eventId: 'message',     label: '책장 너머의 메시지', image: './images/68_interstellar/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 158, storyTime: 2156, kind: 'emphasis', periodId: 'reunion',                        label: '노년 Murph와의 재회', image: './images/68_interstellar/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 166, storyTime: 2156, kind: 'emphasis', periodId: 'reunion',                        label: 'Brand 행성으로의 출발', image: './images/68_interstellar/p13-tmdb.jpg' },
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
    { from: 'p10', to: 'p11', kind: 'flashback' },
    { from: 'p11', to: 'p12', kind: 'jump' },
    { from: 'p12', to: 'p13', kind: 'progress' },
  ],

  omissions: [],
};
