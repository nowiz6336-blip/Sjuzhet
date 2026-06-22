// 이터널 선샤인 — 역행 기억 (삭제 순서로 거꾸로)
// 20점 시범치 — 기억 단계별 + 현재/시술/꿈 구간.

export const eternalSunshine = {
  id: 'eternal-sunshine',
  title: '이터널 선샤인',
  titleEn: 'Eternal Sunshine of the Spotless Mind',
  director: '미셸 공드리',
  directorEn: 'Michel Gondry',
  year: 2004,
  runtime: 108,
  type: 'reverse-chronology',
  totalShots: 1200,
  poster: './images/08_eternal-sunshine/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 24,
    note: '시술 중 기억 최근→과거 역행 + 현재 복귀.',
  },

  events: [
    { id: 'climax',    label: '기억 삭제',   color: '#E53935' },
    { id: 'encounter', label: '첫 만남',     color: '#F9A825' },
  ],

  periods: [
    { id: 'present',   label: '현재 (재만남)',      labelEn: 'PRESENT',    shape: 'circle'   },
    { id: 'erase',     label: '삭제 시술 중',       labelEn: 'ERASURE',    shape: 'diamond'  },
    { id: 'recent',    label: '결별 직전 (~24개월)', labelEn: 'BREAKUP',    shape: 'square'   },
    { id: 'mid',       label: '관계 중반 (~14개월)', labelEn: 'MID',        shape: 'pentagon' },
    { id: 'happy',     label: '관계 정점 (~8개월)',  labelEn: 'HAPPY',      shape: 'triangle' },
    { id: 'first',     label: '첫 만남 (~2개월)',    labelEn: 'FIRST MEET', shape: 'hexagon'  },
  ],

  points: [
    // 오프닝 — 현재 (재만남, 사실은 결말이 앞으로)
    { id: 'e1',  filmTime: 0,   storyTime: 24, kind: 'emphasis', periodId: 'present', label: '기차에서의 만남' , image: './images/08_eternal-sunshine/e1-tmdb.jpg' },
    { id: 'e2',  filmTime: 5,   storyTime: 24, kind: 'emphasis', periodId: 'present', label: 'Montauk 해변' , image: './images/08_eternal-sunshine/e2-tmdb.jpg' },
    { id: 'e3',  filmTime: 12,  storyTime: 24, kind: 'emphasis', periodId: 'present', label: '얼어붙은 강' , image: './images/08_eternal-sunshine/e3-tmdb.jpg' },

    // 시술 시작
    { id: 'e4',  filmTime: 18,  storyTime: 23, kind: 'emphasis', periodId: 'erase', eventId: 'climax', label: 'Lacuna 시술 침대' , image: './images/08_eternal-sunshine/e4-tmdb.jpg' },

    // 기억 역행 시작 (최근 → 과거)
    { id: 'e5',  filmTime: 24,  storyTime: 22, kind: 'emphasis', periodId: 'recent', label: '차 안의 울음' , image: './images/08_eternal-sunshine/e5-tmdb.jpg' },
    { id: 'e6',  filmTime: 30,  storyTime: 21, kind: 'emphasis', periodId: 'recent', label: 'Tangerine 말다툼' , image: './images/08_eternal-sunshine/e6-tmdb.jpg' },
    { id: 'e7',  filmTime: 36,  storyTime: 19, kind: 'emphasis', periodId: 'recent', label: '아파트의 권태' , image: './images/08_eternal-sunshine/e7-tmdb.jpg' },

    { id: 'e8',  filmTime: 42,  storyTime: 16, kind: 'emphasis', periodId: 'mid', label: '머리 색 변화' , image: './images/08_eternal-sunshine/e8-tmdb.jpg' },
    { id: 'e9',  filmTime: 48,  storyTime: 14, kind: 'emphasis', periodId: 'mid', label: '식당, 청혼 이야기' , image: './images/08_eternal-sunshine/e9-tmdb.jpg' },
    { id: 'e10', filmTime: 54,  storyTime: 12, kind: 'emphasis', periodId: 'mid', label: 'Joel의 도주' , image: './images/08_eternal-sunshine/e10-tmdb.jpg' },

    { id: 'e11', filmTime: 60,  storyTime: 10, kind: 'emphasis', periodId: 'happy', label: '찰스강의 별' , image: './images/08_eternal-sunshine/e11-tmdb.jpg' },
    { id: 'e12', filmTime: 66,  storyTime: 8,  kind: 'emphasis', periodId: 'happy', label: '서점의 안식' , image: './images/08_eternal-sunshine/e12-tmdb.jpg' },
    { id: 'e13', filmTime: 72,  storyTime: 6,  kind: 'emphasis', periodId: 'happy', label: '코끼리 행렬' , image: './images/08_eternal-sunshine/e13-tmdb.jpg' },

    { id: 'e14', filmTime: 78,  storyTime: 4,  kind: 'emphasis', periodId: 'first', label: 'Mrs. Hamlyn' , image: './images/08_eternal-sunshine/e14-tmdb.jpg' },
    { id: 'e15', filmTime: 84,  storyTime: 3,  kind: 'emphasis', periodId: 'first', label: '주방의 어린 Joel' , image: './images/08_eternal-sunshine/e15-tmdb.jpg' },
    { id: 'e16', filmTime: 90,  storyTime: 2,  kind: 'emphasis', periodId: 'first', eventId: 'encounter', label: 'Montauk 첫 만남' , image: './images/08_eternal-sunshine/e16-tmdb.jpg' },
    { id: 'e17', filmTime: 96,  storyTime: 2,  kind: 'emphasis', periodId: 'first', label: '"Meet me in Montauk"' , image: './images/08_eternal-sunshine/e17-tmdb.jpg' },

    // 다시 현재로
    { id: 'e18', filmTime: 100, storyTime: 23, kind: 'emphasis', periodId: 'erase', label: '시술 종료' , image: './images/08_eternal-sunshine/e18-tmdb.jpg' },
    { id: 'e19', filmTime: 104, storyTime: 24, kind: 'emphasis', periodId: 'present', label: '테이프와 진실' , image: './images/08_eternal-sunshine/e19-tmdb.jpg' },
    { id: 'e20', filmTime: 107, storyTime: 24, kind: 'emphasis', periodId: 'present', label: '"Okay"' , image: './images/08_eternal-sunshine/e20-tmdb.jpg' },
  ],

  connections: [
    { from: 'e1',  to: 'e2',  kind: 'progress'  },
    { from: 'e2',  to: 'e3',  kind: 'progress'  },
    { from: 'e3',  to: 'e4',  kind: 'flashback' },
    { from: 'e4',  to: 'e5',  kind: 'flashback' },
    { from: 'e5',  to: 'e6',  kind: 'flashback' },
    { from: 'e6',  to: 'e7',  kind: 'flashback' },
    { from: 'e7',  to: 'e8',  kind: 'flashback' },
    { from: 'e8',  to: 'e9',  kind: 'flashback' },
    { from: 'e9',  to: 'e10', kind: 'flashback' },
    { from: 'e10', to: 'e11', kind: 'flashback' },
    { from: 'e11', to: 'e12', kind: 'flashback' },
    { from: 'e12', to: 'e13', kind: 'flashback' },
    { from: 'e13', to: 'e14', kind: 'flashback' },
    { from: 'e14', to: 'e15', kind: 'flashback' },
    { from: 'e15', to: 'e16', kind: 'flashback' },
    { from: 'e16', to: 'e17', kind: 'progress'  },
    { from: 'e17', to: 'e18', kind: 'jump'      },
    { from: 'e18', to: 'e19', kind: 'progress'  },
    { from: 'e19', to: 'e20', kind: 'progress'  },
  ],

  omissions: [],
};
