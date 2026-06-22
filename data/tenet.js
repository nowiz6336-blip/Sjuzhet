// 테넷 — 시간 협공 (정방향 + 역방향이 마주봄)
// 20점 시범치.

export const tenet = {
  id: 'tenet',
  title: '테넷',
  titleEn: 'Tenet',
  director: '크리스토퍼 놀란',
  directorEn: 'Christopher Nolan',
  year: 2020,
  runtime: 150,
  type: 'time-travel',
  totalShots: 1640,
  poster: './images/18_tenet/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 14,
    note: '정/역방향 동시 통과 + pincer movement.',
  },

  events: [
    { id: 'climax',    label: '협공 정점', color: '#E53935' },
    { id: 'encounter', label: '시간 역행', color: '#F9A825' },
  ],

  periods: [
    { id: 'fwd1', label: '정방향 — 초기 (1-3일)',   labelEn: 'FWD EARLY', shape: 'circle'   },
    { id: 'fwd2', label: '정방향 — 중반 (4-7일)',   labelEn: 'FWD MID',   shape: 'square'   },
    { id: 'inv',  label: '역방향 구간 (8-5일)',     labelEn: 'INVERTED',  shape: 'diamond'  },
    { id: 'pin',  label: '협공 작전 (Stalsk-12)',   labelEn: 'PINCER',    shape: 'triangle' },
    { id: 'end',  label: '결말·로비 회귀',          labelEn: 'END',       shape: 'pentagon' },
  ],

  points: [
    { id: 'tn1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'fwd1', label: '키예프 오페라, 인질 구출' , image: './images/18_tenet/tn1-tmdb.jpg' },
    { id: 'tn2',  filmTime: 12,  storyTime: 1,  kind: 'emphasis', periodId: 'fwd1', label: '회복과 Tenet' , image: './images/18_tenet/tn2-tmdb.jpg' },
    { id: 'tn3',  filmTime: 20,  storyTime: 2,  kind: 'emphasis', periodId: 'fwd1', label: '뭄바이, Sanjay 면담' , image: './images/18_tenet/tn3-tmdb.jpg' },
    { id: 'tn4',  filmTime: 28,  storyTime: 3,  kind: 'emphasis', periodId: 'fwd1', label: '런던, Kat 만남' , image: './images/18_tenet/tn4-tmdb.jpg' },
    { id: 'tn5',  filmTime: 36,  storyTime: 4,  kind: 'emphasis', periodId: 'fwd2', label: '카타르의 Sator' , image: './images/18_tenet/tn5-tmdb.jpg' },
    { id: 'tn6',  filmTime: 46,  storyTime: 5,  kind: 'emphasis', periodId: 'fwd2', label: '오슬로 자유항 침투' , image: './images/18_tenet/tn6-tmdb.jpg' },
    { id: 'tn7',  filmTime: 56,  storyTime: 5,  kind: 'emphasis', periodId: 'fwd2', eventId: 'encounter', label: 'Turnstile, 역방향 존재' , image: './images/18_tenet/tn7-tmdb.jpg' },
    { id: 'tn8',  filmTime: 66,  storyTime: 6,  kind: 'emphasis', periodId: 'fwd2', label: '베트남 요트와 알고리듬' , image: './images/18_tenet/tn8-tmdb.jpg' },
    { id: 'tn9',  filmTime: 76,  storyTime: 7,  kind: 'emphasis', periodId: 'fwd2', label: 'Sator의 암 진단' , image: './images/18_tenet/tn9-tmdb.jpg' },
    { id: 'tn10', filmTime: 84,  storyTime: 7,  kind: 'emphasis', periodId: 'inv',  eventId: 'encounter', label: '고속도로 역방향 추격' , image: './images/18_tenet/tn10-tmdb.jpg' },
    { id: 'tn11', filmTime: 92,  storyTime: 7,  kind: 'emphasis', periodId: 'inv',  label: 'Turnstile 역방향 진입' , image: './images/18_tenet/tn11-tmdb.jpg' },
    { id: 'tn12', filmTime: 100, storyTime: 6,  kind: 'emphasis', periodId: 'inv',  label: '오슬로 재진입, 자신과 대면' , image: './images/18_tenet/tn12-tmdb.jpg' },
    { id: 'tn13', filmTime: 108, storyTime: 5,  kind: 'emphasis', periodId: 'inv',  label: '회복선과 Turnstile 재진입' , image: './images/18_tenet/tn13-tmdb.jpg' },
    { id: 'tn14', filmTime: 116, storyTime: 12, kind: 'emphasis', periodId: 'pin',  label: 'Stalsk-12 브리핑' , image: './images/18_tenet/tn14-tmdb.jpg' },
    { id: 'tn15', filmTime: 124, storyTime: 12, kind: 'emphasis', periodId: 'pin',  label: '청팀과 홍팀 분할' , image: './images/18_tenet/tn15-tmdb.jpg' },
    { id: 'tn16', filmTime: 132, storyTime: 13, kind: 'emphasis', periodId: 'pin',  eventId: 'climax', label: '협공과 시간 충돌' , image: './images/18_tenet/tn16-tmdb.jpg' },
    { id: 'tn17', filmTime: 138, storyTime: 13, kind: 'emphasis', periodId: 'pin',  label: 'Kat의 Sator 사살' , image: './images/18_tenet/tn17-tmdb.jpg' },
    { id: 'tn18', filmTime: 142, storyTime: 13, kind: 'emphasis', periodId: 'pin',  label: '알고리듬 회수' , image: './images/18_tenet/tn18-tmdb.jpg' },
    { id: 'tn19', filmTime: 146, storyTime: 14, kind: 'emphasis', periodId: 'end',  label: '로비, Neil 작별' , image: './images/18_tenet/tn19-tmdb.jpg' },
    { id: 'tn20', filmTime: 149, storyTime: 0,  kind: 'emphasis', periodId: 'end',  label: 'Protagonist의 시작' , image: './images/18_tenet/tn20-tmdb.jpg' },
  ],

  connections: [
    { from: 'tn1',  to: 'tn2',  kind: 'progress'  },
    { from: 'tn2',  to: 'tn3',  kind: 'progress'  },
    { from: 'tn3',  to: 'tn4',  kind: 'progress'  },
    { from: 'tn4',  to: 'tn5',  kind: 'progress'  },
    { from: 'tn5',  to: 'tn6',  kind: 'progress'  },
    { from: 'tn6',  to: 'tn7',  kind: 'progress'  },
    { from: 'tn7',  to: 'tn8',  kind: 'progress'  },
    { from: 'tn8',  to: 'tn9',  kind: 'progress'  },
    { from: 'tn9',  to: 'tn10', kind: 'progress'  },
    { from: 'tn10', to: 'tn11', kind: 'progress'  },
    { from: 'tn11', to: 'tn12', kind: 'flashback' },
    { from: 'tn12', to: 'tn13', kind: 'flashback' },
    { from: 'tn13', to: 'tn14', kind: 'jump'      },
    { from: 'tn14', to: 'tn15', kind: 'progress'  },
    { from: 'tn15', to: 'tn16', kind: 'progress'  },
    { from: 'tn16', to: 'tn17', kind: 'progress'  },
    { from: 'tn17', to: 'tn18', kind: 'progress'  },
    { from: 'tn18', to: 'tn19', kind: 'progress'  },
    { from: 'tn19', to: 'tn20', kind: 'flashback' },
  ],

  omissions: [],
};
