// 로스트 하이웨이 — Mobius (두 명 주인공, 정체 교체)
// TODO: filmTime 정밀 측정 필요.

export const lostHighway = {
  id: 'lost-highway',
  title: '로스트 하이웨이',
  titleEn: 'Lost Highway',
  director: '데이비드 린치',
  directorEn: 'David Lynch',
  year: 1997,
  runtime: 134,
  type: 'mobius',
  totalShots: 1100,
  poster: './images/70_lost-highway/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 30,
    note: 'Möbius 고리, 시작=끝 + Fred/Pete 정체 교체.',
  },

  events: [
    { id: 'tape', label: '비디오 테이프',     color: '#1E88E5' },
    { id: 'kill', label: '살해',             color: '#E53935' },
    { id: 'swap', label: '정체 교체',         color: '#F9A825' },
  ],

  periods: [
    { id: 'fred',  label: 'Fred — 색소폰 연주가', labelEn: 'FRED',  shape: 'circle'   },
    { id: 'pete',  label: 'Pete — 정비공',       labelEn: 'PETE',  shape: 'square'   },
    { id: 'loop',  label: 'Möbius 봉인',         labelEn: 'LOOP',  shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'fred', eventId: 'tape',  label: '인터폰의 메시지' , image: './images/70_lost-highway/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 2,  kind: 'emphasis', periodId: 'fred',                    label: '익명의 비디오' , image: './images/70_lost-highway/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 5,  kind: 'emphasis', periodId: 'fred', eventId: 'kill', label: '비디오와 아내 살해' , image: './images/70_lost-highway/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 6,  kind: 'emphasis', periodId: 'fred',                    label: '사형수 감옥' , image: './images/70_lost-highway/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50,  storyTime: 7,  kind: 'emphasis', periodId: 'pete', eventId: 'swap', label: 'Fred에서 Pete로' , image: './images/70_lost-highway/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62,  storyTime: 10, kind: 'emphasis', periodId: 'pete',                    label: 'Pete의 정비소' , image: './images/70_lost-highway/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 15, kind: 'emphasis', periodId: 'pete',                    label: 'Mr. Eddy와 Alice' , image: './images/70_lost-highway/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 20, kind: 'emphasis', periodId: 'pete',                    label: 'Alice와 외도' , image: './images/70_lost-highway/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 102, storyTime: 25, kind: 'emphasis', periodId: 'pete', eventId: 'kill', label: 'Andy 살해, 사막 도주' , image: './images/70_lost-highway/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 118, storyTime: 28, kind: 'emphasis', periodId: 'loop', eventId: 'swap', label: 'Pete에서 Fred로' , image: './images/70_lost-highway/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 128, storyTime: 30, kind: 'emphasis', periodId: 'loop', eventId: 'tape', label: '인터폰의 메시지 회귀' , image: './images/70_lost-highway/p11-tmdb.jpg' },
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
    { from: 'p10', to: 'p11', kind: 'loop' },
  ],

  omissions: [],
};
