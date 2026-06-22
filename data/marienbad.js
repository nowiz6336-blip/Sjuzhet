// 지난해 마리앙바드에서 — Dream loop (모호한 기억, 시간/공간 변형)
// TODO: filmTime 정밀 측정 필요.

export const marienbad = {
  id: 'marienbad',
  title: '지난해 마리앙바드에서',
  titleEn: 'Last Year at Marienbad',
  director: '알랭 레네',
  directorEn: 'Alain Resnais',
  year: 1961,
  runtime: 94,
  type: 'time-loop',
  totalShots: 600,
  poster: './images/38_marienbad/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 0,
    max: 1,
    note: '작년/올해 구분 불가 + 장면 변주 반복.',
  },

  events: [
    { id: 'meet',  label: '주장된 만남',     color: '#1E88E5' },
    { id: 'game',  label: '님 게임',        color: '#F9A825' },
    { id: 'leave', label: '떠남/약속',      color: '#E53935' },
  ],

  periods: [
    { id: 'corridor', label: '호텔 — 거울 복도',     labelEn: 'HOTEL',    shape: 'circle'   },
    { id: 'garden',   label: '정원 — 시간 일그러짐', labelEn: 'GARDEN',   shape: 'triangle' },
    { id: 'room',     label: '방 — 회상 변주',      labelEn: 'ROOM',     shape: 'square'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'corridor',                   label: '끝없는 복도' , image: './images/38_marienbad/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0,   kind: 'emphasis', periodId: 'garden',                      label: '그림자 없는 정원' , image: './images/38_marienbad/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: -1,  kind: 'emphasis', periodId: 'room',   eventId: 'meet',   label: '작년의 만남과 부정' , image: './images/38_marienbad/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32, storyTime: 0,   kind: 'emphasis', periodId: 'corridor', eventId: 'game', label: 'M의 님 게임' , image: './images/38_marienbad/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45, storyTime: -1,  kind: 'emphasis', periodId: 'room',                        label: '같은 방, 다른 의상' , image: './images/38_marienbad/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58, storyTime: 0,   kind: 'emphasis', periodId: 'garden',                      label: '조각상 옆의 설득' , image: './images/38_marienbad/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 70, storyTime: -1,  kind: 'emphasis', periodId: 'room',                        label: 'A의 기억 거부' , image: './images/38_marienbad/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 82, storyTime: 0,   kind: 'emphasis', periodId: 'corridor', eventId: 'leave',label: '약속과 떠남' , image: './images/38_marienbad/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 92, storyTime: 0,   kind: 'emphasis', periodId: 'garden',                      label: '정원에서 사라짐' , image: './images/38_marienbad/p9-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress'  },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress'  },
    { from: 'p4', to: 'p5', kind: 'flashback' },
    { from: 'p5', to: 'p6', kind: 'progress'  },
    { from: 'p6', to: 'p7', kind: 'flashback' },
    { from: 'p7', to: 'p8', kind: 'progress'  },
    { from: 'p8', to: 'p9', kind: 'progress'  },
  ],

  omissions: [],
};
