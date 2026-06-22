// 화이트 — 평등 (이혼 후 복수극)
// TODO: filmTime 정밀 측정 필요.

export const threeColorsWhite = {
  id: 'three-colors-white',
  title: '화이트',
  titleEn: 'Three Colors: White',
  director: '크쥐슈토프 키에슬로프스키',
  directorEn: 'Krzysztof Kieślowski',
  year: 1994,
  runtime: 91,
  type: 'linear',
  totalShots: 700,
  poster: './images/35_three-colors-white/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 12,
    note: '1년 + 파리→폴란드→파리.',
  },

  events: [
    { id: 'divorce', label: '이혼',         color: '#E53935' },
    { id: 'rise',    label: '재기',         color: '#F9A825' },
    { id: 'rev',     label: '복수 — 가짜 죽음', color: '#1E88E5' },
  ],

  periods: [
    { id: 'paris', label: '파리 — 추락',    labelEn: 'PARIS',    shape: 'circle'   },
    { id: 'pol',   label: '폴란드 — 재기',  labelEn: 'POLAND',   shape: 'square'   },
    { id: 'plot',  label: '복수극',         labelEn: 'PLOT',     shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'paris', eventId: 'divorce', label: '법정과 이혼' , image: './images/35_three-colors-white/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0.5,kind: 'emphasis', periodId: 'paris',                      label: '미용실 상실, 노숙' , image: './images/35_three-colors-white/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20, storyTime: 1,  kind: 'emphasis', periodId: 'paris',                      label: 'Mikolaj와 자살 의뢰' , image: './images/35_three-colors-white/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 30, storyTime: 2,  kind: 'emphasis', periodId: 'pol',                        label: '수트케이스 귀국' , image: './images/35_three-colors-white/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45, storyTime: 4,  kind: 'emphasis', periodId: 'pol',  eventId: 'rise',    label: '환전소, 부동산' , image: './images/35_three-colors-white/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58, storyTime: 6,  kind: 'emphasis', periodId: 'pol',                        label: '재산과 사업' , image: './images/35_three-colors-white/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 70, storyTime: 9,  kind: 'emphasis', periodId: 'plot', eventId: 'rev',     label: '가짜 죽음' , image: './images/35_three-colors-white/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 80, storyTime: 11, kind: 'emphasis', periodId: 'plot',                      label: 'Dominique 도착' , image: './images/35_three-colors-white/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 88, storyTime: 12, kind: 'emphasis', periodId: 'plot',                      label: 'Karol 재등장, 그녀 체포' , image: './images/35_three-colors-white/p9-tmdb.jpg' },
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
  ],

  omissions: [],
};
