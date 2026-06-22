// 친절한 금자씨 — Chapter (복수 3부작 마지막, 챕터 구조)
// TODO: filmTime 정밀 측정 필요.

export const ladyVengeance = {
  id: 'lady-vengeance',
  title: '친절한 금자씨',
  titleEn: 'Sympathy for Lady Vengeance',
  director: '박찬욱',
  directorEn: 'Park Chan-wook',
  year: 2005,
  runtime: 112,
  type: 'multiple-timeline',
  totalShots: 1200,
  poster: './images/90_lady-vengeance/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -13,
    max: 0,
    note: '복역 + 13년 후 출소 + 복수 계획.',
  },

  events: [
    { id: 'rel',   label: '출소',          color: '#1E88E5' },
    { id: 'plan',  label: '복수 준비',      color: '#F9A825' },
    { id: 'kill',  label: '백 사장 살해',   color: '#E53935' },
  ],

  periods: [
    { id: 'prison',label: '감옥 — 13년',     labelEn: 'PRISON', shape: 'circle'   },
    { id: 'plan',  label: '계획 — 친구들 모음', labelEn: 'PLAN', shape: 'square'  },
    { id: 'fam',   label: '딸 Jenny',       labelEn: 'JENNY',  shape: 'triangle' },
    { id: 'final', label: '백 사장 — 학교',  labelEn: 'FINAL',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'prison', eventId: 'rel',  label: '출소와 흰 두부' , image: './images/90_lady-vengeance/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: -13,kind: 'emphasis', periodId: 'prison',                    label: '감옥의 친구들' , image: './images/90_lady-vengeance/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25, storyTime: 0.2,kind: 'emphasis', periodId: 'plan',                       label: '교회 거절' , image: './images/90_lady-vengeance/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38, storyTime: 0.5,kind: 'emphasis', periodId: 'plan',  eventId: 'plan', label: '동료와 무기 제작' , image: './images/90_lady-vengeance/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52, storyTime: 0.7,kind: 'emphasis', periodId: 'fam',                        label: '호주에서 딸 Jenny' , image: './images/90_lady-vengeance/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65, storyTime: 0.8,kind: 'emphasis', periodId: 'plan',                       label: '백 사장 추적' , image: './images/90_lady-vengeance/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78, storyTime: 0.9,kind: 'emphasis', periodId: 'final',                      label: '백 사장 납치' , image: './images/90_lady-vengeance/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 90, storyTime: 0.95,kind: 'emphasis', periodId: 'final',                     label: '피해자 가족과 학교' , image: './images/90_lady-vengeance/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 1,  kind: 'emphasis', periodId: 'final', eventId: 'kill',label: '가족들의 살해' , image: './images/90_lady-vengeance/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 108, storyTime: 1,  kind: 'emphasis', periodId: 'fam',                        label: '두부 케이크와 눈' , image: './images/90_lady-vengeance/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
