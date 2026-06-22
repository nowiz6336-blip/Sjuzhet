// 거울 — Memory (자전적 기억, 시·꿈·뉴스 영상 콜라주)
// TODO: filmTime 정밀 측정 필요.

export const mirror = {
  id: 'mirror',
  title: '거울',
  titleEn: 'Mirror',
  director: '안드레이 타르콥스키',
  directorEn: 'Andrei Tarkovsky',
  year: 1975,
  runtime: 107,
  type: 'memory-collage',
  totalShots: 200,
  poster: './images/40_mirror/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1935,
    max: 1975,
    note: '1935~1975 회상 + 뉴스릴 콜라주.',
  },

  events: [
    { id: 'mom',   label: '엄마 회상',     color: '#F9A825' },
    { id: 'news',  label: '뉴스릴 (역사)', color: '#1E88E5' },
    { id: 'wife',  label: '아내/이혼',    color: '#E53935' },
  ],

  periods: [
    { id: 'child',  label: '어린 시절',    labelEn: 'CHILDHOOD', shape: 'triangle' },
    { id: 'war',    label: '전쟁',         labelEn: 'WAR',       shape: 'square'   },
    { id: 'adult',  label: '현재 — 결혼',  labelEn: 'ADULT',     shape: 'circle'   },
    { id: 'news',   label: '뉴스릴',      labelEn: 'NEWSREEL',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1975, kind: 'emphasis', periodId: 'adult',                       label: 'TV 다큐, 소년 치유' , image: './images/40_mirror/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 1935, kind: 'emphasis', periodId: 'child',  eventId: 'mom',     label: '시골집, 의사와 엄마' , image: './images/40_mirror/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 1940, kind: 'emphasis', periodId: 'child',                       label: '불타는 곳간' , image: './images/40_mirror/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32,  storyTime: 1975, kind: 'emphasis', periodId: 'adult',  eventId: 'wife',   label: '아내와의 전화' , image: './images/40_mirror/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45,  storyTime: 1942, kind: 'emphasis', periodId: 'war',    eventId: 'news',   label: '스페인 내전 뉴스' , image: './images/40_mirror/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58,  storyTime: 1942, kind: 'emphasis', periodId: 'war',                         label: '인쇄소 오타 사고' , image: './images/40_mirror/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 70,  storyTime: 1945, kind: 'emphasis', periodId: 'war',    eventId: 'news',   label: '전쟁 종전 뉴스' , image: './images/40_mirror/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 82,  storyTime: 1935, kind: 'emphasis', periodId: 'child',                       label: '돌풍과 들판의 엄마' , image: './images/40_mirror/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95,  storyTime: 1975, kind: 'emphasis', periodId: 'adult',                       label: '의사의 진찰, 죽음 직전' , image: './images/40_mirror/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 104, storyTime: 1935, kind: 'emphasis', periodId: 'child',  eventId: 'mom',     label: '노년의 엄마와 어린 자기' , image: './images/40_mirror/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress'  },
    { from: 'p3', to: 'p4', kind: 'jump'      },
    { from: 'p4', to: 'p5', kind: 'jump'      },
    { from: 'p5', to: 'p6', kind: 'progress'  },
    { from: 'p6', to: 'p7', kind: 'progress'  },
    { from: 'p7', to: 'p8', kind: 'flashback' },
    { from: 'p8', to: 'p9', kind: 'jump'      },
    { from: 'p9', to: 'p10', kind: 'flashback'},
  ],

  omissions: [],
};
