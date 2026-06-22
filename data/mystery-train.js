// 미스터리 트레인 — Multi-line (멤피스 한 호텔, 3개 손님 이야기 같은 밤)
// TODO: filmTime 정밀 측정 필요.

export const mysteryTrain = {
  id: 'mystery-train',
  title: '미스터리 트레인',
  titleEn: 'Mystery Train',
  director: '짐 자무쉬',
  directorEn: 'Jim Jarmusch',
  year: 1989,
  runtime: 110,
  type: 'multiple-timeline',
  totalShots: 800,
  poster: './images/31_mystery-train/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 12,
    note: '같은 밤 + 같은 호텔 3개 손님, 총소리 동기화.',
  },

  events: [
    { id: 'shot',  label: '총소리 (동기화)',  color: '#E53935' },
    { id: 'elvis', label: 'Elvis 환영',      color: '#F9A825' },
    { id: 'morn',  label: '아침 — 기차',     color: '#1E88E5' },
  ],

  periods: [
    { id: 'far',   label: 'Far From Yokohama (일본인)', labelEn: 'YOKOHAMA', shape: 'circle'   },
    { id: 'ghost', label: 'A Ghost (이탈리아인)',       labelEn: 'GHOST',    shape: 'triangle' },
    { id: 'lost',  label: 'Lost In Space (영국·미국)',  labelEn: 'LOST',     shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'far',                       label: '일본 커플의 기차 도착' , image: './images/31_mystery-train/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 2,  kind: 'emphasis', periodId: 'far',                       label: 'Sun Studio 투어' , image: './images/31_mystery-train/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 4,  kind: 'emphasis', periodId: 'far',                       label: '호텔 체크인' , image: './images/31_mystery-train/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 6,  kind: 'emphasis', periodId: 'far',                       label: '도쿄와 멤피스 비교' , image: './images/31_mystery-train/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42, storyTime: 0,  kind: 'emphasis', periodId: 'ghost',                      label: '이탈리아 여인과 남편 시신' , image: './images/31_mystery-train/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 55, storyTime: 5,  kind: 'emphasis', periodId: 'ghost',                      label: '두 여인의 방, Elvis 영혼' , image: './images/31_mystery-train/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 65, storyTime: 8,  kind: 'emphasis', periodId: 'ghost', eventId: 'elvis',  label: 'Elvis 환영' , image: './images/31_mystery-train/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 72, storyTime: 0,  kind: 'emphasis', periodId: 'lost',                       label: 'Johnny의 술집' , image: './images/31_mystery-train/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 85, storyTime: 7,  kind: 'emphasis', periodId: 'lost',                       label: '가게 강도' , image: './images/31_mystery-train/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 95, storyTime: 9,  kind: 'emphasis', periodId: 'lost',  eventId: 'shot',   label: '호텔의 총소리' , image: './images/31_mystery-train/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 108, storyTime: 12, kind: 'emphasis', periodId: 'far',   eventId: 'morn',  label: '아침의 기차 출발' , image: './images/31_mystery-train/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
