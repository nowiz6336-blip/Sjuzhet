// 킬 빌 1부 — Nonlinear revenge (다섯 챕터, 비순차적 복수)
// TODO: filmTime 정밀 측정 필요.

export const killBill1 = {
  id: 'kill-bill-1',
  title: '킬 빌 1부',
  titleEn: 'Kill Bill: Volume 1',
  director: '쿠엔틴 타란티노',
  directorEn: 'Quentin Tarantino',
  year: 2003,
  runtime: 111,
  type: 'reverse-chronology',
  totalShots: 1200,
  poster: './images/98_kill-bill-1/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -5,
    max: 0,
    note: '결혼식 학살 → 4년 혼수 → 복수.',
  },

  events: [
    { id: 'wed',   label: '결혼식 학살 (트리거)', color: '#E53935' },
    { id: 'kill',  label: '복수 — DiVAS 멤버',  color: '#1E88E5' },
    { id: 'fight', label: '대전투',             color: '#F9A825' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 신랑 살해',  labelEn: 'OPEN',    shape: 'diamond'  },
    { id: 'ch1',   label: 'Ch.1 — Vernita',     labelEn: 'CH 1',    shape: 'circle'   },
    { id: 'ch2',   label: 'Ch.2 — 혼수 깨어남',  labelEn: 'CH 2',    shape: 'square'   },
    { id: 'ch3',   label: 'Ch.3 — Origins of O-Ren', labelEn: 'CH 3', shape: 'triangle' },
    { id: 'ch4',   label: 'Ch.4 — Hattori 의 칼', labelEn: 'CH 4',   shape: 'pentagon' },
    { id: 'ch5',   label: 'Ch.5 — Tokyo 학살',  labelEn: 'CH 5',    shape: 'hexagon'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: -5, kind: 'emphasis', periodId: 'open', eventId: 'wed',  label: 'Bride 머리의 총과 Bill의 한마디' , image: './images/98_kill-bill-1/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'ch1',  eventId: 'kill', label: 'Vernita의 살해' , image: './images/98_kill-bill-1/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: -5, kind: 'emphasis', periodId: 'ch2',                    label: '4년 혼수와 깨어남' , image: './images/98_kill-bill-1/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: -1, kind: 'emphasis', periodId: 'ch2',                    label: '병원의 학살' , image: './images/98_kill-bill-1/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48, storyTime: 0,  kind: 'emphasis', periodId: 'ch3',                    label: 'O-Ren의 어린 시절' , image: './images/98_kill-bill-1/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62, storyTime: 0,  kind: 'emphasis', periodId: 'ch4',                    label: 'Hattori Hanzo의 칼' , image: './images/98_kill-bill-1/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75, storyTime: 0,  kind: 'emphasis', periodId: 'ch5', eventId: 'fight',label: 'House of Blue Leaves' , image: './images/98_kill-bill-1/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 92, storyTime: 0,  kind: 'emphasis', periodId: 'ch5', eventId: 'kill', label: 'Crazy 88의 학살' , image: './images/98_kill-bill-1/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 0,  kind: 'emphasis', periodId: 'ch5', eventId: 'kill',label: '정원과 O-Ren의 참수' , image: './images/98_kill-bill-1/p9-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
  ],

  omissions: [],
};
