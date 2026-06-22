// 라쇼몽 — 다중 시점 (4명의 증언 + 액자 나생문)
// 16점 시범치 — 각 증언의 만남/결투/결과 + 액자 진입/이탈.

export const rashomon = {
  id: 'rashomon',
  title: '라쇼몽',
  titleEn: 'Rashomon',
  director: '구로사와 아키라',
  directorEn: 'Akira Kurosawa',
  year: 1950,
  runtime: 88,
  type: 'multiple-perspective',
  totalShots: 410,
  poster: './images/07_rashomon/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 4,
    note: '동일 살인 4인 시점 반복 + 현재 액자(나생문).',
  },

  events: [
    { id: 'climax',    label: '살해', color: '#E53935' },
    { id: 'encounter', label: '조우', color: '#F9A825' },
  ],

  periods: [
    { id: 'gate',     label: '나생문 (현재 액자)', labelEn: 'GATE',       shape: 'circle'   },
    { id: 'bandit',   label: '도적의 증언',        labelEn: 'BANDIT',     shape: 'square'   },
    { id: 'wife',     label: '아내의 증언',        labelEn: 'WIFE',       shape: 'diamond'  },
    { id: 'samurai',  label: '사무라이의 증언',    labelEn: 'SAMURAI',    shape: 'triangle' },
    { id: 'woodcut',  label: '나무꾼의 증언',      labelEn: 'WOODCUTTER', shape: 'pentagon' },
  ],

  points: [
    // 액자 — 나생문
    { id: 'r1',  filmTime: 0,  storyTime: 3.5, kind: 'emphasis', periodId: 'gate', label: '비 오는 나생문' , image: './images/07_rashomon/r1-tmdb.jpg' },
    { id: 'r2',  filmTime: 4,  storyTime: 3.5, kind: 'emphasis', periodId: 'gate', label: '나무꾼의 회상' , image: './images/07_rashomon/r2-tmdb.jpg' },

    // 도적 (다조마루)의 증언
    { id: 'r3',  filmTime: 12, storyTime: 1,   kind: 'emphasis', periodId: 'bandit', eventId: 'encounter', label: '도적의 조우' , image: './images/07_rashomon/r3-tmdb.jpg' },
    { id: 'r4',  filmTime: 18, storyTime: 1.3, kind: 'emphasis', periodId: 'bandit', label: '사무라이 결박' , image: './images/07_rashomon/r4-tmdb.jpg' },
    { id: 'r5',  filmTime: 24, storyTime: 1.5, kind: 'emphasis', periodId: 'bandit', label: '아내와의 정사' , image: './images/07_rashomon/r5-tmdb.jpg' },
    { id: 'r6',  filmTime: 30, storyTime: 1.8, kind: 'emphasis', periodId: 'bandit', eventId: 'climax', label: '정정당당한 결투' , image: './images/07_rashomon/r6-tmdb.jpg' },

    // 아내의 증언
    { id: 'r7',  filmTime: 38, storyTime: 1.5, kind: 'emphasis', periodId: 'wife', label: '도적의 폭력' , image: './images/07_rashomon/r7-tmdb.jpg' },
    { id: 'r8',  filmTime: 44, storyTime: 1.7, kind: 'emphasis', periodId: 'wife', eventId: 'climax', label: '기절 후 살해' , image: './images/07_rashomon/r8-tmdb.jpg' },

    // 사무라이의 영혼 증언 (무당을 통해)
    { id: 'r9',  filmTime: 52, storyTime: 1.5, kind: 'emphasis', periodId: 'samurai', label: '아내의 배신' , image: './images/07_rashomon/r9-tmdb.jpg' },
    { id: 'r10', filmTime: 58, storyTime: 1.7, kind: 'emphasis', periodId: 'samurai', eventId: 'climax', label: '명예 자살' , image: './images/07_rashomon/r10-tmdb.jpg' },

    // 나무꾼이 본 실제
    { id: 'r11', filmTime: 66, storyTime: 1,   kind: 'emphasis', periodId: 'woodcut', label: '숲의 첫 장면' , image: './images/07_rashomon/r11-tmdb.jpg' },
    { id: 'r12', filmTime: 72, storyTime: 1.5, kind: 'emphasis', periodId: 'woodcut', label: '비겁한 도적' , image: './images/07_rashomon/r12-tmdb.jpg' },
    { id: 'r13', filmTime: 76, storyTime: 1.7, kind: 'emphasis', periodId: 'woodcut', eventId: 'climax', label: '추한 결투와 우발 살해' , image: './images/07_rashomon/r13-tmdb.jpg' },

    // 액자 회귀 — 결말
    { id: 'r14', filmTime: 80, storyTime: 3.7, kind: 'emphasis', periodId: 'gate', label: '나무꾼의 거짓말' , image: './images/07_rashomon/r14-tmdb.jpg' },
    { id: 'r15', filmTime: 84, storyTime: 3.8, kind: 'emphasis', periodId: 'gate', label: '버려진 아기' , image: './images/07_rashomon/r15-tmdb.jpg' },
    { id: 'r16', filmTime: 87, storyTime: 3.9, kind: 'emphasis', periodId: 'gate', label: '아기 입양과 비 개임' , image: './images/07_rashomon/r16-tmdb.jpg' },
  ],

  connections: [
    { from: 'r1',  to: 'r2',  kind: 'progress'  },
    { from: 'r2',  to: 'r3',  kind: 'flashback' },
    { from: 'r3',  to: 'r4',  kind: 'progress'  },
    { from: 'r4',  to: 'r5',  kind: 'progress'  },
    { from: 'r5',  to: 'r6',  kind: 'progress'  },
    { from: 'r6',  to: 'r7',  kind: 'flashback' },
    { from: 'r7',  to: 'r8',  kind: 'progress'  },
    { from: 'r8',  to: 'r9',  kind: 'flashback' },
    { from: 'r9',  to: 'r10', kind: 'progress'  },
    { from: 'r10', to: 'r11', kind: 'flashback' },
    { from: 'r11', to: 'r12', kind: 'progress'  },
    { from: 'r12', to: 'r13', kind: 'progress'  },
    { from: 'r13', to: 'r14', kind: 'jump'      },
    { from: 'r14', to: 'r15', kind: 'progress'  },
    { from: 'r15', to: 'r16', kind: 'progress'  },
  ],

  omissions: [],
};
