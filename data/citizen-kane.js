// 시민 케인 — 액자식 회상 (사망 → 뉴스릴 → 5명의 증언)
// 18점 시범치 — 액자 진입/이탈 + 시기별 증언별 점.

export const citizenKane = {
  id: 'citizen-kane',
  title: '시민 케인',
  titleEn: 'Citizen Kane',
  director: '오슨 웰스',
  directorEn: 'Orson Welles',
  year: 1941,
  runtime: 119,
  type: 'frame-narrative',
  totalShots: 540,
  poster: './images/06_citizen-kane/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1871,
    max: 1941,
    note: '1941 사망 → 뉴스릴 → 5인 증언으로 1871까지 역행.',
  },

  events: [
    { id: 'climax',    label: '사망 (Rosebud)', color: '#E53935' },
    { id: 'encounter', label: '권력 정점',       color: '#F9A825' },
  ],

  periods: [
    { id: 'death',     label: '임종 (1941)',        labelEn: 'DEATH 1941',  shape: 'circle'   },
    { id: 'newsreel',  label: '뉴스릴 부고',          labelEn: 'NEWSREEL',    shape: 'square'   },
    { id: 'youth',     label: '어린 시절 (1871-91)', labelEn: 'YOUTH',       shape: 'triangle' },
    { id: 'rise',      label: 'NY 상승 (1892-1900)', labelEn: 'RISE',        shape: 'diamond'  },
    { id: 'tycoon',    label: '신문 황제 (1900s)',   labelEn: 'TYCOON',      shape: 'pentagon' },
    { id: 'politics',  label: '정치·스캔들 (1909)', labelEn: 'POLITICS',    shape: 'hexagon'  },
    { id: 'decline',   label: '쇠락 (1925-)',       labelEn: 'DECLINE',     shape: 'triangle' },
  ],

  points: [
    // 액자 — 임종
    { id: 'k1',  filmTime: 0,   storyTime: 1941, kind: 'emphasis', periodId: 'death', eventId: 'climax', label: 'Rosebud와 스노우 글로브' , image: './images/06_citizen-kane/k1-tmdb.jpg' },

    // 뉴스릴 부고
    { id: 'k2',  filmTime: 4,   storyTime: 1941, kind: 'emphasis', periodId: 'newsreel', label: '뉴스릴 부고' , image: './images/06_citizen-kane/k2-tmdb.jpg' },
    { id: 'k3',  filmTime: 12,  storyTime: 1941, kind: 'emphasis', periodId: 'newsreel', label: 'Rosebud 추적 의뢰' , image: './images/06_citizen-kane/k3-tmdb.jpg' },

    // 증언 1 — Thatcher의 회고록
    { id: 'k4',  filmTime: 18,  storyTime: 1871, kind: 'emphasis', periodId: 'youth', label: '눈밭과 썰매' , image: './images/06_citizen-kane/k4-tmdb.jpg' },
    { id: 'k5',  filmTime: 24,  storyTime: 1880, kind: 'emphasis', periodId: 'youth', label: '상속과 이별' , image: './images/06_citizen-kane/k5-tmdb.jpg' },
    { id: 'k6',  filmTime: 30,  storyTime: 1890, kind: 'emphasis', periodId: 'youth', label: 'Thatcher와 청년기' , image: './images/06_citizen-kane/k6-tmdb.jpg' },

    // 증언 2 — Bernstein
    { id: 'k7',  filmTime: 38,  storyTime: 1892, kind: 'emphasis', periodId: 'rise', label: 'Inquirer 인수' , image: './images/06_citizen-kane/k7-tmdb.jpg' },
    { id: 'k8',  filmTime: 45,  storyTime: 1895, kind: 'emphasis', periodId: 'rise', label: '원칙 선언문' , image: './images/06_citizen-kane/k8-tmdb.jpg' },
    { id: 'k9',  filmTime: 52,  storyTime: 1898, kind: 'emphasis', periodId: 'tycoon', label: '신문 전쟁, 부수 정상' , image: './images/06_citizen-kane/k9-tmdb.jpg' },

    // 증언 3 — Leland (옛 친구)
    { id: 'k10', filmTime: 60,  storyTime: 1900, kind: 'emphasis', periodId: 'tycoon', label: '에밀리와 결혼' , image: './images/06_citizen-kane/k10-tmdb.jpg' },
    { id: 'k11', filmTime: 68,  storyTime: 1905, kind: 'emphasis', periodId: 'tycoon', label: '식탁의 균열' , image: './images/06_citizen-kane/k11-tmdb.jpg' },
    { id: 'k12', filmTime: 75,  storyTime: 1908, kind: 'emphasis', periodId: 'politics', label: 'Susan과의 만남' , image: './images/06_citizen-kane/k12-tmdb.jpg' },
    { id: 'k13', filmTime: 82,  storyTime: 1909, kind: 'emphasis', periodId: 'politics', eventId: 'encounter', label: '주지사 유세' , image: './images/06_citizen-kane/k13-tmdb.jpg' },
    { id: 'k14', filmTime: 88,  storyTime: 1909, kind: 'emphasis', periodId: 'politics', label: '스캔들과 패배' , image: './images/06_citizen-kane/k14-tmdb.jpg' },

    // 증언 4 — Susan
    { id: 'k15', filmTime: 95,  storyTime: 1915, kind: 'emphasis', periodId: 'decline', label: 'Susan의 오페라 실패' , image: './images/06_citizen-kane/k15-tmdb.jpg' },
    { id: 'k16', filmTime: 102, storyTime: 1925, kind: 'emphasis', periodId: 'decline', label: '제너두의 고독' , image: './images/06_citizen-kane/k16-tmdb.jpg' },
    { id: 'k17', filmTime: 108, storyTime: 1932, kind: 'emphasis', periodId: 'decline', label: 'Susan 떠남, 방 파괴' , image: './images/06_citizen-kane/k17-tmdb.jpg' },

    // 결말 — 액자 회귀
    { id: 'k18', filmTime: 116, storyTime: 1941, kind: 'emphasis', periodId: 'death', eventId: 'climax', label: '썰매 소각, Rosebud' , image: './images/06_citizen-kane/k18-tmdb.jpg' },
  ],

  connections: [
    { from: 'k1',  to: 'k2',  kind: 'progress'  },
    { from: 'k2',  to: 'k3',  kind: 'progress'  },
    { from: 'k3',  to: 'k4',  kind: 'flashback' },
    { from: 'k4',  to: 'k5',  kind: 'progress'  },
    { from: 'k5',  to: 'k6',  kind: 'progress'  },
    { from: 'k6',  to: 'k7',  kind: 'jump'      },
    { from: 'k7',  to: 'k8',  kind: 'progress'  },
    { from: 'k8',  to: 'k9',  kind: 'progress'  },
    { from: 'k9',  to: 'k10', kind: 'jump'      },
    { from: 'k10', to: 'k11', kind: 'progress'  },
    { from: 'k11', to: 'k12', kind: 'progress'  },
    { from: 'k12', to: 'k13', kind: 'progress'  },
    { from: 'k13', to: 'k14', kind: 'progress'  },
    { from: 'k14', to: 'k15', kind: 'jump'      },
    { from: 'k15', to: 'k16', kind: 'progress'  },
    { from: 'k16', to: 'k17', kind: 'progress'  },
    { from: 'k17', to: 'k18', kind: 'progress'  },
  ],

  omissions: [],
};
