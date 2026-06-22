// 라 제테 — 정지 사진 몽타주 (28분, 시간 폐쇄 고리)
// 14점 시범치 — 거의 모두 still photographs.

export const laJetee = {
  id: 'la-jetee',
  title: '라 제테',
  titleEn: 'La Jetée',
  director: '크리스 마커',
  directorEn: 'Chris Marker',
  year: 1962,
  runtime: 28,
  type: 'memory-collage',
  totalShots: 410,
  poster: './images/19_la-jetee/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1960,
    max: 2020,
    note: '핵전쟁 후 미래에서 과거 회상 + 자기 죽음 목격.',
  },

  events: [
    { id: 'climax',    label: '자기 죽음 목격', color: '#E53935' },
    { id: 'encounter', label: '여자와의 만남',  color: '#F9A825' },
  ],

  periods: [
    { id: 'orly1',   label: '오를리 (어린 시절, 1960)', labelEn: 'ORLY YOUNG', shape: 'triangle' },
    { id: 'present', label: '지하 실험 (1980경)',       labelEn: 'PRESENT',    shape: 'circle'   },
    { id: 'past',    label: '과거 (재방문)',             labelEn: 'PAST',       shape: 'square'   },
    { id: 'future',  label: '미래 (구원 요청)',          labelEn: 'FUTURE',     shape: 'diamond'  },
    { id: 'loop',    label: '시간 폐쇄',                 labelEn: 'LOOP',       shape: 'pentagon' },
  ],

  points: [
    { id: 'j1',  filmTime: 0,  storyTime: 1960, kind: 'emphasis', periodId: 'orly1',   label: '오를리 부두' , image: './images/19_la-jetee/j1-tmdb.jpg' },
    { id: 'j2',  filmTime: 3,  storyTime: 1980, kind: 'emphasis', periodId: 'present', label: '핵전쟁 후 폐허' , image: './images/19_la-jetee/j2-tmdb.jpg' },
    { id: 'j3',  filmTime: 5,  storyTime: 1980, kind: 'emphasis', periodId: 'present', label: '지하 감옥과 실험' , image: './images/19_la-jetee/j3-tmdb.jpg' },
    { id: 'j4',  filmTime: 7,  storyTime: 1980, kind: 'emphasis', periodId: 'present', label: '실험과 기억' , image: './images/19_la-jetee/j4-tmdb.jpg' },
    { id: 'j5',  filmTime: 9,  storyTime: 1960, kind: 'emphasis', periodId: 'past',    eventId: 'encounter', label: '부두의 여자' , image: './images/19_la-jetee/j5-tmdb.jpg' },
    { id: 'j6',  filmTime: 12, storyTime: 1960, kind: 'emphasis', periodId: 'past',    label: '박물관과 친밀' , image: './images/19_la-jetee/j6-tmdb.jpg' },
    { id: 'j7',  filmTime: 14, storyTime: 1960, kind: 'emphasis', periodId: 'past',    label: '잠든 여자' , image: './images/19_la-jetee/j7-tmdb.jpg' },
    { id: 'j8',  filmTime: 17, storyTime: 1960, kind: 'emphasis', periodId: 'past',    label: '공원의 순간' , image: './images/19_la-jetee/j8-tmdb.jpg' },
    { id: 'j9',  filmTime: 19, storyTime: 1960, kind: 'emphasis', periodId: 'past',    label: '동물원의 박제' , image: './images/19_la-jetee/j9-tmdb.jpg' },
    { id: 'j10', filmTime: 21, storyTime: 2020, kind: 'emphasis', periodId: 'future',  label: '미래와 통신' , image: './images/19_la-jetee/j10-tmdb.jpg' },
    { id: 'j11', filmTime: 23, storyTime: 2020, kind: 'emphasis', periodId: 'future',  label: '미래인과 에너지' , image: './images/19_la-jetee/j11-tmdb.jpg' },
    { id: 'j12', filmTime: 25, storyTime: 1980, kind: 'emphasis', periodId: 'present', label: '귀환과 처형' , image: './images/19_la-jetee/j12-tmdb.jpg' },
    { id: 'j13', filmTime: 26, storyTime: 1960, kind: 'emphasis', periodId: 'loop',    label: '미래인과 과거 도주' , image: './images/19_la-jetee/j13-tmdb.jpg' },
    { id: 'j14', filmTime: 27, storyTime: 1960, kind: 'emphasis', periodId: 'loop',    eventId: 'climax', label: '오를리, 자기 죽음' , image: './images/19_la-jetee/j14-tmdb.jpg' },
  ],

  connections: [
    { from: 'j1',  to: 'j2',  kind: 'jump'      },
    { from: 'j2',  to: 'j3',  kind: 'progress'  },
    { from: 'j3',  to: 'j4',  kind: 'progress'  },
    { from: 'j4',  to: 'j5',  kind: 'flashback' },
    { from: 'j5',  to: 'j6',  kind: 'progress'  },
    { from: 'j6',  to: 'j7',  kind: 'progress'  },
    { from: 'j7',  to: 'j8',  kind: 'progress'  },
    { from: 'j8',  to: 'j9',  kind: 'progress'  },
    { from: 'j9',  to: 'j10', kind: 'jump'      },
    { from: 'j10', to: 'j11', kind: 'progress'  },
    { from: 'j11', to: 'j12', kind: 'flashback' },
    { from: 'j12', to: 'j13', kind: 'flashback' },
    { from: 'j13', to: 'j14', kind: 'progress'  },
  ],

  omissions: [],
};
