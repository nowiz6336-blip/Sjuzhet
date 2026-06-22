// 롤라 런 — 분기 (같은 20분, 3가지 결말)
// 24점 시범치 — 각 시도 × 핵심 8 사건 + 리셋 점.

export const runLolaRun = {
  id: 'run-lola-run',
  title: '롤라 런',
  titleEn: 'Run Lola Run',
  director: '톰 티크베어',
  directorEn: 'Tom Tykwer',
  year: 1998,
  runtime: 80,
  type: 'multiple-timeline',
  totalShots: 1580,
  poster: './images/11_run-lola-run/poster.jpg',

  storyTime: {
    unit: 'minute',
    min: 0,
    max: 20,
    note: '20분 × 3회 반복, 매 시도 결말 변동.',
  },

  events: [
    { id: 'climax',    label: '결말',          color: '#E53935' },
    { id: 'encounter', label: '결정적 분기',   color: '#F9A825' },
  ],

  periods: [
    { id: 'call', label: '전화 — 트리거',  labelEn: 'CALL',  shape: 'circle'   },
    { id: 'run1', label: '1차 시도',        labelEn: 'RUN 1', shape: 'triangle' },
    { id: 'run2', label: '2차 시도',        labelEn: 'RUN 2', shape: 'square'   },
    { id: 'run3', label: '3차 시도',        labelEn: 'RUN 3', shape: 'diamond'  },
  ],

  points: [
    // 전화
    { id: 'l1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'call', label: '만니의 전화' , image: './images/11_run-lola-run/l1-tmdb.jpg' },
    { id: 'l2',  filmTime: 4,  storyTime: 0,  kind: 'emphasis', periodId: 'call', label: '롤라의 달리기' , image: './images/11_run-lola-run/l2-tmdb.jpg' },

    // 1차 시도
    { id: 'l3',  filmTime: 6,  storyTime: 2,  kind: 'emphasis', periodId: 'run1', eventId: 'encounter', label: '1차 계단의 개' , image: './images/11_run-lola-run/l3-tmdb.jpg' },
    { id: 'l4',  filmTime: 10, storyTime: 5,  kind: 'emphasis', periodId: 'run1', label: '1차 차량 충돌' , image: './images/11_run-lola-run/l4-tmdb.jpg' },
    { id: 'l5',  filmTime: 14, storyTime: 9,  kind: 'emphasis', periodId: 'run1', label: '1차 아버지 은행' , image: './images/11_run-lola-run/l5-tmdb.jpg' },
    { id: 'l6',  filmTime: 18, storyTime: 12, kind: 'emphasis', periodId: 'run1', label: '1차 거절과 도주' , image: './images/11_run-lola-run/l6-tmdb.jpg' },
    { id: 'l7',  filmTime: 22, storyTime: 16, kind: 'emphasis', periodId: 'run1', label: '1차 만니의 강도' , image: './images/11_run-lola-run/l7-tmdb.jpg' },
    { id: 'l8',  filmTime: 25, storyTime: 19, kind: 'emphasis', periodId: 'run1', eventId: 'climax', label: '1차 롤라 사살' , image: './images/11_run-lola-run/l8-tmdb.jpg' },

    // 리셋 1
    { id: 'l9',  filmTime: 28, storyTime: 0,  kind: 'emphasis', periodId: 'call', label: '리셋 1 — 침대' , image: './images/11_run-lola-run/l9-tmdb.jpg' },

    // 2차 시도
    { id: 'l10', filmTime: 30, storyTime: 2,  kind: 'emphasis', periodId: 'run2', eventId: 'encounter', label: '2차 계단의 다리 걸림' , image: './images/11_run-lola-run/l10-tmdb.jpg' },
    { id: 'l11', filmTime: 34, storyTime: 5,  kind: 'emphasis', periodId: 'run2', label: '2차 차의 펀치' , image: './images/11_run-lola-run/l11-tmdb.jpg' },
    { id: 'l12', filmTime: 38, storyTime: 9,  kind: 'emphasis', periodId: 'run2', label: '2차 은행 강도' , image: './images/11_run-lola-run/l12-tmdb.jpg' },
    { id: 'l13', filmTime: 42, storyTime: 14, kind: 'emphasis', periodId: 'run2', label: '2차 도주와 노숙자' , image: './images/11_run-lola-run/l13-tmdb.jpg' },
    { id: 'l14', filmTime: 48, storyTime: 19, kind: 'emphasis', periodId: 'run2', eventId: 'climax', label: '2차 만니 사망' , image: './images/11_run-lola-run/l14-tmdb.jpg' },

    // 리셋 2
    { id: 'l15', filmTime: 51, storyTime: 0,  kind: 'emphasis', periodId: 'call', label: '리셋 2 — 침대' , image: './images/11_run-lola-run/l15-tmdb.jpg' },

    // 3차 시도
    { id: 'l16', filmTime: 53, storyTime: 2,  kind: 'emphasis', periodId: 'run3', eventId: 'encounter', label: '3차 계단 점프' , image: './images/11_run-lola-run/l16-tmdb.jpg' },
    { id: 'l17', filmTime: 57, storyTime: 5,  kind: 'emphasis', periodId: 'run3', label: '3차 차 통과' , image: './images/11_run-lola-run/l17-tmdb.jpg' },
    { id: 'l18', filmTime: 61, storyTime: 9,  kind: 'emphasis', periodId: 'run3', label: '3차 아버지 부재와 카지노' , image: './images/11_run-lola-run/l18-tmdb.jpg' },
    { id: 'l19', filmTime: 66, storyTime: 13, kind: 'emphasis', periodId: 'run3', label: '3차 룰렛 비명과 잭팟' , image: './images/11_run-lola-run/l19-tmdb.jpg' },
    { id: 'l20', filmTime: 71, storyTime: 16, kind: 'emphasis', periodId: 'run3', label: '3차 노숙자 회수' , image: './images/11_run-lola-run/l20-tmdb.jpg' },
    { id: 'l21', filmTime: 76, storyTime: 19, kind: 'emphasis', periodId: 'run3', eventId: 'climax', label: '3차 생존과 가방' , image: './images/11_run-lola-run/l21-tmdb.jpg' },
    { id: 'l22', filmTime: 79, storyTime: 20, kind: 'emphasis', periodId: 'run3', label: '미소' , image: './images/11_run-lola-run/l22-tmdb.jpg' },
  ],

  connections: [
    { from: 'l1',  to: 'l2',  kind: 'progress'  },
    { from: 'l2',  to: 'l3',  kind: 'progress'  },
    { from: 'l3',  to: 'l4',  kind: 'progress'  },
    { from: 'l4',  to: 'l5',  kind: 'progress'  },
    { from: 'l5',  to: 'l6',  kind: 'progress'  },
    { from: 'l6',  to: 'l7',  kind: 'progress'  },
    { from: 'l7',  to: 'l8',  kind: 'progress'  },
    { from: 'l8',  to: 'l9',  kind: 'flashback' },
    { from: 'l9',  to: 'l10', kind: 'progress'  },
    { from: 'l10', to: 'l11', kind: 'progress'  },
    { from: 'l11', to: 'l12', kind: 'progress'  },
    { from: 'l12', to: 'l13', kind: 'progress'  },
    { from: 'l13', to: 'l14', kind: 'progress'  },
    { from: 'l14', to: 'l15', kind: 'flashback' },
    { from: 'l15', to: 'l16', kind: 'progress'  },
    { from: 'l16', to: 'l17', kind: 'progress'  },
    { from: 'l17', to: 'l18', kind: 'progress'  },
    { from: 'l18', to: 'l19', kind: 'progress'  },
    { from: 'l19', to: 'l20', kind: 'progress'  },
    { from: 'l20', to: 'l21', kind: 'progress'  },
    { from: 'l21', to: 'l22', kind: 'progress'  },
  ],

  omissions: [],
};
