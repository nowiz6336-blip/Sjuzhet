// 포레스트 검프 — 액자식 압축 (벤치 반복 + 1944~1981 압축 회상)
// 24점 시범치 — 액자 진입/이탈 + 시기별 핵심 사건.

export const forrestGump = {
  id: 'forrest-gump',
  title: '포레스트 검프',
  titleEn: 'Forrest Gump',
  director: '로버트 저메키스',
  directorEn: 'Robert Zemeckis',
  year: 1994,
  runtime: 142,
  type: 'frame-narrative',
  totalShots: 1300,
  poster: './images/05_forrest-gump/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1944,
    max: 1981,
    note: '37년 압축 + 벤치 액자(1981) 반복 → 현재 수렴.',
  },

  events: [
    { id: 'encounter', label: '제니',        color: '#F9A825' },
    { id: 'climax',    label: '제니의 죽음', color: '#E53935' },
  ],

  periods: [
    { id: 'bench',      label: '벤치 (1981, 액자)',    labelEn: 'BENCH 1981',  shape: 'circle'   },
    { id: 'child',      label: '어린 시절 (1950s)',     labelEn: 'CHILDHOOD',   shape: 'triangle' },
    { id: 'college',    label: '대학·풋볼 (1960s)',     labelEn: 'COLLEGE',     shape: 'square'   },
    { id: 'army',       label: '베트남 (1967-69)',      labelEn: 'VIETNAM',     shape: 'diamond'  },
    { id: 'pingpong',   label: '핑퐁·중국 (1970s)',     labelEn: 'PINGPONG',    shape: 'pentagon' },
    { id: 'shrimp',     label: '새우잡이 (1970s)',      labelEn: 'SHRIMP',      shape: 'hexagon'  },
    { id: 'run',        label: '대륙 횡단 (1978-80)',   labelEn: 'RUNNING',     shape: 'triangle' },
    { id: 'jenny-home', label: '제니의 집 (1981)',      labelEn: 'JENNY HOME',  shape: 'pentagon' },
  ],

  points: [
    // 벤치 액자 1 — 시작
    { id: 'f1',  filmTime: 0,   storyTime: 1981, kind: 'emphasis', periodId: 'bench', label: '벤치 위 깃털' , image: './images/05_forrest-gump/f1-tmdb.jpg' },
    { id: 'f2',  filmTime: 4,   storyTime: 1981, kind: 'emphasis', periodId: 'bench', label: '첫 청취자' , image: './images/05_forrest-gump/f2-tmdb.jpg' },

    // 어린 시절
    { id: 'f3',  filmTime: 8,   storyTime: 1951, kind: 'emphasis', periodId: 'child', label: '다리 보조기' , image: './images/05_forrest-gump/f3-tmdb.jpg' },
    { id: 'f4',  filmTime: 13,  storyTime: 1955, kind: 'emphasis', periodId: 'child', eventId: 'encounter', label: '버스의 제니' , image: './images/05_forrest-gump/f4-tmdb.jpg' },
    { id: 'f5',  filmTime: 18,  storyTime: 1956, kind: 'emphasis', periodId: 'child', label: '달리기, 부서진 보조기' , image: './images/05_forrest-gump/f5-tmdb.jpg' },

    // 벤치 액자 2
    { id: 'f6',  filmTime: 22,  storyTime: 1981, kind: 'emphasis', periodId: 'bench', label: '새 청취자' , image: './images/05_forrest-gump/f6-tmdb.jpg' },

    // 대학·풋볼
    { id: 'f7',  filmTime: 27,  storyTime: 1962, kind: 'emphasis', periodId: 'college', label: '풋볼 스카우트' , image: './images/05_forrest-gump/f7-tmdb.jpg' },
    { id: 'f8',  filmTime: 33,  storyTime: 1965, kind: 'emphasis', periodId: 'college', eventId: 'encounter', label: '대학에서 제니 재회' , image: './images/05_forrest-gump/f8-tmdb.jpg' },

    // 베트남
    { id: 'f9',  filmTime: 42,  storyTime: 1967, kind: 'emphasis', periodId: 'army', label: '입대와 Bubba' , image: './images/05_forrest-gump/f9-tmdb.jpg' },
    { id: 'f10', filmTime: 50,  storyTime: 1968, kind: 'emphasis', periodId: 'army', label: '베트남 도착' , image: './images/05_forrest-gump/f10-tmdb.jpg' },
    { id: 'f11', filmTime: 56,  storyTime: 1968, kind: 'emphasis', periodId: 'army', label: 'Dan 구출, Bubba 사망' , image: './images/05_forrest-gump/f11-tmdb.jpg' },
    { id: 'f12', filmTime: 62,  storyTime: 1969, kind: 'emphasis', periodId: 'army', eventId: 'encounter', label: '워싱턴 평화집회' , image: './images/05_forrest-gump/f12-tmdb.jpg' },

    // 벤치 액자 3
    { id: 'f13', filmTime: 70,  storyTime: 1981, kind: 'emphasis', periodId: 'bench', label: '한낮의 벤치' , image: './images/05_forrest-gump/f13-tmdb.jpg' },

    // 핑퐁/중국
    { id: 'f14', filmTime: 75,  storyTime: 1971, kind: 'emphasis', periodId: 'pingpong', label: '핑퐁 외교' , image: './images/05_forrest-gump/f14-tmdb.jpg' },
    { id: 'f15', filmTime: 80,  storyTime: 1972, kind: 'emphasis', periodId: 'pingpong', label: 'Dan 재회' , image: './images/05_forrest-gump/f15-tmdb.jpg' },

    // 새우잡이
    { id: 'f16', filmTime: 86,  storyTime: 1974, kind: 'emphasis', periodId: 'shrimp', label: '새우 사업' , image: './images/05_forrest-gump/f16-tmdb.jpg' },
    { id: 'f17', filmTime: 92,  storyTime: 1975, kind: 'emphasis', periodId: 'shrimp', label: '허리케인과 성공' , image: './images/05_forrest-gump/f17-tmdb.jpg' },
    { id: 'f18', filmTime: 98,  storyTime: 1977, kind: 'emphasis', periodId: 'shrimp', label: '엄마 사망' , image: './images/05_forrest-gump/f18-tmdb.jpg' },
    { id: 'f19', filmTime: 105, storyTime: 1977, kind: 'emphasis', periodId: 'shrimp', eventId: 'encounter', label: '제니와의 동거' , image: './images/05_forrest-gump/f19-tmdb.jpg' },

    // 달리기
    { id: 'f20', filmTime: 115, storyTime: 1978, kind: 'emphasis', periodId: 'run', label: '대륙 횡단 달리기' , image: './images/05_forrest-gump/f20-tmdb.jpg' },
    { id: 'f21', filmTime: 122, storyTime: 1980, kind: 'emphasis', periodId: 'run', label: '"이제 집에 갈래"' , image: './images/05_forrest-gump/f21-tmdb.jpg' },

    // 벤치 액자 4 — 현재 수렴
    { id: 'f22', filmTime: 128, storyTime: 1981, kind: 'emphasis', periodId: 'bench', label: '제니의 편지' , image: './images/05_forrest-gump/f22-tmdb.jpg' },

    // 제니의 집 (현재)
    { id: 'f23', filmTime: 132, storyTime: 1981, kind: 'emphasis', periodId: 'jenny-home', label: '아들과의 만남' , image: './images/05_forrest-gump/f23-tmdb.jpg' },
    { id: 'f24', filmTime: 138, storyTime: 1981, kind: 'emphasis', periodId: 'jenny-home', eventId: 'climax', label: '제니의 결혼과 죽음' , image: './images/05_forrest-gump/f24-tmdb.jpg' },
    { id: 'f25', filmTime: 141, storyTime: 1981, kind: 'emphasis', periodId: 'jenny-home', label: '아들의 등교, 깃털' , image: './images/05_forrest-gump/f25-tmdb.jpg' },
  ],

  connections: [
    { from: 'f1',  to: 'f2',  kind: 'progress'  },
    { from: 'f2',  to: 'f3',  kind: 'flashback' },
    { from: 'f3',  to: 'f4',  kind: 'progress'  },
    { from: 'f4',  to: 'f5',  kind: 'progress'  },
    { from: 'f5',  to: 'f6',  kind: 'jump'      },
    { from: 'f6',  to: 'f7',  kind: 'flashback' },
    { from: 'f7',  to: 'f8',  kind: 'progress'  },
    { from: 'f8',  to: 'f9',  kind: 'progress'  },
    { from: 'f9',  to: 'f10', kind: 'progress'  },
    { from: 'f10', to: 'f11', kind: 'progress'  },
    { from: 'f11', to: 'f12', kind: 'progress'  },
    { from: 'f12', to: 'f13', kind: 'jump'      },
    { from: 'f13', to: 'f14', kind: 'flashback' },
    { from: 'f14', to: 'f15', kind: 'progress'  },
    { from: 'f15', to: 'f16', kind: 'progress'  },
    { from: 'f16', to: 'f17', kind: 'progress'  },
    { from: 'f17', to: 'f18', kind: 'progress'  },
    { from: 'f18', to: 'f19', kind: 'progress'  },
    { from: 'f19', to: 'f20', kind: 'progress'  },
    { from: 'f20', to: 'f21', kind: 'progress'  },
    { from: 'f21', to: 'f22', kind: 'progress'  },
    { from: 'f22', to: 'f23', kind: 'progress'  },
    { from: 'f23', to: 'f24', kind: 'progress'  },
    { from: 'f24', to: 'f25', kind: 'progress'  },
  ],

  omissions: [],
};
