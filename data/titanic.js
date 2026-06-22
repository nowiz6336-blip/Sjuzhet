// 타이타닉 — Frame (1997 보물 탐사 + 1912 Rose 회상)
// TODO: filmTime 정밀 측정 필요.

export const titanic = {
  id: 'titanic',
  title: '타이타닉',
  titleEn: 'Titanic',
  director: '제임스 카메론',
  directorEn: 'James Cameron',
  year: 1997,
  runtime: 194,
  type: 'frame-narrative',
  totalShots: 2000,
  poster: './images/52_titanic/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1912,
    max: 1997,
    note: '1997 프레임 + 1912년 4월 4일 회상.',
  },

  events: [
    { id: 'frame',  label: '1997 프레임 (탐사)',  color: '#1E88E5' },
    { id: 'love',   label: '사랑',                color: '#F9A825' },
    { id: 'sink',   label: '침몰',                color: '#E53935' },
  ],

  periods: [
    { id: 'present', label: '1997 — 탐사선',     labelEn: 'PRESENT', shape: 'circle'   },
    { id: 'board',   label: '1912 — 승선',       labelEn: 'BOARDING',shape: 'square'   },
    { id: 'love',    label: '1912 — 사랑 진전',   labelEn: 'LOVE',    shape: 'triangle' },
    { id: 'sink',    label: '1912 — 침몰',       labelEn: 'SINKING', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1997, kind: 'emphasis', periodId: 'present', eventId: 'frame', label: '잠수정 탐사', image: './images/52_titanic/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1997, kind: 'emphasis', periodId: 'present',                    label: 'Old Rose와 그림', image: './images/52_titanic/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 1912, kind: 'emphasis', periodId: 'board',                       label: '1등실과 3등실', image: './images/52_titanic/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1912, kind: 'emphasis', periodId: 'board',                       label: '저녁 식사와 약혼자', image: './images/52_titanic/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52,  storyTime: 1912, kind: 'emphasis', periodId: 'love',                        label: 'Rose의 자살 시도', image: './images/52_titanic/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 68,  storyTime: 1912, kind: 'emphasis', periodId: 'love',                        label: '3등실 파티', image: './images/52_titanic/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85,  storyTime: 1912, kind: 'emphasis', periodId: 'love',                        label: '그림과 다이아몬드', image: './images/52_titanic/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 1912, kind: 'emphasis', periodId: 'love',                        label: '차고의 첫날밤', image: './images/52_titanic/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 1912, kind: 'emphasis', periodId: 'sink',  eventId: 'sink',    label: '빙산 충돌', image: './images/52_titanic/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 140, storyTime: 1912, kind: 'emphasis', periodId: 'sink',                        label: '계급 차별과 구명정 부족', image: './images/52_titanic/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 165, storyTime: 1912, kind: 'emphasis', periodId: 'sink',                        label: '두 동강과 수직 침몰', image: './images/52_titanic/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 180, storyTime: 1912, kind: 'emphasis', periodId: 'sink',                        label: 'Jack 사망과 문조각', image: './images/52_titanic/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 190, storyTime: 1997, kind: 'emphasis', periodId: 'present', eventId: 'frame',  label: '다이아몬드, 바다로', image: './images/52_titanic/p13-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
    { from: 'p12', to: 'p13', kind: 'jump' },
  ],

  omissions: [],
};
