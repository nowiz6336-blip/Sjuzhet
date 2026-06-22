// 잔느 딜망 — 거의 실시간 (대조군). 3일치 일상이 거의 비례.
// 의도적으로 점이 적게 — 행동 단위로만 (일과 단위).

export const jeanneDielman = {
  id: 'jeanne-dielman',
  title: '잔느 딜망',
  titleEn: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
  director: '샹탈 아커만',
  directorEn: 'Chantal Akerman',
  year: 1975,
  runtime: 201,
  type: 'real-time',
  totalShots: 70,
  poster: './images/04_jeanne-dielman/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 72,
    note: '3일 72h 등비례 + 반복 행동의 미세 균열.',
  },

  events: [
    { id: 'climax',    label: '결정적 폭력', color: '#E53935' },
    { id: 'encounter', label: '균열의 순간', color: '#F9A825' },
  ],

  periods: [
    { id: 'day1', label: '1일차 (월요일)', labelEn: 'DAY 1', shape: 'circle'  },
    { id: 'day2', label: '2일차 (화요일)', labelEn: 'DAY 2', shape: 'square'  },
    { id: 'day3', label: '3일차 (수요일)', labelEn: 'DAY 3', shape: 'diamond' },
  ],

  points: [
    // Day 1
    { id: 'j1',  filmTime: 0,   storyTime: 0,  kind: 'emphasis', periodId: 'day1', label: '첫 손님' , image: './images/04_jeanne-dielman/j1-tmdb.jpg' },
    { id: 'j2',  filmTime: 15,  storyTime: 1,  kind: 'emphasis', periodId: 'day1', label: '저녁 식사의 준비' , image: './images/04_jeanne-dielman/j2-tmdb.jpg' },
    { id: 'j3',  filmTime: 28,  storyTime: 3,  kind: 'emphasis', periodId: 'day1', label: '아들 귀가와 침묵의 식사' , image: './images/04_jeanne-dielman/j3-tmdb.jpg' },
    { id: 'j4',  filmTime: 45,  storyTime: 6,  kind: 'emphasis', periodId: 'day1', label: '신발 닦기와 취침' , image: './images/04_jeanne-dielman/j4-tmdb.jpg' },

    // Day 2 — 균열 시작
    { id: 'j5',  filmTime: 60,  storyTime: 24, kind: 'emphasis', periodId: 'day2', label: '늦은 기상' , image: './images/04_jeanne-dielman/j5-tmdb.jpg' },
    { id: 'j6',  filmTime: 80,  storyTime: 27, kind: 'emphasis', periodId: 'day2', eventId: 'encounter', label: '커피와 풀어진 머리' , image: './images/04_jeanne-dielman/j6-tmdb.jpg' },
    { id: 'j7',  filmTime: 100, storyTime: 30, kind: 'emphasis', periodId: 'day2', label: '두 번째 손님' , image: './images/04_jeanne-dielman/j7-tmdb.jpg' },
    { id: 'j8',  filmTime: 120, storyTime: 32, kind: 'emphasis', periodId: 'day2', eventId: 'encounter', label: '감자와 일과의 균열' , image: './images/04_jeanne-dielman/j8-tmdb.jpg' },
    { id: 'j9',  filmTime: 140, storyTime: 36, kind: 'emphasis', periodId: 'day2', label: '저녁 식사의 침묵' , image: './images/04_jeanne-dielman/j9-tmdb.jpg' },
    { id: 'j10', filmTime: 160, storyTime: 47, kind: 'emphasis', periodId: 'day2', label: '거울의 응시' , image: './images/04_jeanne-dielman/j10-tmdb.jpg' },

    // Day 3 — 결정적 사건
    { id: 'j11', filmTime: 175, storyTime: 60, kind: 'emphasis', periodId: 'day3', label: '카페의 오전' , image: './images/04_jeanne-dielman/j11-tmdb.jpg' },
    { id: 'j12', filmTime: 188, storyTime: 70, kind: 'emphasis', periodId: 'day3', eventId: 'climax', label: '세 번째 손님' , image: './images/04_jeanne-dielman/j12-tmdb.jpg' },
    { id: 'j13', filmTime: 197, storyTime: 71, kind: 'emphasis', periodId: 'day3', eventId: 'climax', label: '가위와 손님의 죽음' , image: './images/04_jeanne-dielman/j13-tmdb.jpg' },
    { id: 'j14', filmTime: 201, storyTime: 72, kind: 'emphasis', periodId: 'day3', label: '식탁의 정적' , image: './images/04_jeanne-dielman/j14-tmdb.jpg' },
  ],

  connections: [
    { from: 'j1',  to: 'j2',  kind: 'progress' },
    { from: 'j2',  to: 'j3',  kind: 'progress' },
    { from: 'j3',  to: 'j4',  kind: 'progress' },
    { from: 'j4',  to: 'j5',  kind: 'jump'     },
    { from: 'j5',  to: 'j6',  kind: 'progress' },
    { from: 'j6',  to: 'j7',  kind: 'progress' },
    { from: 'j7',  to: 'j8',  kind: 'progress' },
    { from: 'j8',  to: 'j9',  kind: 'progress' },
    { from: 'j9',  to: 'j10', kind: 'progress' },
    { from: 'j10', to: 'j11', kind: 'jump'     },
    { from: 'j11', to: 'j12', kind: 'progress' },
    { from: 'j12', to: 'j13', kind: 'progress' },
    { from: 'j13', to: 'j14', kind: 'progress' },
  ],

  omissions: [],
};
