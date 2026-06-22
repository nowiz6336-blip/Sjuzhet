// 셔터 아일랜드 — Unreliable (수사관이 사실 환자)
// TODO: filmTime 정밀 측정 필요.

export const shutterIsland = {
  id: 'shutter-island',
  title: '셔터 아일랜드',
  titleEn: 'Shutter Island',
  director: '마틴 스코세이지',
  directorEn: 'Martin Scorsese',
  year: 2010,
  runtime: 138,
  type: 'unreliable-narrator',
  totalShots: 1400,
  poster: './images/75_shutter-island/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 4,
    note: '4일 수사 = roleplay 치료.',
  },

  events: [
    { id: 'invest',label: '수사 (가짜)',       color: '#1E88E5' },
    { id: 'kid',   label: '아이들 — 트라우마',  color: '#E53935' },
    { id: 'truth', label: '진실 폭로',         color: '#F9A825' },
  ],

  periods: [
    { id: 'arr',   label: '도착 — 페리',     labelEn: 'ARRIVAL', shape: 'circle'   },
    { id: 'invest',label: '병원 수사',       labelEn: 'INVEST',  shape: 'square'   },
    { id: 'storm', label: '폭풍 — 페리 운휴', labelEn: 'STORM',   shape: 'triangle' },
    { id: 'reveal',label: '폭로 — Lighthouse', labelEn: 'REVEAL', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'arr',                       label: '페리 도착, 파트너 Chuck' , image: './images/75_shutter-island/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 0.5,kind: 'emphasis', periodId: 'invest', eventId: 'invest', label: '환자 Rachel 실종' , image: './images/75_shutter-island/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 1,  kind: 'emphasis', periodId: 'invest',                    label: '꿈과 죽은 아내' , image: './images/75_shutter-island/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1.5,kind: 'emphasis', periodId: 'invest',                    label: '환각과 음모 의심' , image: './images/75_shutter-island/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50,  storyTime: 2,  kind: 'emphasis', periodId: 'storm',                     label: '폭풍과 페리 운휴' , image: './images/75_shutter-island/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62,  storyTime: 2.5,kind: 'emphasis', periodId: 'storm',                     label: '동굴의 의사' , image: './images/75_shutter-island/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78,  storyTime: 3,  kind: 'emphasis', periodId: 'storm',                     label: 'Lighthouse, Chuck 거부' , image: './images/75_shutter-island/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 92,  storyTime: 3.5,kind: 'emphasis', periodId: 'reveal',eventId: 'truth', label: 'Teddy = Andrew Laeddis' , image: './images/75_shutter-island/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 110, storyTime: 4,  kind: 'emphasis', periodId: 'reveal',eventId: 'kid',   label: '아이들 익사, 아내 살해' , image: './images/75_shutter-island/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 130, storyTime: 4,  kind: 'emphasis', periodId: 'reveal',                    label: 'Teddy의 역할 선택' , image: './images/75_shutter-island/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'flashback' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
