// 사랑의 블랙홀 — 시간루프 (같은 2월 2일 무한 반복, 깨어남으로 탈출)
// TODO: filmTime 정밀 측정 필요.

export const groundhogDay = {
  id: 'groundhog-day',
  title: '사랑의 블랙홀',
  titleEn: 'Groundhog Day',
  director: '해롤드 래미스',
  directorEn: 'Harold Ramis',
  year: 1993,
  runtime: 101,
  type: 'time-loop',
  totalShots: 1100,
  poster: './images/54_groundhog-day/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 1,
    note: '2/2 하루 반복 + 마지막 사이클 2/3 도달.',
  },

  events: [
    { id: 'wakeup', label: '아침 기상 (루프 시작)', color: '#1E88E5' },
    { id: 'die',   label: '자살/사망 (루프 리셋)', color: '#E53935' },
    { id: 'break', label: '루프 탈출',           color: '#F9A825' },
  ],

  periods: [
    { id: 'denial', label: '부정 단계',     labelEn: 'DENIAL',   shape: 'circle'   },
    { id: 'fun',    label: '쾌락 단계',     labelEn: 'HEDONISM', shape: 'square'   },
    { id: 'despair',label: '절망/자살',     labelEn: 'DESPAIR',  shape: 'triangle' },
    { id: 'growth', label: '성장/이타',     labelEn: 'GROWTH',   shape: 'diamond'  },
    { id: 'exit',   label: '탈출',         labelEn: 'EXIT',     shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 0,    kind: 'emphasis', periodId: 'denial', eventId: 'wakeup', label: '펀스토니 도착' , image: './images/54_groundhog-day/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 0.1,  kind: 'emphasis', periodId: 'denial',                     label: '행사 취재' , image: './images/54_groundhog-day/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22,  storyTime: 0.0,  kind: 'emphasis', periodId: 'denial', eventId: 'wakeup', label: '같은 아침, 같은 노래' , image: './images/54_groundhog-day/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32,  storyTime: 0.0,  kind: 'emphasis', periodId: 'denial',                     label: '의심과 충격' , image: './images/54_groundhog-day/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 42,  storyTime: 0.0,  kind: 'emphasis', periodId: 'fun',                        label: '도둑질과 폭식' , image: './images/54_groundhog-day/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 52,  storyTime: 0.0,  kind: 'emphasis', periodId: 'fun',                        label: '낸시와 리타 유혹' , image: './images/54_groundhog-day/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 62,  storyTime: 0.0,  kind: 'emphasis', periodId: 'despair',eventId: 'die',    label: '자살 시도' , image: './images/54_groundhog-day/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 72,  storyTime: 0.0,  kind: 'emphasis', periodId: 'despair',                    label: '죽어도 깨어남' , image: './images/54_groundhog-day/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 80,  storyTime: 0.0,  kind: 'emphasis', periodId: 'growth',                     label: '리타에게 진솔' , image: './images/54_groundhog-day/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88,  storyTime: 0.0,  kind: 'emphasis', periodId: 'growth',                     label: '피아노와 얼음조각' , image: './images/54_groundhog-day/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 94,  storyTime: 0.0,  kind: 'emphasis', periodId: 'growth',                     label: '노인 구하기 실패' , image: './images/54_groundhog-day/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 98,  storyTime: 0.1,  kind: 'emphasis', periodId: 'exit',   eventId: 'break',  label: '완벽한 하루와 깨어남' , image: './images/54_groundhog-day/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'loop' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'loop' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
