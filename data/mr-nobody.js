// 미스터 노바디 — 다중 인생 (선택의 분기, 모든 가능 인생 동시 보여줌)
// TODO: filmTime 정밀 측정 필요.

export const mrNobody = {
  id: 'mr-nobody',
  title: '미스터 노바디',
  titleEn: 'Mr. Nobody',
  director: '자코 반 도르마엘',
  directorEn: 'Jaco Van Dormael',
  year: 2009,
  runtime: 141,
  type: 'multiple-timeline',
  totalShots: 1800,
  poster: './images/65_mr-nobody/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1975,
    max: 2092,
    note: '다중 인생 동시 + 분기점 9세/15세.',
  },

  events: [
    { id: 'choice', label: '선택 (분기점)',     color: '#E53935' },
    { id: 'love',   label: '사랑 (안나/엘리스/진)', color: '#1E88E5' },
    { id: 'die',    label: '죽음',             color: '#F9A825' },
  ],

  periods: [
    { id: 'old',    label: '2092 — 노년 Nemo',  labelEn: 'OLD',     shape: 'circle'   },
    { id: 'child',  label: '아이 — 분기 전',     labelEn: 'CHILD',   shape: 'triangle' },
    { id: 'anna',   label: 'Anna line',         labelEn: 'ANNA',    shape: 'square'   },
    { id: 'elise',  label: 'Elise line',        labelEn: 'ELISE',   shape: 'diamond'  },
    { id: 'jean',   label: 'Jean line',         labelEn: 'JEAN',    shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 2092, kind: 'emphasis', periodId: 'old',                        label: '117세 Nemo 인터뷰' , image: './images/65_mr-nobody/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1984, kind: 'emphasis', periodId: 'child', eventId: 'choice', label: '역 플랫폼의 선택' , image: './images/65_mr-nobody/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 1990, kind: 'emphasis', periodId: 'anna',                      label: 'Anna와 부두의 첫 사랑' , image: './images/65_mr-nobody/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 1992, kind: 'emphasis', periodId: 'elise',                     label: 'Elise, 우울과 결혼' , image: './images/65_mr-nobody/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 1994, kind: 'emphasis', periodId: 'jean',                      label: 'Jean, 부유와 권태' , image: './images/65_mr-nobody/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62,  storyTime: 2010, kind: 'emphasis', periodId: 'anna', eventId: 'love',    label: 'Anna와 재회' , image: './images/65_mr-nobody/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 2010, kind: 'emphasis', periodId: 'elise', eventId: 'die',    label: 'Elise 사고사' , image: './images/65_mr-nobody/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 2015, kind: 'emphasis', periodId: 'jean',                      label: 'Jean과 외도 발견' , image: './images/65_mr-nobody/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 2050, kind: 'emphasis', periodId: 'old',                        label: '화성과 핵심 동력' , image: './images/65_mr-nobody/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 115, storyTime: 2092, kind: 'emphasis', periodId: 'old',  eventId: 'die',     label: '죽음 직전, 모든 선택 동등' , image: './images/65_mr-nobody/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 130, storyTime: 1984, kind: 'emphasis', periodId: 'child', eventId: 'choice', label: '플랫폼, 선택 거부' , image: './images/65_mr-nobody/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 138, storyTime: 2092, kind: 'emphasis', periodId: 'old',                        label: '우주의 대폭발' , image: './images/65_mr-nobody/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p2', to: 'p4', kind: 'progress' },
    { from: 'p2', to: 'p5', kind: 'progress' },
    { from: 'p3', to: 'p6', kind: 'progress' },
    { from: 'p4', to: 'p7', kind: 'progress' },
    { from: 'p5', to: 'p8', kind: 'progress' },
    { from: 'p6', to: 'p9', kind: 'jump' },
    { from: 'p7', to: 'p9', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'flashback' },
    { from: 'p11', to: 'p12', kind: 'jump' },
  ],

  omissions: [],
};
