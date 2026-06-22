// 크래쉬 — Hyperlink (LA 인종 교차 + 36시간 압축)
// TODO: filmTime 정밀 측정 필요.

export const crash = {
  id: 'crash',
  title: '크래쉬',
  titleEn: 'Crash',
  director: '폴 해기스',
  directorEn: 'Paul Haggis',
  year: 2004,
  runtime: 112,
  type: 'hyperlink',
  totalShots: 1300,
  poster: './images/26_crash/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 36,
    note: '36시간 내 인종 충돌 12+ 사건.',
  },

  events: [
    { id: 'crash', label: '교통사고 (프레임)',    color: '#E53935' },
    { id: 'racial', label: '인종 갈등',           color: '#F9A825' },
    { id: 'save',  label: '구조 (반전)',         color: '#1E88E5' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 사고 현장', labelEn: 'OPENING',    shape: 'diamond'  },
    { id: 'd1',    label: '1일차 — 충돌의 날',  labelEn: 'DAY 1',      shape: 'circle'   },
    { id: 'd2',    label: '2일차 — 결과',      labelEn: 'DAY 2',      shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 36,  kind: 'emphasis', periodId: 'open', eventId: 'crash',  label: '고속도로 추돌', image: './images/26_crash/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 5,   storyTime: 0,   kind: 'emphasis', periodId: 'd1',  eventId: 'racial', label: 'Anthony, Peter의 강탈', image: './images/26_crash/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 15,  storyTime: 2,   kind: 'emphasis', periodId: 'd1',                       label: '라이언의 검문', image: './images/26_crash/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 25,  storyTime: 3,   kind: 'emphasis', periodId: 'd1',                       label: 'Daniel의 자물쇠 가게', image: './images/26_crash/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 35,  storyTime: 4,   kind: 'emphasis', periodId: 'd1',  eventId: 'racial', label: '파라드의 권총', image: './images/26_crash/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 45,  storyTime: 8,   kind: 'emphasis', periodId: 'd1',                       label: '그라함과 동생의 시신', image: './images/26_crash/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 58,  storyTime: 12,  kind: 'emphasis', periodId: 'd1',                       label: '라이언, 보험 거절', image: './images/26_crash/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 70,  storyTime: 18,  kind: 'emphasis', periodId: 'd2',  eventId: 'crash',  label: '크리스틴 차 전복', image: './images/26_crash/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78,  storyTime: 18.5,kind: 'emphasis', periodId: 'd2',  eventId: 'save',   label: '라이언의 구조', image: './images/26_crash/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88,  storyTime: 24,  kind: 'emphasis', periodId: 'd2',  eventId: 'racial', label: '파라드의 총격', image: './images/26_crash/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 96,  storyTime: 24.5,kind: 'emphasis', periodId: 'd2',  eventId: 'save',   label: '투명망토의 기적', image: './images/26_crash/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 104, storyTime: 30,  kind: 'emphasis', periodId: 'd2',                       label: '베트남인 풀어줌', image: './images/26_crash/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 110, storyTime: 36,  kind: 'emphasis', periodId: 'd2',  eventId: 'crash',  label: '첫 사고로 회귀, 눈', image: './images/26_crash/p13-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress'  },
    { from: 'p3', to: 'p4', kind: 'progress'  },
    { from: 'p4', to: 'p5', kind: 'progress'  },
    { from: 'p5', to: 'p6', kind: 'progress'  },
    { from: 'p6', to: 'p7', kind: 'progress'  },
    { from: 'p7', to: 'p8', kind: 'progress'  },
    { from: 'p8', to: 'p9', kind: 'progress'  },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
    { from: 'p12', to: 'p13', kind: 'progress' },
  ],

  omissions: [],
};
