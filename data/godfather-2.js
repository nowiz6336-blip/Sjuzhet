// 대부 2 — 병렬 시간선 (비토 1901-25 + 마이클 1958-59)
// 22점 시범치 — 두 시간선 교차 시퀀스.

export const godfather2 = {
  id: 'godfather-2',
  title: '대부 2',
  titleEn: 'The Godfather Part II',
  director: '프랜시스 포드 코폴라',
  directorEn: 'Francis Ford Coppola',
  year: 1974,
  runtime: 202,
  type: 'multiple-timeline',
  totalShots: 1050,
  poster: './images/13_godfather-2/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1901,
    max: 1959,
    note: '비토 부상(1901-25) + 마이클 몰락(1958-59) 교차.',
  },

  events: [
    { id: 'climax',    label: '제거',         color: '#E53935' },
    { id: 'encounter', label: '권력 장악',    color: '#F9A825' },
  ],

  periods: [
    { id: 'vito-young',   label: '비토 — 시칠리아 (1901)', labelEn: 'VITO SICILY', shape: 'triangle' },
    { id: 'vito-arrival', label: '비토 — 엘리스 섬',        labelEn: 'VITO ELLIS',  shape: 'square'   },
    { id: 'vito-ny',      label: '비토 — NY 부상',          labelEn: 'VITO NY',     shape: 'pentagon' },
    { id: 'vito-return',  label: '비토 — 시칠리아 복수',   labelEn: 'VITO RETURN', shape: 'hexagon'  },
    { id: 'mike-tahoe',   label: '마이클 — 타호 (1958)',   labelEn: 'MIKE TAHOE',  shape: 'circle'   },
    { id: 'mike-cuba',    label: '마이클 — 쿠바·NY',        labelEn: 'MIKE CUBA',   shape: 'diamond'  },
    { id: 'mike-trial',   label: '마이클 — 청문회',         labelEn: 'MIKE TRIAL',  shape: 'triangle' },
    { id: 'mike-loss',    label: '마이클 — 상실',           labelEn: 'MIKE LOSS',   shape: 'pentagon' },
  ],

  points: [
    // 비토 시작
    { id: 'g1',  filmTime: 0,   storyTime: 1901, kind: 'emphasis', periodId: 'vito-young',   label: '아버지 장례와 도주' , image: './images/13_godfather-2/g1-tmdb.jpg' },
    { id: 'g2',  filmTime: 8,   storyTime: 1901, kind: 'emphasis', periodId: 'vito-arrival', label: '엘리스 섬, 명명' , image: './images/13_godfather-2/g2-tmdb.jpg' },

    // 마이클 시작 (1958)
    { id: 'g3',  filmTime: 14,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-tahoe', label: '안소니 영성체 파티' , image: './images/13_godfather-2/g3-tmdb.jpg' },
    { id: 'g4',  filmTime: 22,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-tahoe', label: 'Pentangeli 면담' , image: './images/13_godfather-2/g4-tmdb.jpg' },
    { id: 'g5',  filmTime: 30,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-tahoe', label: '침실 암살 시도' , image: './images/13_godfather-2/g5-tmdb.jpg' },

    // 비토 NY 부상
    { id: 'g6',  filmTime: 40,  storyTime: 1917, kind: 'emphasis', periodId: 'vito-ny', label: '리틀 이탈리아의 가족' , image: './images/13_godfather-2/g6-tmdb.jpg' },
    { id: 'g7',  filmTime: 48,  storyTime: 1917, kind: 'emphasis', periodId: 'vito-ny', label: 'Clemenza와 Tessio' , image: './images/13_godfather-2/g7-tmdb.jpg' },
    { id: 'g8',  filmTime: 56,  storyTime: 1918, kind: 'emphasis', periodId: 'vito-ny', eventId: 'encounter', label: 'Fanucci 협박 거부' , image: './images/13_godfather-2/g8-tmdb.jpg' },
    { id: 'g9',  filmTime: 64,  storyTime: 1918, kind: 'emphasis', periodId: 'vito-ny', eventId: 'climax',    label: '옥상, Fanucci 제거' , image: './images/13_godfather-2/g9-tmdb.jpg' },

    // 마이클 — 쿠바
    { id: 'g10', filmTime: 75,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-cuba', label: '쿠바의 Hyman Roth' , image: './images/13_godfather-2/g10-tmdb.jpg' },
    { id: 'g11', filmTime: 85,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-cuba', label: '프레도의 배신 발각' , image: './images/13_godfather-2/g11-tmdb.jpg' },
    { id: 'g12', filmTime: 92,  storyTime: 1958, kind: 'emphasis', periodId: 'mike-cuba', label: '쿠바 혁명, 탈출' , image: './images/13_godfather-2/g12-tmdb.jpg' },

    // 비토 — 시칠리아 복귀
    { id: 'g13', filmTime: 105, storyTime: 1925, kind: 'emphasis', periodId: 'vito-return', label: '시칠리아 도착' , image: './images/13_godfather-2/g13-tmdb.jpg' },
    { id: 'g14', filmTime: 112, storyTime: 1925, kind: 'emphasis', periodId: 'vito-return', eventId: 'climax', label: 'Ciccio 복수' , image: './images/13_godfather-2/g14-tmdb.jpg' },

    // 마이클 — 청문회
    { id: 'g15', filmTime: 125, storyTime: 1959, kind: 'emphasis', periodId: 'mike-trial', label: '상원 청문회' , image: './images/13_godfather-2/g15-tmdb.jpg' },
    { id: 'g16', filmTime: 135, storyTime: 1959, kind: 'emphasis', periodId: 'mike-trial', label: 'Pentangeli의 침묵' , image: './images/13_godfather-2/g16-tmdb.jpg' },
    { id: 'g17', filmTime: 145, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss',  label: 'Kay의 낙태 고백' , image: './images/13_godfather-2/g17-tmdb.jpg' },
    { id: 'g18', filmTime: 155, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss',  label: '어머니 사망' , image: './images/13_godfather-2/g18-tmdb.jpg' },

    // 마지막 제거
    { id: 'g19', filmTime: 170, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss', eventId: 'climax', label: '공항, Roth 제거' , image: './images/13_godfather-2/g19-tmdb.jpg' },
    { id: 'g20', filmTime: 180, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss', eventId: 'climax', label: 'Pentangeli 자살' , image: './images/13_godfather-2/g20-tmdb.jpg' },
    { id: 'g21', filmTime: 190, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss', eventId: 'climax', label: '호수의 프레도 처형' , image: './images/13_godfather-2/g21-tmdb.jpg' },
    { id: 'g22', filmTime: 200, storyTime: 1959, kind: 'emphasis', periodId: 'mike-loss', label: '마이클 홀로' , image: './images/13_godfather-2/g22-tmdb.jpg' },
  ],

  connections: [
    { from: 'g1',  to: 'g2',  kind: 'progress'  },
    { from: 'g2',  to: 'g3',  kind: 'jump'      },
    { from: 'g3',  to: 'g4',  kind: 'progress'  },
    { from: 'g4',  to: 'g5',  kind: 'progress'  },
    { from: 'g5',  to: 'g6',  kind: 'flashback' },
    { from: 'g6',  to: 'g7',  kind: 'progress'  },
    { from: 'g7',  to: 'g8',  kind: 'progress'  },
    { from: 'g8',  to: 'g9',  kind: 'progress'  },
    { from: 'g9',  to: 'g10', kind: 'jump'      },
    { from: 'g10', to: 'g11', kind: 'progress'  },
    { from: 'g11', to: 'g12', kind: 'progress'  },
    { from: 'g12', to: 'g13', kind: 'flashback' },
    { from: 'g13', to: 'g14', kind: 'progress'  },
    { from: 'g14', to: 'g15', kind: 'jump'      },
    { from: 'g15', to: 'g16', kind: 'progress'  },
    { from: 'g16', to: 'g17', kind: 'progress'  },
    { from: 'g17', to: 'g18', kind: 'progress'  },
    { from: 'g18', to: 'g19', kind: 'progress'  },
    { from: 'g19', to: 'g20', kind: 'progress'  },
    { from: 'g20', to: 'g21', kind: 'progress'  },
    { from: 'g21', to: 'g22', kind: 'progress'  },
  ],

  omissions: [],
};
