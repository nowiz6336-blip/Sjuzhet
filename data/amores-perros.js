// 아모레스 페로스 — Hyperlink (자동차 사고 한 지점에서 3개 스토리 만남)
// 옥타비오·다니엘·엘 치보 세 줄기.
// TODO: filmTime 정밀 측정 필요.

export const amoresPerros = {
  id: 'amores-perros',
  title: '아모레스 페로스',
  titleEn: 'Amores Perros',
  director: '알레한드로 곤잘레스 이냐리투',
  directorEn: 'Alejandro González Iñárritu',
  year: 2000,
  runtime: 154,
  type: 'hyperlink',
  totalShots: 1500,
  poster: './images/23_amores-perros/poster.jpg',

  storyTime: {
    unit: 'day',
    min: -30,
    max: 90,
    note: '사고 D-day 기준, 전후 ±30일.',
  },

  events: [
    { id: 'crash', label: '교차로 사고 (트리거)', color: '#E53935' },
    { id: 'dog',   label: '개 (모티프)',          color: '#F9A825' },
    { id: 'death', label: '죽음 / 이별',          color: '#1E88E5' },
  ],

  periods: [
    { id: 'octavio', label: '옥타비오와 수산나', labelEn: 'OCTAVIO',  shape: 'circle'   },
    { id: 'daniel',  label: '다니엘과 발레리아', labelEn: 'DANIEL',   shape: 'square'   },
    { id: 'chivo',   label: '엘 치보',         labelEn: 'EL CHIVO', shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,   kind: 'emphasis', periodId: 'octavio', eventId: 'crash', label: '추격과 사고', image: './images/23_amores-perros/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: -30, kind: 'emphasis', periodId: 'octavio',                    label: '형수를 향한 사랑', image: './images/23_amores-perros/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20,  storyTime: -25, kind: 'emphasis', periodId: 'octavio', eventId: 'dog',   label: '투견장의 코피', image: './images/23_amores-perros/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: -10, kind: 'emphasis', periodId: 'octavio',                    label: '도주의 계획', image: './images/23_amores-perros/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 0,   kind: 'emphasis', periodId: 'octavio', eventId: 'crash', label: '교차로의 충돌', image: './images/23_amores-perros/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58,  storyTime: 1,   kind: 'emphasis', periodId: 'daniel',                     label: '새 아파트', image: './images/23_amores-perros/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 70,  storyTime: 0,   kind: 'emphasis', periodId: 'daniel',  eventId: 'crash', label: '발레리아의 사고', image: './images/23_amores-perros/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 82,  storyTime: 5,   kind: 'emphasis', periodId: 'daniel',  eventId: 'dog',   label: '마루 밑의 리치', image: './images/23_amores-perros/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95,  storyTime: 15,  kind: 'emphasis', periodId: 'daniel',                     label: '다리의 절단', image: './images/23_amores-perros/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 108, storyTime: 30,  kind: 'emphasis', periodId: 'daniel',                     label: '리치의 시신', image: './images/23_amores-perros/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 115, storyTime: 0,   kind: 'emphasis', periodId: 'chivo',   eventId: 'crash', label: '사고 현장의 목격', image: './images/23_amores-perros/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 125, storyTime: -1,  kind: 'emphasis', periodId: 'chivo',                      label: '청부살인 의뢰', image: './images/23_amores-perros/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 135, storyTime: 5,   kind: 'emphasis', periodId: 'chivo',                      label: '딸에게 남긴 말', image: './images/23_amores-perros/p13-tmdb.jpg' },
    { id: 'p14', filmTime: 145, storyTime: 10,  kind: 'emphasis', periodId: 'chivo',   eventId: 'death', label: '묶인 형제와 권총', image: './images/23_amores-perros/p14-tmdb.jpg' },
    { id: 'p15', filmTime: 152, storyTime: 30,  kind: 'emphasis', periodId: 'chivo',                      label: '황야로 떠남', image: './images/23_amores-perros/p15-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1',  to: 'p2',  kind: 'flashback' },
    { from: 'p2',  to: 'p3',  kind: 'progress'  },
    { from: 'p3',  to: 'p4',  kind: 'progress'  },
    { from: 'p4',  to: 'p5',  kind: 'progress'  },
    { from: 'p5',  to: 'p6',  kind: 'jump'      },
    { from: 'p6',  to: 'p7',  kind: 'progress'  },
    { from: 'p7',  to: 'p8',  kind: 'progress'  },
    { from: 'p8',  to: 'p9',  kind: 'progress'  },
    { from: 'p9',  to: 'p10', kind: 'progress'  },
    { from: 'p10', to: 'p11', kind: 'jump'      },
    { from: 'p11', to: 'p12', kind: 'flashback' },
    { from: 'p12', to: 'p13', kind: 'progress'  },
    { from: 'p13', to: 'p14', kind: 'progress'  },
    { from: 'p14', to: 'p15', kind: 'progress'  },
  ],

  omissions: [],
};
