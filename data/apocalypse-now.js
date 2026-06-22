// 지옥의 묵시록 — Journey (강을 따라 Kurtz 향해)
// TODO: filmTime 정밀 측정 필요.

export const apocalypseNow = {
  id: 'apocalypse-now',
  title: '지옥의 묵시록',
  titleEn: 'Apocalypse Now',
  director: '프랜시스 포드 코폴라',
  directorEn: 'Francis Ford Coppola',
  year: 1979,
  runtime: 153,
  type: 'linear',
  totalShots: 1100,
  poster: './images/80_apocalypse-now/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 30,
    note: '강 상류로 한 달 여정.',
  },

  events: [
    { id: 'order', label: '암살 명령 (브리핑)', color: '#1E88E5' },
    { id: 'kilg',  label: 'Kilgore 헬기 공격', color: '#F9A825' },
    { id: 'kurtz', label: 'Kurtz 대면',       color: '#E53935' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 사이공',  labelEn: 'OPEN',    shape: 'circle'   },
    { id: 'river', label: '강 — 여정',       labelEn: 'RIVER',   shape: 'square'   },
    { id: 'kurtz', label: 'Kurtz 캠프',      labelEn: 'KURTZ',   shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'open',                       label: '호텔의 환각', image: './images/80_apocalypse-now/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 1,  kind: 'emphasis', periodId: 'open',  eventId: 'order', label: 'Kurtz 암살 명령', image: './images/80_apocalypse-now/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 2,  kind: 'emphasis', periodId: 'river',                     label: '강과 보트', image: './images/80_apocalypse-now/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35, storyTime: 4,  kind: 'emphasis', periodId: 'river', eventId: 'kilg', label: 'Kilgore의 헬기', image: './images/80_apocalypse-now/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55, storyTime: 7,  kind: 'emphasis', periodId: 'river',                     label: '미친 서핑', image: './images/80_apocalypse-now/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70, storyTime: 12, kind: 'emphasis', periodId: 'river',                     label: 'USO의 무대', image: './images/80_apocalypse-now/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85, storyTime: 16, kind: 'emphasis', periodId: 'river',                     label: '검문과 학살', image: './images/80_apocalypse-now/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 20, kind: 'emphasis', periodId: 'river',                    label: '다리의 광기', image: './images/80_apocalypse-now/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 25, kind: 'emphasis', periodId: 'river',                    label: 'Clean의 죽음', image: './images/80_apocalypse-now/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 128, storyTime: 28, kind: 'emphasis', periodId: 'kurtz',                    label: '캠프 도착', image: './images/80_apocalypse-now/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 140, storyTime: 29, kind: 'emphasis', periodId: 'kurtz', eventId: 'kurtz',label: '"The horror"', image: './images/80_apocalypse-now/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 149, storyTime: 30, kind: 'emphasis', periodId: 'kurtz', eventId: 'kurtz',label: 'Kurtz의 처형', image: './images/80_apocalypse-now/p12-tmdb.jpg' },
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
  ],

  omissions: [],
};
