// 잉글리쉬 페이션트 — Dual-line (1944 이탈리아 / 1939 사하라)
// TODO: filmTime 정밀 측정 필요.

export const englishPatient = {
  id: 'english-patient',
  title: '잉글리쉬 페이션트',
  titleEn: 'The English Patient',
  director: '안소니 밍겔라',
  directorEn: 'Anthony Minghella',
  year: 1996,
  runtime: 162,
  type: 'multiple-timeline',
  totalShots: 1500,
  poster: './images/46_english-patient/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1939,
    max: 1944,
    note: '병상 회상 + 사하라 사랑.',
  },

  events: [
    { id: 'crash', label: '비행기 추락',     color: '#E53935' },
    { id: 'love',  label: '사랑 — Katharine', color: '#F9A825' },
    { id: 'cave',  label: '동굴 — 죽음',    color: '#1E88E5' },
  ],

  periods: [
    { id: 'monastery', label: '1944 — 수도원 (현재)', labelEn: 'MONASTERY', shape: 'circle'   },
    { id: 'cairo',     label: '1939 — 카이로',        labelEn: 'CAIRO',     shape: 'square'   },
    { id: 'desert',    label: '1940 — 사막',          labelEn: 'DESERT',    shape: 'triangle' },
    { id: 'cave',      label: '1942 — 동굴 비밀',     labelEn: 'CAVE',      shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1944, kind: 'emphasis', periodId: 'monastery', eventId: 'crash', label: '비행기 추락과 화상', image: './images/46_english-patient/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1944, kind: 'emphasis', periodId: 'monastery',                    label: 'Hana의 간호', image: './images/46_english-patient/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 1939, kind: 'emphasis', periodId: 'cairo',                        label: 'Katharine 부부 등장', image: './images/46_english-patient/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 1939, kind: 'emphasis', periodId: 'desert',                       label: '사하라 동굴 발견', image: './images/46_english-patient/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 1944, kind: 'emphasis', periodId: 'monastery',                    label: 'Kip의 폭탄 해체', image: './images/46_english-patient/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62,  storyTime: 1940, kind: 'emphasis', periodId: 'cairo',  eventId: 'love',     label: '외도 시작', image: './images/46_english-patient/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78,  storyTime: 1940, kind: 'emphasis', periodId: 'desert',                       label: '사막의 비행', image: './images/46_english-patient/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 92,  storyTime: 1944, kind: 'emphasis', periodId: 'monastery',                    label: 'Caravaggio의 의심', image: './images/46_english-patient/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 1942, kind: 'emphasis', periodId: 'desert',                       label: '남편의 추락', image: './images/46_english-patient/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 122, storyTime: 1942, kind: 'emphasis', periodId: 'cave',   eventId: 'cave',     label: '동굴, Katharine 부상', image: './images/46_english-patient/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 135, storyTime: 1942, kind: 'emphasis', periodId: 'desert',                       label: '독일군에 지도 제공', image: './images/46_english-patient/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 148, storyTime: 1942, kind: 'emphasis', periodId: 'cave',   eventId: 'cave',     label: 'Katharine 사망', image: './images/46_english-patient/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 158, storyTime: 1944, kind: 'emphasis', periodId: 'monastery',                    label: '안락사', image: './images/46_english-patient/p13-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'flashback' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'flashback' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
    { from: 'p12', to: 'p13', kind: 'progress' },
  ],

  omissions: [],
};
