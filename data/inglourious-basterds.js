// 바스터즈: 거친 녀석들 — Chapter (5장 구조, 시간 도약)
// TODO: filmTime 정밀 측정 필요.

export const ingloriousBasterds = {
  id: 'inglourious-basterds',
  title: '바스터즈: 거친 녀석들',
  titleEn: 'Inglourious Basterds',
  director: '쿠엔틴 타란티노',
  directorEn: 'Quentin Tarantino',
  year: 2009,
  runtime: 153,
  type: 'multiple-timeline',
  totalShots: 1100,
  poster: './images/100_inglourious-basterds/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1941,
    max: 1944,
    note: '1941 학살 → 1944 극장 작전, 5장 구조.',
  },

  events: [
    { id: 'mass',  label: '농가 학살 (1941)', color: '#E53935' },
    { id: 'plan',  label: '극장 폭파 계획',   color: '#1E88E5' },
    { id: 'die',   label: '히틀러 사망',     color: '#F9A825' },
  ],

  periods: [
    { id: 'ch1',   label: 'Ch.1 — 농가 1941',  labelEn: 'CH 1',   shape: 'circle'   },
    { id: 'ch2',   label: 'Ch.2 — Basterds',   labelEn: 'CH 2',   shape: 'square'   },
    { id: 'ch3',   label: 'Ch.3 — Shosanna 극장', labelEn: 'CH 3', shape: 'triangle' },
    { id: 'ch4',   label: 'Ch.4 — La Louisiane', labelEn: 'CH 4', shape: 'diamond'  },
    { id: 'ch5',   label: 'Ch.5 — 극장 작전',  labelEn: 'CH 5',   shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1941, kind: 'emphasis', periodId: 'ch1', eventId: 'mass',  label: 'Landa의 농가 학살' , image: './images/100_inglourious-basterds/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 18,  storyTime: 1941, kind: 'emphasis', periodId: 'ch1',                    label: 'Shosanna의 도주' , image: './images/100_inglourious-basterds/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28,  storyTime: 1943, kind: 'emphasis', periodId: 'ch2',                    label: 'Basterds 결성' , image: './images/100_inglourious-basterds/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 42,  storyTime: 1943, kind: 'emphasis', periodId: 'ch2',                    label: 'Bear Jew의 처형' , image: './images/100_inglourious-basterds/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 1944, kind: 'emphasis', periodId: 'ch3', eventId: 'plan', label: 'Shosanna의 극장' , image: './images/100_inglourious-basterds/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70,  storyTime: 1944, kind: 'emphasis', periodId: 'ch3',                    label: 'Zoller의 프리미어 강요' , image: './images/100_inglourious-basterds/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85,  storyTime: 1944, kind: 'emphasis', periodId: 'ch4',                    label: '지하 술집 미팅' , image: './images/100_inglourious-basterds/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 105, storyTime: 1944, kind: 'emphasis', periodId: 'ch4', eventId: 'mass',label: '술집의 학살' , image: './images/100_inglourious-basterds/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 120, storyTime: 1944, kind: 'emphasis', periodId: 'ch5',                    label: '극장 프리미어' , image: './images/100_inglourious-basterds/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 138, storyTime: 1944, kind: 'emphasis', periodId: 'ch5', eventId: 'die',label: '필름 화재와 히틀러의 사망' , image: './images/100_inglourious-basterds/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 150, storyTime: 1944, kind: 'emphasis', periodId: 'ch5',                    label: 'Landa 이마의 나치 표식' , image: './images/100_inglourious-basterds/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
