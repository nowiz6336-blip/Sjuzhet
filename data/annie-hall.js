// 애니 홀 — 기억 에세이 (자유 연상, 카메라 향한 독백)
// 20점 시범치 — 어린시절·연애·결별·회고.

export const annieHall = {
  id: 'annie-hall',
  title: '애니 홀',
  titleEn: 'Annie Hall',
  director: '우디 앨런',
  directorEn: 'Woody Allen',
  year: 1977,
  runtime: 93,
  type: 'memory-collage',
  totalShots: 660,
  poster: './images/12_annie-hall/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1942,
    max: 1977,
    note: '결별 후 회고. 자유 연상 재배열 + 카메라 독백.',
  },

  events: [
    { id: 'climax',    label: '결별',     color: '#E53935' },
    { id: 'encounter', label: '첫 만남',  color: '#F9A825' },
  ],

  periods: [
    { id: 'now',       label: '회고 (1977)',     labelEn: 'PRESENT',    shape: 'circle'   },
    { id: 'childhood', label: '어린 시절 (1942~)', labelEn: 'CHILDHOOD',  shape: 'triangle' },
    { id: 'pre-annie', label: '애니 이전 (1974)',  labelEn: 'PRE-ANNIE',  shape: 'square'   },
    { id: 'meet',      label: '첫 만남 (1975)',    labelEn: 'FIRST MEET', shape: 'pentagon' },
    { id: 'relation',  label: '관계 (1975-76)',   labelEn: 'RELATION',   shape: 'diamond'  },
    { id: 'end',       label: '결별 (1976)',       labelEn: 'BREAKUP',    shape: 'hexagon'  },
  ],

  points: [
    // 카메라 향한 독백 — 액자
    { id: 'a1',  filmTime: 0,  storyTime: 1977, kind: 'emphasis', periodId: 'now', label: '결별의 고백' , image: './images/12_annie-hall/a1-tmdb.jpg' },
    { id: 'a2',  filmTime: 3,  storyTime: 1977, kind: 'emphasis', periodId: 'now', label: '"It was great"' , image: './images/12_annie-hall/a2-tmdb.jpg' },

    // 어린 시절
    { id: 'a3',  filmTime: 6,  storyTime: 1942, kind: 'emphasis', periodId: 'childhood', label: '롤러코스터 집' , image: './images/12_annie-hall/a3-tmdb.jpg' },
    { id: 'a4',  filmTime: 10, storyTime: 1948, kind: 'emphasis', periodId: 'childhood', label: '교실의 키스' , image: './images/12_annie-hall/a4-tmdb.jpg' },
    { id: 'a5',  filmTime: 14, storyTime: 1952, kind: 'emphasis', periodId: 'childhood', label: '"우주가 팽창"' , image: './images/12_annie-hall/a5-tmdb.jpg' },

    // 애니 이전 — 다른 관계
    { id: 'a6',  filmTime: 19, storyTime: 1972, kind: 'emphasis', periodId: 'pre-annie', label: '두 번의 결혼' , image: './images/12_annie-hall/a6-tmdb.jpg' },
    { id: 'a7',  filmTime: 24, storyTime: 1974, kind: 'emphasis', periodId: 'pre-annie', label: 'Allison과 정치 집회' , image: './images/12_annie-hall/a7-tmdb.jpg' },

    // 첫 만남
    { id: 'a8',  filmTime: 29, storyTime: 1975, kind: 'emphasis', periodId: 'meet', eventId: 'encounter', label: '테니스 코트의 만남' , image: './images/12_annie-hall/a8-tmdb.jpg' },
    { id: 'a9',  filmTime: 33, storyTime: 1975, kind: 'emphasis', periodId: 'meet', label: '"La di da"' , image: './images/12_annie-hall/a9-tmdb.jpg' },
    { id: 'a10', filmTime: 38, storyTime: 1975, kind: 'emphasis', periodId: 'meet', label: '옥상의 자막 대화' , image: './images/12_annie-hall/a10-tmdb.jpg' },

    // 관계
    { id: 'a11', filmTime: 43, storyTime: 1975, kind: 'emphasis', periodId: 'relation', label: '바닷가재 사건' , image: './images/12_annie-hall/a11-tmdb.jpg' },
    { id: 'a12', filmTime: 48, storyTime: 1975, kind: 'emphasis', periodId: 'relation', label: '극장의 McLuhan' , image: './images/12_annie-hall/a12-tmdb.jpg' },
    { id: 'a13', filmTime: 54, storyTime: 1976, kind: 'emphasis', periodId: 'relation', label: '서점의 죽음' , image: './images/12_annie-hall/a13-tmdb.jpg' },
    { id: 'a14', filmTime: 59, storyTime: 1976, kind: 'emphasis', periodId: 'relation', label: '거미와 도움 요청' , image: './images/12_annie-hall/a14-tmdb.jpg' },
    { id: 'a15', filmTime: 64, storyTime: 1976, kind: 'emphasis', periodId: 'relation', label: '애니의 가족' , image: './images/12_annie-hall/a15-tmdb.jpg' },

    // 결별
    { id: 'a16', filmTime: 70, storyTime: 1976, kind: 'emphasis', periodId: 'end', label: 'LA의 Tony Lacey' , image: './images/12_annie-hall/a16-tmdb.jpg' },
    { id: 'a17', filmTime: 75, storyTime: 1976, kind: 'emphasis', periodId: 'end', eventId: 'climax', label: '첫 결별' , image: './images/12_annie-hall/a17-tmdb.jpg' },
    { id: 'a18', filmTime: 80, storyTime: 1976, kind: 'emphasis', periodId: 'end', label: '실패한 재결합' , image: './images/12_annie-hall/a18-tmdb.jpg' },
    { id: 'a19', filmTime: 85, storyTime: 1977, kind: 'emphasis', periodId: 'now', label: '연극의 다시 쓰기' , image: './images/12_annie-hall/a19-tmdb.jpg' },
    { id: 'a20', filmTime: 90, storyTime: 1977, kind: 'emphasis', periodId: 'now', label: '"We need the eggs"' , image: './images/12_annie-hall/a20-tmdb.jpg' },
  ],

  connections: [
    { from: 'a1',  to: 'a2',  kind: 'progress'  },
    { from: 'a2',  to: 'a3',  kind: 'flashback' },
    { from: 'a3',  to: 'a4',  kind: 'progress'  },
    { from: 'a4',  to: 'a5',  kind: 'progress'  },
    { from: 'a5',  to: 'a6',  kind: 'jump'      },
    { from: 'a6',  to: 'a7',  kind: 'progress'  },
    { from: 'a7',  to: 'a8',  kind: 'progress'  },
    { from: 'a8',  to: 'a9',  kind: 'progress'  },
    { from: 'a9',  to: 'a10', kind: 'progress'  },
    { from: 'a10', to: 'a11', kind: 'progress'  },
    { from: 'a11', to: 'a12', kind: 'progress'  },
    { from: 'a12', to: 'a13', kind: 'progress'  },
    { from: 'a13', to: 'a14', kind: 'progress'  },
    { from: 'a14', to: 'a15', kind: 'progress'  },
    { from: 'a15', to: 'a16', kind: 'progress'  },
    { from: 'a16', to: 'a17', kind: 'progress'  },
    { from: 'a17', to: 'a18', kind: 'progress'  },
    { from: 'a18', to: 'a19', kind: 'jump'      },
    { from: 'a19', to: 'a20', kind: 'progress'  },
  ],

  omissions: [],
};
