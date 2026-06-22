// 디 아워스 — Multi-line (1923 Virginia / 1951 Laura / 2001 Clarissa)
// TODO: filmTime 정밀 측정 필요.

export const theHours = {
  id: 'the-hours',
  title: '디 아워스',
  titleEn: 'The Hours',
  director: '스티븐 달드리',
  directorEn: 'Stephen Daldry',
  year: 2002,
  runtime: 114,
  type: 'multiple-timeline',
  totalShots: 1300,
  poster: './images/48_the-hours/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1923,
    max: 2001,
    note: '3시대 하루씩 교차 + Mrs. Dalloway 연결.',
  },

  events: [
    { id: 'novel', label: 'Mrs. Dalloway 모티프', color: '#1E88E5' },
    { id: 'die',   label: '죽음/자살',           color: '#E53935' },
    { id: 'kiss',  label: '동성 친밀',           color: '#F9A825' },
  ],

  periods: [
    { id: 'virg',  label: '1923 — Virginia Woolf', labelEn: 'VIRGINIA', shape: 'triangle' },
    { id: 'laura', label: '1951 — Laura Brown',    labelEn: 'LAURA',    shape: 'square'   },
    { id: 'clar',  label: '2001 — Clarissa Vaughn',labelEn: 'CLARISSA', shape: 'circle'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 1941, kind: 'emphasis', periodId: 'virg',  eventId: 'die',   label: '강의 투신' , image: './images/48_the-hours/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 1923, kind: 'emphasis', periodId: 'virg',  eventId: 'novel', label: '소설의 시작' , image: './images/48_the-hours/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 1951, kind: 'emphasis', periodId: 'laura',                    label: '아침과 케이크' , image: './images/48_the-hours/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 2001, kind: 'emphasis', periodId: 'clar',                     label: 'Richard의 파티' , image: './images/48_the-hours/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40, storyTime: 1923, kind: 'emphasis', periodId: 'virg',                     label: 'Vanessa의 방문' , image: './images/48_the-hours/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52, storyTime: 1951, kind: 'emphasis', periodId: 'laura', eventId: 'kiss',  label: 'Kitty와 키스' , image: './images/48_the-hours/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 62, storyTime: 2001, kind: 'emphasis', periodId: 'clar',  eventId: 'kiss', label: 'Sally와의 일상' , image: './images/48_the-hours/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 75, storyTime: 1951, kind: 'emphasis', periodId: 'laura', eventId: 'die', label: '호텔, 자살 포기' , image: './images/48_the-hours/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 85, storyTime: 1923, kind: 'emphasis', periodId: 'virg',                     label: '역, 남편과 대면' , image: './images/48_the-hours/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 95, storyTime: 2001, kind: 'emphasis', periodId: 'clar',  eventId: 'die', label: 'Richard의 투신' , image: './images/48_the-hours/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 105, storyTime: 2001, kind: 'emphasis', periodId: 'clar',                    label: '노년의 Laura, Clarissa와 대면' , image: './images/48_the-hours/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 112, storyTime: 1941, kind: 'emphasis', periodId: 'virg',  eventId: 'die', label: '마지막 편지, 강' , image: './images/48_the-hours/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'jump' },
  ],

  omissions: [],
};
