// 엣지 오브 투모로우 — 시간루프 (전투 사망 → 같은 아침 반복)
// TODO: filmTime 정밀 측정 필요.

export const edgeOfTomorrow = {
  id: 'edge-of-tomorrow',
  title: '엣지 오브 투모로우',
  titleEn: 'Edge of Tomorrow',
  director: '더그 라이만',
  directorEn: 'Doug Liman',
  year: 2014,
  runtime: 113,
  type: 'time-loop',
  totalShots: 1800,
  poster: './images/55_edge-of-tomorrow/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 2,
    note: 'D-day 반복 + 마지막 D-1.',
  },

  events: [
    { id: 'wake',  label: '기상 (루프 시작)',     color: '#1E88E5' },
    { id: 'die',   label: '사망 (루프 리셋)',     color: '#E53935' },
    { id: 'kill',  label: 'Omega 살해 (탈출)',   color: '#F9A825' },
  ],

  periods: [
    { id: 'arr',  label: '배치 — 부대 도착',    labelEn: 'ARRIVAL', shape: 'circle'   },
    { id: 'loop', label: '루프 반복 학습',       labelEn: 'LOOPS',   shape: 'square'   },
    { id: 'plan', label: '계획 — 리타와 함께',  labelEn: 'PLAN',    shape: 'triangle' },
    { id: 'fin',  label: '최종 작전',          labelEn: 'FINAL',   shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,   kind: 'emphasis', periodId: 'arr',                       label: '일병 강등' , image: './images/55_edge-of-tomorrow/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 0.5, kind: 'emphasis', periodId: 'arr',  eventId: 'die',     label: '첫 출격과 사망' , image: './images/55_edge-of-tomorrow/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20,  storyTime: 0,   kind: 'emphasis', periodId: 'arr',  eventId: 'wake',    label: '같은 아침' , image: './images/55_edge-of-tomorrow/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 30,  storyTime: 0,   kind: 'emphasis', periodId: 'loop', eventId: 'die',     label: '반복 죽음' , image: './images/55_edge-of-tomorrow/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42,  storyTime: 0,   kind: 'emphasis', periodId: 'loop',                      label: '리타와의 만남' , image: './images/55_edge-of-tomorrow/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55,  storyTime: 0,   kind: 'emphasis', periodId: 'plan',                      label: '훈련' , image: './images/55_edge-of-tomorrow/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 68,  storyTime: 0,   kind: 'emphasis', periodId: 'plan',                      label: '농가, 리타 사망' , image: './images/55_edge-of-tomorrow/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 80,  storyTime: 0,   kind: 'emphasis', periodId: 'plan',                      label: '본부 진입' , image: './images/55_edge-of-tomorrow/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 90,  storyTime: 0,   kind: 'emphasis', periodId: 'fin',                       label: '루브르 침투' , image: './images/55_edge-of-tomorrow/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 102, storyTime: 0.7, kind: 'emphasis', periodId: 'fin',  eventId: 'kill',    label: 'Omega 살해' , image: './images/55_edge-of-tomorrow/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 110, storyTime: -1,  kind: 'emphasis', periodId: 'fin',  eventId: 'wake',    label: 'D-1 진입' , image: './images/55_edge-of-tomorrow/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'loop' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'jump' },
  ],

  omissions: [],
};
