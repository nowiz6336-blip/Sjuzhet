// 아메리칸 뷰티 — Frame (Lester voice-over, 사후 회상)
// TODO: filmTime 정밀 측정 필요.

export const americanBeauty = {
  id: 'american-beauty',
  title: '아메리칸 뷰티',
  titleEn: 'American Beauty',
  director: '샘 멘데스',
  directorEn: 'Sam Mendes',
  year: 1999,
  runtime: 122,
  type: 'frame-narrative',
  totalShots: 1300,
  poster: './images/50_american-beauty/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 1,
    note: '1년의 사건 + 사후 보이스오버.',
  },

  events: [
    { id: 'narr',  label: 'Voice-over (사후)', color: '#1E88E5' },
    { id: 'aff',   label: 'Angela 환상',     color: '#F9A825' },
    { id: 'die',   label: 'Lester 사망',     color: '#E53935' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — Ricky 비디오', labelEn: 'OPEN',   shape: 'diamond'  },
    { id: 'mid',   label: '봄~여름 — 욕망',        labelEn: 'MID',     shape: 'circle'   },
    { id: 'fall',  label: '가을 — 도전과 변화',     labelEn: 'FALL',    shape: 'square'   },
    { id: 'end',   label: '결말 — 죽음',           labelEn: 'END',     shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1,   kind: 'emphasis', periodId: 'open', eventId: 'narr', label: 'Ricky의 비디오', image: './images/50_american-beauty/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 5,   storyTime: 0,   kind: 'emphasis', periodId: 'open', eventId: 'narr', label: '"오늘 죽는다"', image: './images/50_american-beauty/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 15,  storyTime: 0.1, kind: 'emphasis', periodId: 'mid',                    label: '직장과 무기력', image: './images/50_american-beauty/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28,  storyTime: 0.2, kind: 'emphasis', periodId: 'mid',  eventId: 'aff',  label: 'Angela의 환영', image: './images/50_american-beauty/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42,  storyTime: 0.3, kind: 'emphasis', periodId: 'mid',                    label: '사직과 운동', image: './images/50_american-beauty/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55,  storyTime: 0.4, kind: 'emphasis', periodId: 'mid',                    label: '옆집의 Ricky', image: './images/50_american-beauty/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 68,  storyTime: 0.5, kind: 'emphasis', periodId: 'fall',                   label: 'Jane과 Ricky', image: './images/50_american-beauty/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 80,  storyTime: 0.6, kind: 'emphasis', periodId: 'fall',                   label: 'Carolyn의 외도', image: './images/50_american-beauty/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 92,  storyTime: 0.7, kind: 'emphasis', periodId: 'fall',                   label: '대령의 오해', image: './images/50_american-beauty/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 105, storyTime: 0.9, kind: 'emphasis', periodId: 'end',                    label: 'Angela와의 대면', image: './images/50_american-beauty/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 115, storyTime: 1,   kind: 'emphasis', periodId: 'end',  eventId: 'die', label: 'Lester의 사살', image: './images/50_american-beauty/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 120, storyTime: 1,   kind: 'emphasis', periodId: 'end',  eventId: 'narr', label: '사후의 목소리', image: './images/50_american-beauty/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
