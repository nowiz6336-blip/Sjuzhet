// 트리 오브 라이프 — Lyrical (한 가족 + 우주 창조 + 사후 vision)
// TODO: filmTime 정밀 측정 필요.

export const treeOfLife = {
  id: 'tree-of-life',
  title: '트리 오브 라이프',
  titleEn: 'The Tree of Life',
  director: '테렌스 맬릭',
  directorEn: 'Terrence Malick',
  year: 2011,
  runtime: 139,
  type: 'flashback',
  totalShots: 1600,
  poster: './images/33_tree-of-life/poster.jpg',

  storyTime: {
    unit: 'year',
    min: -4000000000,
    max: 2011,
    note: '40억년 전~현재 + 텍사스 1950s.',
  },

  events: [
    { id: 'create',label: '우주 창조',       color: '#1E88E5' },
    { id: 'death', label: '동생 사망 (트리거)', color: '#E53935' },
    { id: 'reun',  label: '사후 vision',     color: '#F9A825' },
  ],

  periods: [
    { id: 'cosmos', label: '우주 — 시작',         labelEn: 'COSMOS',   shape: 'pentagon' },
    { id: 'child',  label: '1950s — 어린 시절',   labelEn: 'CHILD',    shape: 'triangle' },
    { id: 'adult',  label: '현재 — 노년 Jack',    labelEn: 'ADULT',    shape: 'circle'   },
    { id: 'beach',  label: '해변 — 사후',         labelEn: 'BEACH',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1968, kind: 'emphasis', periodId: 'adult', eventId: 'death', label: '동생 사망 전보' , image: './images/33_tree-of-life/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: 2011, kind: 'emphasis', periodId: 'adult',                   label: '노년 Jack, 빌딩 사이' , image: './images/33_tree-of-life/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: -4e9, kind: 'emphasis', periodId: 'cosmos',eventId: 'create',label: '빅뱅' , image: './images/33_tree-of-life/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 35,  storyTime: -65e6,kind: 'emphasis', periodId: 'cosmos',                  label: '공룡과 자비' , image: './images/33_tree-of-life/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 48,  storyTime: 1949, kind: 'emphasis', periodId: 'child',                    label: 'Jack 탄생' , image: './images/33_tree-of-life/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60,  storyTime: 1953, kind: 'emphasis', periodId: 'child',                    label: '형제 셋, 어머니의 사랑' , image: './images/33_tree-of-life/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 1956, kind: 'emphasis', periodId: 'child',                    label: '아버지의 엄격함' , image: './images/33_tree-of-life/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 1960, kind: 'emphasis', periodId: 'child',                    label: '반항과 친구의 죽음' , image: './images/33_tree-of-life/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 1962, kind: 'emphasis', periodId: 'child',                    label: '이사' , image: './images/33_tree-of-life/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 120, storyTime: 2011, kind: 'emphasis', periodId: 'beach', eventId: 'reun', label: '해변의 재회' , image: './images/33_tree-of-life/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 135, storyTime: 2011, kind: 'emphasis', periodId: 'adult',                   label: '해바라기와 빛' , image: './images/33_tree-of-life/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
