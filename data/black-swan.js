// 블랙 스완 — Psychological (Nina 의 정체 분리, 환영과 현실)
// TODO: filmTime 정밀 측정 필요.

export const blackSwan = {
  id: 'black-swan',
  title: '블랙 스완',
  titleEn: 'Black Swan',
  director: '대런 아로노프스키',
  directorEn: 'Darren Aronofsky',
  year: 2010,
  runtime: 108,
  type: 'unreliable-narrator',
  totalShots: 1500,
  poster: './images/73_black-swan/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 6,
    note: '6주. 캐스팅 → 첫 공연.',
  },

  events: [
    { id: 'cast',  label: '캐스팅',        color: '#1E88E5' },
    { id: 'split', label: '정체 분열',     color: '#E53935' },
    { id: 'perf',  label: '공연 — 최후',   color: '#F9A825' },
  ],

  periods: [
    { id: 'cast',  label: '캐스팅 단계',    labelEn: 'CAST',     shape: 'circle'   },
    { id: 'train', label: '훈련 — 백조',   labelEn: 'TRAIN',    shape: 'square'   },
    { id: 'split', label: '분열 — 흑조',   labelEn: 'SPLIT',    shape: 'triangle' },
    { id: 'final', label: '공연 — 죽음',   labelEn: 'FINAL',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'cast',                       label: '백조의 꿈', image: './images/73_black-swan/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0.5, kind: 'emphasis', periodId: 'cast',  eventId: 'cast',   label: 'Swan Queen 선발', image: './images/73_black-swan/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1,   kind: 'emphasis', periodId: 'train',                      label: 'Thomas의 지적', image: './images/73_black-swan/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 2,   kind: 'emphasis', periodId: 'train',                      label: '라이벌 Lily', image: './images/73_black-swan/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48, storyTime: 3,   kind: 'emphasis', periodId: 'split', eventId: 'split', label: '거울 속 자신', image: './images/73_black-swan/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60, storyTime: 3.5, kind: 'emphasis', periodId: 'split',                      label: 'Beth의 자살 시도', image: './images/73_black-swan/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 4,   kind: 'emphasis', periodId: 'split',                      label: '클럽과 환영', image: './images/73_black-swan/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 5,   kind: 'emphasis', periodId: 'split', eventId: 'split', label: '엄마와의 충돌', image: './images/73_black-swan/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95, storyTime: 6,   kind: 'emphasis', periodId: 'final', eventId: 'perf',  label: 'Lily 살해 환각', image: './images/73_black-swan/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 103, storyTime: 6,  kind: 'emphasis', periodId: 'final', eventId: 'perf',  label: '자기를 찌른 상처', image: './images/73_black-swan/p10-tmdb.jpg' },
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
