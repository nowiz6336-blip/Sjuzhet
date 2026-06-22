// 킬 빌 2부 — Nonlinear revenge (1부 완결, 마지막 Bill)
// TODO: filmTime 정밀 측정 필요.

export const killBill2 = {
  id: 'kill-bill-2',
  title: '킬 빌 2부',
  titleEn: 'Kill Bill: Volume 2',
  director: '쿠엔틴 타란티노',
  directorEn: 'Quentin Tarantino',
  year: 2004,
  runtime: 137,
  type: 'reverse-chronology',
  totalShots: 900,
  poster: './images/99_kill-bill-2/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -5,
    max: 0,
    note: '1부 후속, Budd → Elle → Bill 순.',
  },

  events: [
    { id: 'wed',   label: '결혼식 리허설 (회상)', color: '#1E88E5' },
    { id: 'kill',  label: '복수 — DiVAS',       color: '#E53935' },
    { id: 'bb',    label: 'BB — 딸 등장',       color: '#F9A825' },
  ],

  periods: [
    { id: 'wed',   label: '결혼식 리허설',     labelEn: 'WEDDING', shape: 'diamond'  },
    { id: 'budd',  label: 'Budd — 트레일러',  labelEn: 'BUDD',    shape: 'square'   },
    { id: 'buried',label: 'Pai Mei 회상',      labelEn: 'PAI MEI', shape: 'triangle' },
    { id: 'elle',  label: 'Elle Driver',       labelEn: 'ELLE',    shape: 'pentagon' },
    { id: 'bill',  label: 'Bill — 마지막',     labelEn: 'BILL',    shape: 'hexagon'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: -5, kind: 'emphasis', periodId: 'wed',  eventId: 'wed', label: '차 안 모놀로그' , image: './images/99_kill-bill-2/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: -5, kind: 'emphasis', periodId: 'wed',                    label: '리허설과 Bill' , image: './images/99_kill-bill-2/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: -5, kind: 'emphasis', periodId: 'wed',                    label: '학살 직전' , image: './images/99_kill-bill-2/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 0.1,kind: 'emphasis', periodId: 'budd',                    label: 'Budd의 트레일러' , image: './images/99_kill-bill-2/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52,  storyTime: 0.2,kind: 'emphasis', periodId: 'budd', eventId: 'kill',label: '산 채 매장' , image: './images/99_kill-bill-2/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65,  storyTime: -2, kind: 'emphasis', periodId: 'buried',                  label: 'Pai Mei와 권법 훈련' , image: './images/99_kill-bill-2/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 80,  storyTime: 0.3,kind: 'emphasis', periodId: 'buried',                  label: '관 탈출, 5점 손바닥' , image: './images/99_kill-bill-2/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 95,  storyTime: 0.4,kind: 'emphasis', periodId: 'elle', eventId: 'kill',label: 'Elle와 블랙맘바' , image: './images/99_kill-bill-2/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 110, storyTime: 0.5,kind: 'emphasis', periodId: 'elle', eventId: 'kill',label: 'Elle와 눈 뽑기' , image: './images/99_kill-bill-2/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 122, storyTime: 0.6,kind: 'emphasis', periodId: 'bill', eventId: 'bb', label: 'Bill의 집, 딸 BB' , image: './images/99_kill-bill-2/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 132, storyTime: 0.7,kind: 'emphasis', periodId: 'bill', eventId: 'kill',label: '5점 손바닥, Bill 사망' , image: './images/99_kill-bill-2/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'flashback' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
