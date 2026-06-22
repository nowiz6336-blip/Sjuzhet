// 대부 — Linear (Vito → Michael 권력 이행)
// TODO: filmTime 정밀 측정 필요.

export const godfather = {
  id: 'godfather',
  title: '대부',
  titleEn: 'The Godfather',
  director: '프랜시스 포드 코폴라',
  directorEn: 'Francis Ford Coppola',
  year: 1972,
  runtime: 175,
  type: 'linear',
  totalShots: 1100,
  poster: './images/96_godfather/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1945,
    max: 1955,
    note: '10년: 결혼식 → Michael 대부 취임.',
  },

  events: [
    { id: 'wed',   label: '결혼식 (오프닝)',   color: '#1E88E5' },
    { id: 'shot',  label: 'Vito 저격',       color: '#E53935' },
    { id: 'bapt',  label: '세례 + 5인 가족 학살', color: '#F9A825' },
  ],

  periods: [
    { id: 'wed',   label: '결혼식 1945',     labelEn: 'WEDDING', shape: 'circle'   },
    { id: 'war',   label: '5가족 전쟁',     labelEn: 'WAR',     shape: 'square'   },
    { id: 'sic',   label: '시칠리아 도피',   labelEn: 'SICILY',  shape: 'triangle' },
    { id: 'rise',  label: 'Michael 상승',    labelEn: 'RISE',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1945, kind: 'emphasis', periodId: 'wed', eventId: 'wed',  label: 'Connie 결혼식', image: './images/96_godfather/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 25,  storyTime: 1945, kind: 'emphasis', periodId: 'wed',                    label: 'Vito의 호의 거래', image: './images/96_godfather/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 38,  storyTime: 1945, kind: 'emphasis', periodId: 'wed',                    label: 'Kay에게 "나는 다르다"', image: './images/96_godfather/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 52,  storyTime: 1946, kind: 'emphasis', periodId: 'war',  eventId: 'shot',label: 'Vito 저격', image: './images/96_godfather/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 68,  storyTime: 1946, kind: 'emphasis', periodId: 'war',                    label: '병원 보호', image: './images/96_godfather/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 85,  storyTime: 1946, kind: 'emphasis', periodId: 'war',                    label: 'Sollozzo와 경찰 사살', image: './images/96_godfather/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 100, storyTime: 1947, kind: 'emphasis', periodId: 'sic',                    label: 'Apollonia 결혼', image: './images/96_godfather/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 115, storyTime: 1948, kind: 'emphasis', periodId: 'sic',                    label: 'Apollonia 차폭탄 사망', image: './images/96_godfather/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 128, storyTime: 1950, kind: 'emphasis', periodId: 'rise',                   label: 'Sonny 사살', image: './images/96_godfather/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 142, storyTime: 1951, kind: 'emphasis', periodId: 'rise',                   label: '평화 회담', image: './images/96_godfather/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 155, storyTime: 1955, kind: 'emphasis', periodId: 'rise',                   label: 'Vito 사망', image: './images/96_godfather/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 168, storyTime: 1955, kind: 'emphasis', periodId: 'rise', eventId: 'bapt',label: '세례와 5가족 학살', image: './images/96_godfather/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 173, storyTime: 1955, kind: 'emphasis', periodId: 'rise',                   label: 'Kay 앞 닫힌 문', image: './images/96_godfather/p13-tmdb.jpg' },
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
    { from: 'p11', to: 'p12', kind: 'progress' },
    { from: 'p12', to: 'p13', kind: 'progress' },
  ],

  omissions: [],
};
