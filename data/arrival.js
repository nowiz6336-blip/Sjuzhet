// 컨택트 — 비선형 인식 (외계어 = 시간을 동시에)
// 18점 시범치 — "회상"으로 보이던 장면이 실제로는 미래.

export const arrival = {
  id: 'arrival',
  title: '컨택트',
  titleEn: 'Arrival',
  director: '드니 빌뇌브',
  directorEn: 'Denis Villeneuve',
  year: 2016,
  runtime: 116,
  type: 'memory-collage',
  totalShots: 920,
  poster: './images/20_arrival/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 15,
    note: '회상으로 시작, 실은 미래. 비선형 시간 인식.',
  },

  events: [
    { id: 'climax',    label: '미래 인식',    color: '#E53935' },
    { id: 'encounter', label: '첫 접촉',      color: '#F9A825' },
  ],

  periods: [
    { id: 'fake-past', label: '"회상"으로 보이는 미래', labelEn: 'PSEUDO-PAST', shape: 'pentagon' },
    { id: 'arrival',   label: '도착·소집',                labelEn: 'ARRIVAL',     shape: 'circle'   },
    { id: 'contact',   label: '첫 접촉·언어',             labelEn: 'CONTACT',     shape: 'square'   },
    { id: 'learn',     label: '언어 습득·환영',           labelEn: 'LEARN',       shape: 'diamond'  },
    { id: 'crisis',    label: '국제 위기',                 labelEn: 'CRISIS',      shape: 'triangle' },
    { id: 'reveal',    label: '시간 폭로',                 labelEn: 'REVEAL',      shape: 'hexagon'  },
  ],

  points: [
    { id: 'ar1',  filmTime: 0,   storyTime: 9,  kind: 'emphasis', periodId: 'fake-past', label: 'Hannah와의 시간' , image: './images/20_arrival/ar1-tmdb.jpg' },
    { id: 'ar2',  filmTime: 4,   storyTime: 12, kind: 'emphasis', periodId: 'fake-past', label: '딸의 죽음' , image: './images/20_arrival/ar2-tmdb.jpg' },
    { id: 'ar3',  filmTime: 6,   storyTime: 0,  kind: 'emphasis', periodId: 'arrival',   label: '12척의 도착' , image: './images/20_arrival/ar3-tmdb.jpg' },
    { id: 'ar4',  filmTime: 12,  storyTime: 0,  kind: 'emphasis', periodId: 'arrival',   label: 'Weber의 소집' , image: './images/20_arrival/ar4-tmdb.jpg' },
    { id: 'ar5',  filmTime: 18,  storyTime: 0,  kind: 'emphasis', periodId: 'arrival',   label: '캠프 도착' , image: './images/20_arrival/ar5-tmdb.jpg' },
    { id: 'ar6',  filmTime: 26,  storyTime: 0,  kind: 'emphasis', periodId: 'contact',   eventId: 'encounter', label: '무중력 진입' , image: './images/20_arrival/ar6-tmdb.jpg' },
    { id: 'ar7',  filmTime: 34,  storyTime: 0,  kind: 'emphasis', periodId: 'contact',   label: 'Heptapod와 첫 만남' , image: './images/20_arrival/ar7-tmdb.jpg' },
    { id: 'ar8',  filmTime: 42,  storyTime: 1,  kind: 'emphasis', periodId: 'learn',     label: '이름의 교환' , image: './images/20_arrival/ar8-tmdb.jpg' },
    { id: 'ar9',  filmTime: 50,  storyTime: 1,  kind: 'emphasis', periodId: 'learn',     label: '로고그램 학습' , image: './images/20_arrival/ar9-tmdb.jpg' },
    { id: 'ar10', filmTime: 58,  storyTime: 2,  kind: 'emphasis', periodId: 'learn',     label: '"무기"와 환영' , image: './images/20_arrival/ar10-tmdb.jpg' },
    { id: 'ar11', filmTime: 66,  storyTime: 2,  kind: 'emphasis', periodId: 'crisis',    label: '중국의 위협' , image: './images/20_arrival/ar11-tmdb.jpg' },
    { id: 'ar12', filmTime: 74,  storyTime: 2,  kind: 'emphasis', periodId: 'crisis',    label: '폭탄과 폭발' , image: './images/20_arrival/ar12-tmdb.jpg' },
    { id: 'ar13', filmTime: 82,  storyTime: 2,  kind: 'emphasis', periodId: 'crisis',    label: '시간이라는 선물' , image: './images/20_arrival/ar13-tmdb.jpg' },
    { id: 'ar14', filmTime: 90,  storyTime: 12, kind: 'emphasis', periodId: 'reveal',    label: '파티의 샹 장군' , image: './images/20_arrival/ar14-tmdb.jpg' },
    { id: 'ar15', filmTime: 96,  storyTime: 2,  kind: 'emphasis', periodId: 'reveal',    eventId: 'climax', label: '샹에게 건 전화' , image: './images/20_arrival/ar15-tmdb.jpg' },
    { id: 'ar16', filmTime: 102, storyTime: 2,  kind: 'emphasis', periodId: 'reveal',    label: '중국의 후퇴' , image: './images/20_arrival/ar16-tmdb.jpg' },
    { id: 'ar17', filmTime: 108, storyTime: 3,  kind: 'emphasis', periodId: 'reveal',    label: 'Ian과의 약속' , image: './images/20_arrival/ar17-tmdb.jpg' },
    { id: 'ar18', filmTime: 114, storyTime: 7,  kind: 'emphasis', periodId: 'fake-past', label: 'Hannah의 잉태' , image: './images/20_arrival/ar18-tmdb.jpg' },
  ],

  connections: [
    { from: 'ar1',  to: 'ar2',  kind: 'progress'  },
    { from: 'ar2',  to: 'ar3',  kind: 'flashback' },
    { from: 'ar3',  to: 'ar4',  kind: 'progress'  },
    { from: 'ar4',  to: 'ar5',  kind: 'progress'  },
    { from: 'ar5',  to: 'ar6',  kind: 'progress'  },
    { from: 'ar6',  to: 'ar7',  kind: 'progress'  },
    { from: 'ar7',  to: 'ar8',  kind: 'progress'  },
    { from: 'ar8',  to: 'ar9',  kind: 'progress'  },
    { from: 'ar9',  to: 'ar10', kind: 'progress'  },
    { from: 'ar10', to: 'ar11', kind: 'progress'  },
    { from: 'ar11', to: 'ar12', kind: 'progress'  },
    { from: 'ar12', to: 'ar13', kind: 'progress'  },
    { from: 'ar13', to: 'ar14', kind: 'jump'      },
    { from: 'ar14', to: 'ar15', kind: 'flashback' },
    { from: 'ar15', to: 'ar16', kind: 'progress'  },
    { from: 'ar16', to: 'ar17', kind: 'progress'  },
    { from: 'ar17', to: 'ar18', kind: 'jump'      },
  ],

  omissions: [],
};
