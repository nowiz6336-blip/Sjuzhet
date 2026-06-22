// 프라이머 — 시간여행 (재귀적 box-in-box, 여러 timeline 분기)
// TODO: filmTime 정밀 측정 필요.

export const primer = {
  id: 'primer',
  title: '프라이머',
  titleEn: 'Primer',
  director: '셰인 캐러스',
  directorEn: 'Shane Carruth',
  year: 2004,
  runtime: 77,
  type: 'time-travel',
  totalShots: 800,
  poster: './images/59_primer/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 5,
    note: '며칠 + 다중 timeline 분기.',
  },

  events: [
    { id: 'box',   label: '박스 가동/탑승',  color: '#1E88E5' },
    { id: 'split', label: '시간선 분기',    color: '#E53935' },
  ],

  periods: [
    { id: 'discovery', label: '발견 단계', labelEn: 'DISCOVERY', shape: 'circle'   },
    { id: 'usage',     label: '사용 단계', labelEn: 'USAGE',     shape: 'square'   },
    { id: 'split',     label: '분기/충돌', labelEn: 'SPLIT',     shape: 'triangle' },
    { id: 'collapse',  label: '관계 붕괴', labelEn: 'COLLAPSE',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'discovery',                   label: '차고 실험실' , image: './images/59_primer/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0.5, kind: 'emphasis', periodId: 'discovery',                   label: '시간 효과 발견' , image: './images/59_primer/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20, storyTime: 1,   kind: 'emphasis', periodId: 'discovery', eventId: 'box',  label: '인간용 박스' , image: './images/59_primer/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 1.5, kind: 'emphasis', periodId: 'usage',     eventId: 'box',  label: '첫 탑승과 호텔 격리' , image: './images/59_primer/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 38, storyTime: 2,   kind: 'emphasis', periodId: 'usage',                       label: '주식 시장' , image: './images/59_primer/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 48, storyTime: 2.5, kind: 'emphasis', periodId: 'split',     eventId: 'split', label: 'failsafe 박스와 분기' , image: './images/59_primer/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 58, storyTime: 3,   kind: 'emphasis', periodId: 'split',                       label: '파티 개입' , image: './images/59_primer/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 65, storyTime: 4,   kind: 'emphasis', periodId: 'split',                       label: '의심과 통화 도청' , image: './images/59_primer/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 72, storyTime: 5,   kind: 'emphasis', periodId: 'collapse',                    label: '관계 파탄과 아베의 떠남' , image: './images/59_primer/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 76, storyTime: 5,   kind: 'emphasis', periodId: 'collapse',                    label: '에어런의 더 큰 박스' , image: './images/59_primer/p10-tmdb.jpg' },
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
  ],

  omissions: [],
};
