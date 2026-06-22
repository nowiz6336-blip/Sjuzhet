// 지상의 밤 — Multi-line (5개 도시 같은 밤 택시)
// TODO: filmTime 정밀 측정 필요.

export const nightOnEarth = {
  id: 'night-on-earth',
  title: '지상의 밤',
  titleEn: 'Night on Earth',
  director: '짐 자무쉬',
  directorEn: 'Jim Jarmusch',
  year: 1991,
  runtime: 129,
  type: 'multiple-timeline',
  totalShots: 700,
  poster: './images/32_night-on-earth/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 24,
    note: '같은 밤 5도시 + 각 택시 1대.',
  },

  events: [
    { id: 'meet',  label: '승객/기사 만남', color: '#1E88E5' },
    { id: 'tell',  label: '대화/고백',     color: '#F9A825' },
    { id: 'end',   label: '내림',           color: '#E53935' },
  ],

  periods: [
    { id: 'la',    label: 'LA — 황혼',     labelEn: 'LA',       shape: 'circle'   },
    { id: 'ny',    label: 'NY — 저녁',     labelEn: 'NY',       shape: 'square'   },
    { id: 'par',   label: '파리 — 밤',     labelEn: 'PARIS',    shape: 'triangle' },
    { id: 'rom',   label: '로마 — 새벽',   labelEn: 'ROME',     shape: 'diamond'  },
    { id: 'hel',   label: '헬싱키 — 동트기 전', labelEn: 'HELSINKI', shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 19, kind: 'emphasis', periodId: 'la',  eventId: 'meet', label: 'Corky와 캐스팅 디렉터' , image: './images/32_night-on-earth/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 20, kind: 'emphasis', periodId: 'la',  eventId: 'tell', label: 'Corky의 배우 제안 거절' , image: './images/32_night-on-earth/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 22, kind: 'emphasis', periodId: 'ny',  eventId: 'meet', label: 'YoYo와 동독 출신 운전' , image: './images/32_night-on-earth/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40,  storyTime: 23, kind: 'emphasis', periodId: 'ny',                    label: '브루클린 도착과 동생' , image: './images/32_night-on-earth/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 52,  storyTime: 1,  kind: 'emphasis', periodId: 'par', eventId: 'meet', label: '파리의 맹인 승객' , image: './images/32_night-on-earth/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65,  storyTime: 2,  kind: 'emphasis', periodId: 'par', eventId: 'tell', label: '보는 것의 의미' , image: './images/32_night-on-earth/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 78,  storyTime: 4,  kind: 'emphasis', periodId: 'rom', eventId: 'meet', label: 'Roberto와 신부' , image: './images/32_night-on-earth/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 92,  storyTime: 5,  kind: 'emphasis', periodId: 'rom', eventId: 'tell', label: '외설 고백과 신부 충격사' , image: './images/32_night-on-earth/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 6,  kind: 'emphasis', periodId: 'hel', eventId: 'meet', label: 'Mika와 취객 셋' , image: './images/32_night-on-earth/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 118, storyTime: 7,  kind: 'emphasis', periodId: 'hel', eventId: 'tell', label: '딸의 죽음, 동승자 눈물' , image: './images/32_night-on-earth/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 126, storyTime: 8,  kind: 'emphasis', periodId: 'hel', eventId: 'end', label: '각 도시의 새벽' , image: './images/32_night-on-earth/p11-tmdb.jpg' },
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
