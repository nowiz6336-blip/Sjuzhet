// 21 그램 — 파편화 (3인 시간선이 비순서 배열)
// 20점 시범치 — 3명의 인물별 핵심 사건.

export const twentyOneGrams = {
  id: '21-grams',
  title: '21 그램',
  titleEn: '21 Grams',
  director: '알레한드로 곤살레스 이냐리투',
  directorEn: 'Alejandro González Iñárritu',
  year: 2003,
  runtime: 124,
  type: 'memory-collage',
  totalShots: 1450,
  poster: './images/09_21-grams/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 16,
    note: '심장 이식 중심 3인의 파편적 시간선. 끝에서 시간순 재배열.',
  },

  events: [
    { id: 'climax',    label: '사고·이식', color: '#E53935' },
    { id: 'encounter', label: '조우',      color: '#F9A825' },
  ],

  periods: [
    { id: 'paul-before', label: 'Paul — 이식 전 (병상)',   labelEn: 'PAUL BEFORE',  shape: 'triangle' },
    { id: 'paul-after',  label: 'Paul — 이식 후',          labelEn: 'PAUL AFTER',   shape: 'circle'   },
    { id: 'jack-faith',  label: 'Jack — 신앙·죄',          labelEn: 'JACK FAITH',   shape: 'square'   },
    { id: 'cris-family', label: 'Cristina — 가족 (전)',    labelEn: 'CRIS FAMILY',  shape: 'pentagon' },
    { id: 'cris-loss',   label: 'Cristina — 상실 후',       labelEn: 'CRIS LOSS',   shape: 'diamond'  },
    { id: 'final',       label: '대결·결말',                 labelEn: 'FINAL',       shape: 'hexagon'  },
  ],

  points: [
    // Paul — 이식 전
    { id: 't1',  filmTime: 0,   storyTime: 6,  kind: 'emphasis', periodId: 'paul-before', label: '호텔방의 흡연' , image: './images/09_21-grams/t1-tmdb.jpg' },
    { id: 't2',  filmTime: 8,   storyTime: 3,  kind: 'emphasis', periodId: 'paul-before', label: '병원의 산소호흡기' , image: './images/09_21-grams/t2-tmdb.jpg' },
    { id: 't3',  filmTime: 15,  storyTime: 5,  kind: 'emphasis', periodId: 'paul-before', label: '이혼 이야기' , image: './images/09_21-grams/t3-tmdb.jpg' },

    // Jack — 신앙 회복
    { id: 't4',  filmTime: 22,  storyTime: 4,  kind: 'emphasis', periodId: 'jack-faith', label: '전과자의 회심' , image: './images/09_21-grams/t4-tmdb.jpg' },
    { id: 't5',  filmTime: 28,  storyTime: 5,  kind: 'emphasis', periodId: 'jack-faith', label: '가정과 십자가' , image: './images/09_21-grams/t5-tmdb.jpg' },

    // Cristina — 가족 (사고 이전)
    { id: 't6',  filmTime: 34,  storyTime: 5,  kind: 'emphasis', periodId: 'cris-family', label: '딸들과 수영장' , image: './images/09_21-grams/t6-tmdb.jpg' },
    { id: 't7',  filmTime: 40,  storyTime: 5,  kind: 'emphasis', periodId: 'cris-family', label: '남편 마이클' , image: './images/09_21-grams/t7-tmdb.jpg' },

    // 사고 — 핵심 사건
    { id: 't8',  filmTime: 48,  storyTime: 5,  kind: 'emphasis', periodId: 'jack-faith',  eventId: 'climax', label: '트럭 사고' , image: './images/09_21-grams/t8-tmdb.jpg' },

    // 이식
    { id: 't9',  filmTime: 56,  storyTime: 7,  kind: 'emphasis', periodId: 'paul-after',  eventId: 'climax', label: '심장 이식' , image: './images/09_21-grams/t9-tmdb.jpg' },

    // Cristina — 상실
    { id: 't10', filmTime: 62,  storyTime: 6,  kind: 'emphasis', periodId: 'cris-loss', label: '부고 통보' , image: './images/09_21-grams/t10-tmdb.jpg' },
    { id: 't11', filmTime: 68,  storyTime: 7,  kind: 'emphasis', periodId: 'cris-loss', label: '약물과 자포자기' , image: './images/09_21-grams/t11-tmdb.jpg' },

    // Jack — 자수, 도주
    { id: 't12', filmTime: 74,  storyTime: 6,  kind: 'emphasis', periodId: 'jack-faith', label: '자수 시도' , image: './images/09_21-grams/t12-tmdb.jpg' },
    { id: 't13', filmTime: 80,  storyTime: 9,  kind: 'emphasis', periodId: 'jack-faith', label: '사막의 도주' , image: './images/09_21-grams/t13-tmdb.jpg' },

    // Paul — Cristina 추적
    { id: 't14', filmTime: 86,  storyTime: 10, kind: 'emphasis', periodId: 'paul-after', label: '기증자 추적' , image: './images/09_21-grams/t14-tmdb.jpg' },
    { id: 't15', filmTime: 92,  storyTime: 11, kind: 'emphasis', periodId: 'paul-after', eventId: 'encounter', label: '식당의 첫 조우' , image: './images/09_21-grams/t15-tmdb.jpg' },
    { id: 't16', filmTime: 98,  storyTime: 12, kind: 'emphasis', periodId: 'paul-after', label: '모텔의 밤' , image: './images/09_21-grams/t16-tmdb.jpg' },

    // 대결
    { id: 't17', filmTime: 105, storyTime: 14, kind: 'emphasis', periodId: 'final', label: '추적과 살해 시도' , image: './images/09_21-grams/t17-tmdb.jpg' },
    { id: 't18', filmTime: 112, storyTime: 14, kind: 'emphasis', periodId: 'final', label: '자기 자신에게 쏨' , image: './images/09_21-grams/t18-tmdb.jpg' },
    { id: 't19', filmTime: 118, storyTime: 15, kind: 'emphasis', periodId: 'final', eventId: 'climax', label: '병원의 죽음' , image: './images/09_21-grams/t19-tmdb.jpg' },
    { id: 't20', filmTime: 122, storyTime: 16, kind: 'emphasis', periodId: 'final', label: '임신의 발견' , image: './images/09_21-grams/t20-tmdb.jpg' },
  ],

  connections: [
    { from: 't1',  to: 't2',  kind: 'flashback' },
    { from: 't2',  to: 't3',  kind: 'progress'  },
    { from: 't3',  to: 't4',  kind: 'jump'      },
    { from: 't4',  to: 't5',  kind: 'progress'  },
    { from: 't5',  to: 't6',  kind: 'jump'      },
    { from: 't6',  to: 't7',  kind: 'progress'  },
    { from: 't7',  to: 't8',  kind: 'progress'  },
    { from: 't8',  to: 't9',  kind: 'progress'  },
    { from: 't9',  to: 't10', kind: 'jump'      },
    { from: 't10', to: 't11', kind: 'progress'  },
    { from: 't11', to: 't12', kind: 'jump'      },
    { from: 't12', to: 't13', kind: 'progress'  },
    { from: 't13', to: 't14', kind: 'jump'      },
    { from: 't14', to: 't15', kind: 'progress'  },
    { from: 't15', to: 't16', kind: 'progress'  },
    { from: 't16', to: 't17', kind: 'progress'  },
    { from: 't17', to: 't18', kind: 'progress'  },
    { from: 't18', to: 't19', kind: 'progress'  },
    { from: 't19', to: 't20', kind: 'progress'  },
  ],

  omissions: [],
};
