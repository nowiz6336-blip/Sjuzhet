// 헤어질 결심 — Dual arc (두 사건 = 두 부 구조)
// TODO: filmTime 정밀 측정 필요.

export const decisionToLeave = {
  id: 'decision-to-leave',
  title: '헤어질 결심',
  titleEn: 'Decision to Leave',
  director: '박찬욱',
  directorEn: 'Park Chan-wook',
  year: 2022,
  runtime: 138,
  type: 'multiple-timeline',
  totalShots: 1500,
  poster: './images/93_decision-to-leave/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 2,
    note: '부산 1년 + 이포 1년.',
  },

  events: [
    { id: 'fall',  label: '추락 사망',     color: '#E53935' },
    { id: 'love',  label: '얽힘',         color: '#F9A825' },
    { id: 'sea',   label: '바다 (엔딩)',  color: '#1E88E5' },
  ],

  periods: [
    { id: 'busan', label: '부산 — 1부',     labelEn: 'BUSAN',    shape: 'circle'   },
    { id: 'between',label: '사이 — 1년',    labelEn: 'BETWEEN',  shape: 'square'   },
    { id: 'ipo',   label: '이포 — 2부',     labelEn: 'IPO',      shape: 'triangle' },
    { id: 'sea',   label: '바다',          labelEn: 'SEA',      shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'busan', eventId: 'fall', label: '산정의 추락' , image: './images/93_decision-to-leave/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 0.1,kind: 'emphasis', periodId: 'busan',                    label: '서래와의 만남' , image: './images/93_decision-to-leave/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28, storyTime: 0.3,kind: 'emphasis', periodId: 'busan', eventId: 'love',label: '잠복과 관찰' , image: './images/93_decision-to-leave/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 42, storyTime: 0.4,kind: 'emphasis', periodId: 'busan',                    label: '함께한 식사' , image: './images/93_decision-to-leave/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 58, storyTime: 0.6,kind: 'emphasis', periodId: 'busan',                    label: '서래의 살해 진실' , image: './images/93_decision-to-leave/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 72, storyTime: 0.7,kind: 'emphasis', periodId: 'busan',                    label: '바다에 던진 휴대폰' , image: './images/93_decision-to-leave/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85, storyTime: 1,  kind: 'emphasis', periodId: 'between',                  label: '이포 발령, 서래 재혼' , image: './images/93_decision-to-leave/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 98, storyTime: 1.2,kind: 'emphasis', periodId: 'ipo',  eventId: 'fall',  label: '두번째 남편의 살해' , image: './images/93_decision-to-leave/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 112, storyTime: 1.3,kind: 'emphasis', periodId: 'ipo',                     label: '서래의 도움 요청' , image: './images/93_decision-to-leave/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 125, storyTime: 1.5,kind: 'emphasis', periodId: 'sea',  eventId: 'sea', label: '바다에 묻은 서래' , image: './images/93_decision-to-leave/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 135, storyTime: 1.6,kind: 'emphasis', periodId: 'sea',                     label: '바다에서 부르는 이름' , image: './images/93_decision-to-leave/p11-tmdb.jpg' },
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
