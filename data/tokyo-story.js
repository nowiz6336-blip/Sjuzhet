// 도쿄 이야기 — Linear (노부부의 도쿄 자녀 방문, 어머니 사망)
// TODO: filmTime 정밀 측정 필요.

export const tokyoStory = {
  id: 'tokyo-story',
  title: '도쿄 이야기',
  titleEn: 'Tokyo Story',
  director: '오즈 야스지로',
  directorEn: 'Yasujirō Ozu',
  year: 1953,
  runtime: 136,
  type: 'linear',
  totalShots: 800,
  poster: './images/94_tokyo-story/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 14,
    note: '2주 여정 + 사망 + 장례.',
  },

  events: [
    { id: 'travel',label: '여행 — 도쿄',     color: '#1E88E5' },
    { id: 'die',   label: '어머니 사망',     color: '#E53935' },
    { id: 'fun',   label: '장례',           color: '#F9A825' },
  ],

  periods: [
    { id: 'home',  label: '오노미치 — 출발', labelEn: 'HOME',    shape: 'circle'   },
    { id: 'tokyo', label: '도쿄 — 자녀들',   labelEn: 'TOKYO',   shape: 'square'   },
    { id: 'spa',   label: '온천 — 외면',    labelEn: 'SPA',     shape: 'triangle' },
    { id: 'fun',   label: '귀가 → 장례',    labelEn: 'FUNERAL', shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,  kind: 'emphasis', periodId: 'home',                       label: '노부부와 짐 정리' , image: './images/94_tokyo-story/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12, storyTime: 1,  kind: 'emphasis', periodId: 'tokyo',  eventId: 'travel',label: '도쿄 도착, 큰아들' , image: './images/94_tokyo-story/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28, storyTime: 3,  kind: 'emphasis', periodId: 'tokyo',                      label: '며느리 노리코' , image: './images/94_tokyo-story/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 45, storyTime: 5,  kind: 'emphasis', periodId: 'tokyo',                      label: '자녀들의 바쁨과 외면' , image: './images/94_tokyo-story/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 60, storyTime: 6,  kind: 'emphasis', periodId: 'spa',                        label: '온천과 소란' , image: './images/94_tokyo-story/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 75, storyTime: 8,  kind: 'emphasis', periodId: 'spa',                        label: '귀향 결심' , image: './images/94_tokyo-story/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 88, storyTime: 9,  kind: 'emphasis', periodId: 'tokyo',                      label: '노리코의 환대' , image: './images/94_tokyo-story/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 11,kind: 'emphasis', periodId: 'fun',                        label: '귀가와 어머니 쓰러짐' , image: './images/94_tokyo-story/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 12,kind: 'emphasis', periodId: 'fun',   eventId: 'die',   label: '어머니 사망' , image: './images/94_tokyo-story/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 125, storyTime: 13,kind: 'emphasis', periodId: 'fun',   eventId: 'fun',   label: '장례, 자녀들 떠남' , image: './images/94_tokyo-story/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 132, storyTime: 14,kind: 'emphasis', periodId: 'fun',                        label: '홀로 남은 아버지, 노리코에게 시계' , image: './images/94_tokyo-story/p11-tmdb.jpg' },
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
