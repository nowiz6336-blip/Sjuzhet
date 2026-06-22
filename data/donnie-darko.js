// 도니 다코 — 평행시간/시간여행 (28일 후 종말 카운트다운)
// TODO: filmTime 정밀 측정 필요.

export const donnieDarko = {
  id: 'donnie-darko',
  title: '도니 다코',
  titleEn: 'Donnie Darko',
  director: '리처드 켈리',
  directorEn: 'Richard Kelly',
  year: 2001,
  runtime: 113,
  type: 'multiple-timeline',
  totalShots: 1200,
  poster: './images/62_donnie-darko/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 28,
    note: '10/2~10/30 평행 우주. 마지막 리셋 → 본 시간선 복귀.',
  },

  events: [
    { id: 'engine', label: '제트엔진 (시작/끝)', color: '#E53935' },
    { id: 'vision', label: '환영/Frank',        color: '#1E88E5' },
    { id: 'reset',  label: '시간 리셋',         color: '#F9A825' },
  ],

  periods: [
    { id: 'd1',  label: '1주차 — 첫 환영',  labelEn: 'WEEK 1',  shape: 'circle'   },
    { id: 'd2',  label: '2주차 — 사건',    labelEn: 'WEEK 2',  shape: 'square'   },
    { id: 'd3',  label: '3주차 — 광기',    labelEn: 'WEEK 3',  shape: 'triangle' },
    { id: 'd4',  label: '4주차 — 종말',    labelEn: 'WEEK 4',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'd1', eventId: 'engine', label: '길에서 깨어남' , image: './images/62_donnie-darko/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 1,  kind: 'emphasis', periodId: 'd1', eventId: 'vision', label: 'Frank의 28일' , image: './images/62_donnie-darko/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: 1.5,kind: 'emphasis', periodId: 'd1', eventId: 'engine', label: '제트엔진 추락' , image: './images/62_donnie-darko/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28,  storyTime: 5,  kind: 'emphasis', periodId: 'd2',                     label: '그레첸과 데이트' , image: './images/62_donnie-darko/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 40,  storyTime: 8,  kind: 'emphasis', periodId: 'd2',                     label: '시간여행 책' , image: './images/62_donnie-darko/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52,  storyTime: 12, kind: 'emphasis', periodId: 'd2',                     label: '로버타 스파로우' , image: './images/62_donnie-darko/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65,  storyTime: 16, kind: 'emphasis', periodId: 'd3',                     label: '학교 동상 파괴' , image: './images/62_donnie-darko/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 78,  storyTime: 20, kind: 'emphasis', periodId: 'd3',                     label: '짐 커닝햄 폭로, 자살' , image: './images/62_donnie-darko/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 90,  storyTime: 25, kind: 'emphasis', periodId: 'd3',                     label: '핼러윈, 그레첸과 키스' , image: './images/62_donnie-darko/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 100, storyTime: 27, kind: 'emphasis', periodId: 'd4',                     label: '그레첸 사망, Frank 사살' , image: './images/62_donnie-darko/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 108, storyTime: 28, kind: 'emphasis', periodId: 'd4', eventId: 'reset',  label: '시간 리셋' , image: './images/62_donnie-darko/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 112, storyTime: 0,  kind: 'emphasis', periodId: 'd1', eventId: 'engine', label: '침대에서의 죽음' , image: './images/62_donnie-darko/p12-tmdb.jpg' },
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
    { from: 'p11', to: 'p12', kind: 'loop' },
  ],

  omissions: [],
};
