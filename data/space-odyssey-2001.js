// 2001 스페이스 오디세이 — Epoch jump (선사 → 미래 → 우주 진화)
// TODO: filmTime 정밀 측정 필요.

export const spaceOdyssey2001 = {
  id: 'space-odyssey-2001',
  title: '2001 스페이스 오디세이',
  titleEn: '2001: A Space Odyssey',
  director: '스탠리 큐브릭',
  directorEn: 'Stanley Kubrick',
  year: 1968,
  runtime: 149,
  type: 'multiple-timeline',
  totalShots: 250,
  poster: './images/79_space-odyssey-2001/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -4000000,
    max: 2001,
    note: '400만년 점프 + 2001 우주.',
  },

  events: [
    { id: 'mono',  label: '모놀리스 출현',     color: '#1E88E5' },
    { id: 'jump',  label: '뼈 → 우주선 (절대점프)', color: '#F9A825' },
    { id: 'birth', label: 'Star Child 탄생',  color: '#E53935' },
  ],

  periods: [
    { id: 'dawn',  label: '인류 여명',     labelEn: 'DAWN',    shape: 'triangle' },
    { id: 'moon',  label: '달 발견',       labelEn: 'MOON',    shape: 'circle'   },
    { id: 'jup',   label: '목성 임무',     labelEn: 'JUPITER', shape: 'square'   },
    { id: 'rebirth',label: '재탄생',       labelEn: 'REBIRTH', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: -4e6, kind: 'emphasis', periodId: 'dawn',  eventId: 'mono', label: '유인원과 모놀리스' , image: './images/79_space-odyssey-2001/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: -4e6, kind: 'emphasis', periodId: 'dawn',                    label: '뼈와 살해' , image: './images/79_space-odyssey-2001/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20,  storyTime: 2001, kind: 'emphasis', periodId: 'moon',  eventId: 'jump', label: '뼈에서 우주선' , image: './images/79_space-odyssey-2001/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 2001, kind: 'emphasis', periodId: 'moon',  eventId: 'mono', label: '달의 모놀리스' , image: './images/79_space-odyssey-2001/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 2001, kind: 'emphasis', periodId: 'jup',                     label: '디스커버리호와 HAL' , image: './images/79_space-odyssey-2001/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 78,  storyTime: 2001, kind: 'emphasis', periodId: 'jup',                     label: 'HAL의 거짓 보고' , image: './images/79_space-odyssey-2001/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 95,  storyTime: 2001, kind: 'emphasis', periodId: 'jup',                     label: 'HAL의 프랭크 살해' , image: './images/79_space-odyssey-2001/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 110, storyTime: 2001, kind: 'emphasis', periodId: 'jup',                     label: 'HAL 차단' , image: './images/79_space-odyssey-2001/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 125, storyTime: 2001, kind: 'emphasis', periodId: 'rebirth',eventId: 'mono', label: '목성 모놀리스와 스타게이트' , image: './images/79_space-odyssey-2001/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 140, storyTime: 2001, kind: 'emphasis', periodId: 'rebirth',                  label: '백색 방, 노년과 임종' , image: './images/79_space-odyssey-2001/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 146, storyTime: 2001, kind: 'emphasis', periodId: 'rebirth',eventId: 'birth',label: '스타차일드' , image: './images/79_space-odyssey-2001/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
