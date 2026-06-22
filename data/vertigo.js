// 현기증 — Obsession loop (Scottie 의 Madeleine 환영 반복)
// TODO: filmTime 정밀 측정 필요.

export const vertigo = {
  id: 'vertigo',
  title: '현기증',
  titleEn: 'Vertigo',
  director: '알프레드 히치콕',
  directorEn: 'Alfred Hitchcock',
  year: 1958,
  runtime: 128,
  type: 'unreliable-narrator',
  totalShots: 800,
  poster: './images/78_vertigo/poster.jpg',

  storyTime: {
    unit: 'month',
    min: 0,
    max: 12,
    note: 'Madeleine + 1년 후 Judy + 종탑 반복.',
  },

  events: [
    { id: 'fall',  label: '추락 — 종탑',     color: '#E53935' },
    { id: 'love',  label: 'Madeleine 사랑',  color: '#F9A825' },
    { id: 'remake', label: 'Judy → Madeleine 재현', color: '#1E88E5' },
  ],

  periods: [
    { id: 'prelude', label: '프롤로그 — 옥상', labelEn: 'PRELUDE', shape: 'diamond'  },
    { id: 'mad',     label: 'Madeleine 미행', labelEn: 'MADELEINE', shape: 'circle' },
    { id: 'fall1',   label: '첫 종탑 추락',    labelEn: 'FALL 1',  shape: 'square'   },
    { id: 'judy',    label: 'Judy — 재현',    labelEn: 'JUDY',    shape: 'triangle' },
    { id: 'fall2',   label: '두번째 종탑',     labelEn: 'FALL 2',  shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'prelude', eventId: 'fall', label: '옥상 추격, 매달림' , image: './images/78_vertigo/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: 1,  kind: 'emphasis', periodId: 'prelude',                    label: '퇴직, Midge와' , image: './images/78_vertigo/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 20,  storyTime: 2,  kind: 'emphasis', periodId: 'mad',                        label: 'Elster의 의뢰, Madeleine 미행' , image: './images/78_vertigo/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: 3,  kind: 'emphasis', periodId: 'mad',                        label: '꽃집, 묘지, 미술관' , image: './images/78_vertigo/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50,  storyTime: 4,  kind: 'emphasis', periodId: 'mad',  eventId: 'love',    label: '구조와 입맞춤' , image: './images/78_vertigo/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 65,  storyTime: 5,  kind: 'emphasis', periodId: 'fall1', eventId: 'fall', label: 'Madeleine의 추락' , image: './images/78_vertigo/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 6,  kind: 'emphasis', periodId: 'fall1',                     label: '정신병원, 우울' , image: './images/78_vertigo/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 12, kind: 'emphasis', periodId: 'judy',                      label: 'Judy와의 만남' , image: './images/78_vertigo/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 12, kind: 'emphasis', periodId: 'judy', eventId: 'remake', label: 'Madeleine 재현' , image: './images/78_vertigo/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 112, storyTime: 12, kind: 'emphasis', periodId: 'fall2',                     label: 'Judy=Madeleine 위장' , image: './images/78_vertigo/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 125, storyTime: 12, kind: 'emphasis', periodId: 'fall2', eventId: 'fall', label: 'Judy의 추락' , image: './images/78_vertigo/p11-tmdb.jpg' },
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
  ],

  omissions: [],
};
