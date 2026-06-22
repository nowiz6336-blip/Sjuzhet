// 밀양 — Linear (아들 죽음, 신앙 갈등)
// TODO: filmTime 정밀 측정 필요.

export const secretSunshine = {
  id: 'secret-sunshine',
  title: '밀양',
  titleEn: 'Secret Sunshine',
  director: '이창동',
  directorEn: 'Lee Chang-dong',
  year: 2007,
  runtime: 142,
  type: 'linear',
  totalShots: 1100,
  poster: './images/89_secret-sunshine/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 2,
    note: '1.5년. 도착 → 사건 → 신앙 → 회복.',
  },

  events: [
    { id: 'arr',   label: '밀양 도착',     color: '#1E88E5' },
    { id: 'kill',  label: '아들 납치/사망', color: '#E53935' },
    { id: 'faith', label: '신앙 단계',     color: '#F9A825' },
  ],

  periods: [
    { id: 'arr',   label: '도착 — 평범',     labelEn: 'ARRIVAL', shape: 'circle'   },
    { id: 'death', label: '아들 사망',       labelEn: 'DEATH',   shape: 'square'   },
    { id: 'faith', label: '신앙 — 위로',     labelEn: 'FAITH',   shape: 'triangle' },
    { id: 'crisis',label: '용서 위기 — 자기 파괴', labelEn: 'CRISIS', shape: 'diamond' },
    { id: 'fin',   label: '엔딩 — 빛',      labelEn: 'FINAL',   shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'arr', eventId: 'arr',  label: '밀양 도착, 차 고장' , image: './images/89_secret-sunshine/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 0.2,kind: 'emphasis', periodId: 'arr',                    label: '카센터와 김종찬' , image: './images/89_secret-sunshine/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 0.4,kind: 'emphasis', periodId: 'arr',                    label: '피아노 학원' , image: './images/89_secret-sunshine/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40, storyTime: 0.7,kind: 'emphasis', periodId: 'death', eventId: 'kill',label: '아들 납치' , image: './images/89_secret-sunshine/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55, storyTime: 0.8,kind: 'emphasis', periodId: 'death',                  label: '몸값, 시신 발견' , image: './images/89_secret-sunshine/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70, storyTime: 1,  kind: 'emphasis', periodId: 'faith', eventId: 'faith',label: '교회와 신앙' , image: './images/89_secret-sunshine/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85, storyTime: 1.2,kind: 'emphasis', periodId: 'faith',                   label: '가해자 면회' , image: './images/89_secret-sunshine/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 1.3,kind: 'emphasis', periodId: 'crisis',                 label: '하나님의 용서' , image: './images/89_secret-sunshine/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 1.5,kind: 'emphasis', periodId: 'crisis',                 label: '자해와 약방 강도' , image: './images/89_secret-sunshine/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 128, storyTime: 1.8,kind: 'emphasis', periodId: 'fin',                    label: '병원과 퇴원' , image: './images/89_secret-sunshine/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 138, storyTime: 2,  kind: 'emphasis', periodId: 'fin',                    label: '마당의 빛, 거울' , image: './images/89_secret-sunshine/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
