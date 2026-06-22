// 인랜드 엠파이어 — Fragmented (3시간, 정체와 시간 완전 해체)
// TODO: filmTime 정밀 측정 필요.

export const inlandEmpire = {
  id: 'inland-empire',
  title: '인랜드 엠파이어',
  titleEn: 'Inland Empire',
  director: '데이비드 린치',
  directorEn: 'David Lynch',
  year: 2006,
  runtime: 180,
  type: 'memory-collage',
  totalShots: 700,
  poster: './images/71_inland-empire/poster.jpg',

  storyTime: {
    unit: 'minute',
    min: 0,
    max: 180,
    note: '시간 구조 해체 + 영화 안 영화 + 정체 분리.',
  },

  events: [
    { id: 'curse', label: '저주받은 영화',    color: '#E53935' },
    { id: 'split', label: '정체 분리',       color: '#1E88E5' },
    { id: 'rabbit',label: 'Rabbits 시퀀스',  color: '#F9A825' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 폴란드',  labelEn: 'OPEN',    shape: 'circle'   },
    { id: 'film',  label: '영화 촬영',       labelEn: 'FILM',    shape: 'square'   },
    { id: 'split', label: 'Nikki 분열',      labelEn: 'SPLIT',   shape: 'triangle' },
    { id: 'fin',   label: '깨어남 — 가족',  labelEn: 'FINAL',   shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,   kind: 'emphasis', periodId: 'open',  eventId: 'curse', label: '폴란드 호텔과 흐린 얼굴' , image: './images/71_inland-empire/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 5,   kind: 'emphasis', periodId: 'film',                     label: 'Nikki의 캐스팅' , image: './images/71_inland-empire/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28,  storyTime: 10,  kind: 'emphasis', periodId: 'film',  eventId: 'curse', label: '저주받은 리메이크' , image: './images/71_inland-empire/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 45,  storyTime: 20,  kind: 'emphasis', periodId: 'film',                     label: 'Devon과의 외도' , image: './images/71_inland-empire/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 60,  storyTime: 30,  kind: 'emphasis', periodId: 'split', eventId: 'split',label: 'Nikki와 캐릭터의 융합' , image: './images/71_inland-empire/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 80,  storyTime: 45,  kind: 'emphasis', periodId: 'split', eventId: 'rabbit',label: 'Rabbits 시트콤' , image: './images/71_inland-empire/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 100, storyTime: 60,  kind: 'emphasis', periodId: 'split',                    label: '폴란드의 어두운 길' , image: './images/71_inland-empire/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 125, storyTime: 90,  kind: 'emphasis', periodId: 'split',                    label: 'Lost Girl과 TV' , image: './images/71_inland-empire/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 145, storyTime: 120, kind: 'emphasis', periodId: 'split',                    label: 'Hollywood의 노숙자 칼' , image: './images/71_inland-empire/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 160, storyTime: 150, kind: 'emphasis', periodId: 'fin',                       label: '어두운 빛의 통과' , image: './images/71_inland-empire/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 175, storyTime: 180, kind: 'emphasis', periodId: 'fin',                       label: 'Lost Girl과 가족의 재회' , image: './images/71_inland-empire/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
