// 올드보이 — 감금/추적/진실/복수 (15년 압축)
// 20점 시범치.

export const oldboy = {
  id: 'oldboy',
  title: '올드보이',
  titleEn: 'Oldboy',
  director: '박찬욱',
  directorEn: 'Park Chan-wook',
  year: 2003,
  runtime: 120,
  type: 'frame-narrative',
  totalShots: 980,
  poster: './images/15_oldboy/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1975,
    max: 2003,
    note: '감금 15년 + 1975 고교 회상 + 결말 폭로.',
  },

  events: [
    { id: 'climax',    label: '진실 폭로',   color: '#E53935' },
    { id: 'encounter', label: '결정적 만남', color: '#F9A825' },
  ],

  periods: [
    { id: 'pre',       label: '감금 이전 (1988)',    labelEn: 'PRE 1988',     shape: 'triangle' },
    { id: 'capture',   label: '감금 15년',           labelEn: 'CAPTIVITY',    shape: 'square'   },
    { id: 'release',   label: '해방·미도 (2003)',    labelEn: 'RELEASE',      shape: 'circle'   },
    { id: 'hunt',      label: '추적·단서',           labelEn: 'HUNT',         shape: 'pentagon' },
    { id: 'school',    label: '고교 회상 (1975)',    labelEn: 'SCHOOL 1975',  shape: 'hexagon'  },
    { id: 'reveal',    label: '진실의 방',           labelEn: 'TRUTH ROOM',   shape: 'diamond'  },
  ],

  points: [
    // 감금 이전
    { id: 'o1',  filmTime: 0,   storyTime: 1988, kind: 'emphasis', periodId: 'pre', label: '경찰서의 오대수' , image: './images/15_oldboy/o1-tmdb.jpg' },

    // 감금
    { id: 'o2',  filmTime: 5,   storyTime: 1988, kind: 'emphasis', periodId: 'capture', label: '호텔방 감금' , image: './images/15_oldboy/o2-tmdb.jpg' },
    { id: 'o3',  filmTime: 10,  storyTime: 1990, kind: 'emphasis', periodId: 'capture', label: 'TV와 아내 살해 누명' , image: './images/15_oldboy/o3-tmdb.jpg' },
    { id: 'o4',  filmTime: 14,  storyTime: 1995, kind: 'emphasis', periodId: 'capture', label: '벽화와 일기' , image: './images/15_oldboy/o4-tmdb.jpg' },
    { id: 'o5',  filmTime: 18,  storyTime: 2000, kind: 'emphasis', periodId: 'capture', label: '벽 뚫기' , image: './images/15_oldboy/o5-tmdb.jpg' },

    // 해방
    { id: 'o6',  filmTime: 22,  storyTime: 2003, kind: 'emphasis', periodId: 'release', label: '옥상의 해방' , image: './images/15_oldboy/o6-tmdb.jpg' },
    { id: 'o7',  filmTime: 28,  storyTime: 2003, kind: 'emphasis', periodId: 'release', label: '복어 식당과 산낙지' , image: './images/15_oldboy/o7-tmdb.jpg' },
    { id: 'o8',  filmTime: 32,  storyTime: 2003, kind: 'emphasis', periodId: 'release', eventId: 'encounter', label: '미도 만남' , image: './images/15_oldboy/o8-tmdb.jpg' },

    // 추적
    { id: 'o9',  filmTime: 40,  storyTime: 2003, kind: 'emphasis', periodId: 'hunt', label: '중국집의 만두 단서' , image: './images/15_oldboy/o9-tmdb.jpg' },
    { id: 'o10', filmTime: 48,  storyTime: 2003, kind: 'emphasis', periodId: 'hunt', label: '감금소 망치 복도' , image: './images/15_oldboy/o10-tmdb.jpg' },
    { id: 'o11', filmTime: 56,  storyTime: 2003, kind: 'emphasis', periodId: 'hunt', label: '의사와 최면 단서' , image: './images/15_oldboy/o11-tmdb.jpg' },

    // 고교 회상
    { id: 'o12', filmTime: 64,  storyTime: 1975, kind: 'emphasis', periodId: 'school', label: '고교 옥상' , image: './images/15_oldboy/o12-tmdb.jpg' },
    { id: 'o13', filmTime: 70,  storyTime: 1975, kind: 'emphasis', periodId: 'school', label: '이수아와 이우진' , image: './images/15_oldboy/o13-tmdb.jpg' },
    { id: 'o14', filmTime: 76,  storyTime: 1975, kind: 'emphasis', periodId: 'school', label: '소문 퍼뜨림' , image: './images/15_oldboy/o14-tmdb.jpg' },

    // 진실
    { id: 'o15', filmTime: 86,  storyTime: 2003, kind: 'emphasis', periodId: 'hunt',   label: '이우진 정체' , image: './images/15_oldboy/o15-tmdb.jpg' },
    { id: 'o16', filmTime: 96,  storyTime: 2003, kind: 'emphasis', periodId: 'reveal', label: '펜트하우스, 미도는 딸' , image: './images/15_oldboy/o16-tmdb.jpg' },
    { id: 'o17', filmTime: 104, storyTime: 2003, kind: 'emphasis', periodId: 'reveal', eventId: 'climax', label: '혀 자르기' , image: './images/15_oldboy/o17-tmdb.jpg' },
    { id: 'o18', filmTime: 110, storyTime: 2003, kind: 'emphasis', periodId: 'reveal', label: '엘리베이터의 자살' , image: './images/15_oldboy/o18-tmdb.jpg' },
    { id: 'o19', filmTime: 115, storyTime: 2003, kind: 'emphasis', periodId: 'reveal', label: '설원의 최면술사' , image: './images/15_oldboy/o19-tmdb.jpg' },
    { id: 'o20', filmTime: 119, storyTime: 2003, kind: 'emphasis', periodId: 'reveal', label: '미소의 의미' , image: './images/15_oldboy/o20-tmdb.jpg' },
  ],

  connections: [
    { from: 'o1',  to: 'o2',  kind: 'progress'  },
    { from: 'o2',  to: 'o3',  kind: 'progress'  },
    { from: 'o3',  to: 'o4',  kind: 'progress'  },
    { from: 'o4',  to: 'o5',  kind: 'progress'  },
    { from: 'o5',  to: 'o6',  kind: 'progress'  },
    { from: 'o6',  to: 'o7',  kind: 'progress'  },
    { from: 'o7',  to: 'o8',  kind: 'progress'  },
    { from: 'o8',  to: 'o9',  kind: 'progress'  },
    { from: 'o9',  to: 'o10', kind: 'progress'  },
    { from: 'o10', to: 'o11', kind: 'progress'  },
    { from: 'o11', to: 'o12', kind: 'flashback' },
    { from: 'o12', to: 'o13', kind: 'progress'  },
    { from: 'o13', to: 'o14', kind: 'progress'  },
    { from: 'o14', to: 'o15', kind: 'jump'      },
    { from: 'o15', to: 'o16', kind: 'progress'  },
    { from: 'o16', to: 'o17', kind: 'progress'  },
    { from: 'o17', to: 'o18', kind: 'progress'  },
    { from: 'o18', to: 'o19', kind: 'progress'  },
    { from: 'o19', to: 'o20', kind: 'progress'  },
  ],

  omissions: [],
};
