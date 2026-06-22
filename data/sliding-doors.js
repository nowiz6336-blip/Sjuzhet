// 슬라이딩 도어즈 — 평행시간선 (지하철 한 번의 우연으로 두 갈래)
// TODO: filmTime 정밀 측정 필요.

export const slidingDoors = {
  id: 'sliding-doors',
  title: '슬라이딩 도어즈',
  titleEn: 'Sliding Doors',
  director: '피터 호윗',
  directorEn: 'Peter Howitt',
  year: 1998,
  runtime: 99,
  type: 'multiple-timeline',
  totalShots: 1100,
  poster: './images/63_sliding-doors/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 12,
    note: '동일 시작 + 2 timeline 평행.',
  },

  events: [
    { id: 'split', label: '지하철 우연 (분기점)', color: '#E53935' },
    { id: 'preg',  label: '임신',               color: '#1E88E5' },
    { id: 'final', label: '두 line 수렴',        color: '#F9A825' },
  ],

  periods: [
    { id: 'start', label: '시작 — 해고/우연',    labelEn: 'START',   shape: 'circle'   },
    { id: 'a',     label: 'Line A — 지하철 탑',  labelEn: 'LINE A',  shape: 'square'   },
    { id: 'b',     label: 'Line B — 놓침',     labelEn: 'LINE B',  shape: 'triangle' },
    { id: 'end',   label: '결말',              labelEn: 'END',     shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'start', eventId: 'split', label: '해고와 지하철' , image: './images/63_sliding-doors/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'a',                        label: 'A: 탑승과 James' , image: './images/63_sliding-doors/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 12, storyTime: 0,  kind: 'emphasis', periodId: 'b',                        label: 'B: 놓침과 강도' , image: './images/63_sliding-doors/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 22, storyTime: 1,  kind: 'emphasis', periodId: 'a',                        label: 'A: Jerry의 외도 발견' , image: './images/63_sliding-doors/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 32, storyTime: 1,  kind: 'emphasis', periodId: 'b',                        label: 'B: 외도 모름' , image: './images/63_sliding-doors/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 45, storyTime: 4,  kind: 'emphasis', periodId: 'a',                        label: 'A: 사업과 James' , image: './images/63_sliding-doors/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 55, storyTime: 4,  kind: 'emphasis', periodId: 'b',                        label: 'B: Jerry의 거짓' , image: './images/63_sliding-doors/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 68, storyTime: 8,  kind: 'emphasis', periodId: 'a',  eventId: 'preg',     label: 'A: 임신과 결별' , image: './images/63_sliding-doors/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78, storyTime: 8,  kind: 'emphasis', periodId: 'b',  eventId: 'preg',     label: 'B: 임신과 외도 확인' , image: './images/63_sliding-doors/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88, storyTime: 11, kind: 'emphasis', periodId: 'end', eventId: 'final',   label: 'A: 사고와 사망' , image: './images/63_sliding-doors/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 95, storyTime: 11, kind: 'emphasis', periodId: 'end', eventId: 'final',   label: 'B: 병원과 James' , image: './images/63_sliding-doors/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p1', to: 'p3', kind: 'progress' },
    { from: 'p2', to: 'p4', kind: 'progress' },
    { from: 'p3', to: 'p5', kind: 'progress' },
    { from: 'p4', to: 'p6', kind: 'progress' },
    { from: 'p5', to: 'p7', kind: 'progress' },
    { from: 'p6', to: 'p8', kind: 'progress' },
    { from: 'p7', to: 'p9', kind: 'progress' },
    { from: 'p8', to: 'p10', kind: 'progress' },
    { from: 'p9', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
