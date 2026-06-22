// 소스 코드 — 시간루프 (열차 폭파 마지막 8분 반복)
// TODO: filmTime 정밀 측정 필요.

export const sourceCode = {
  id: 'source-code',
  title: '소스 코드',
  titleEn: 'Source Code',
  director: '던컨 존스',
  directorEn: 'Duncan Jones',
  year: 2011,
  runtime: 93,
  type: 'time-loop',
  totalShots: 1200,
  poster: './images/56_source-code/poster.jpg',

  storyTime: {
    unit: 'minute',
    min: 0,
    max: 8,
    note: '8분 마지막 기억 반복 + 외부 1일.',
  },

  events: [
    { id: 'enter', label: 'Source Code 진입',  color: '#1E88E5' },
    { id: 'boom', label: '열차 폭파',         color: '#E53935' },
    { id: 'free', label: '루프 탈출',         color: '#F9A825' },
  ],

  periods: [
    { id: 'pod',   label: '캡슐 (현실)',       labelEn: 'POD',    shape: 'circle'   },
    { id: 'train', label: '열차 (시뮬레이션)', labelEn: 'TRAIN',  shape: 'square'   },
    { id: 'final', label: '최종 분기',         labelEn: 'FINAL',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'train', eventId: 'enter', label: '열차와 크리스티나' , image: './images/56_source-code/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 7,  storyTime: 8,   kind: 'emphasis', periodId: 'train', eventId: 'boom',  label: '폭파, 첫 루프 종료' , image: './images/56_source-code/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 12, storyTime: 0,   kind: 'emphasis', periodId: 'pod',                      label: '굿윈의 임무 설명' , image: './images/56_source-code/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 22, storyTime: 0,   kind: 'emphasis', periodId: 'train', eventId: 'enter', label: '재진입, 단서 수집' , image: './images/56_source-code/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 35, storyTime: 0,   kind: 'emphasis', periodId: 'pod',                      label: '정체 의심' , image: './images/56_source-code/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 48, storyTime: 0,   kind: 'emphasis', periodId: 'train',                    label: '용의자 식별' , image: './images/56_source-code/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 60, storyTime: 0,   kind: 'emphasis', periodId: 'pod',                      label: '굿윈에게 진실' , image: './images/56_source-code/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 72, storyTime: 0,   kind: 'emphasis', periodId: 'train',                    label: '범인 체포' , image: './images/56_source-code/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 82, storyTime: 0,   kind: 'emphasis', periodId: 'final', eventId: 'free',  label: '시간 정지와 키스' , image: './images/56_source-code/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 90, storyTime: 0,   kind: 'emphasis', periodId: 'final',                    label: '대체 현실의 존재' , image: './images/56_source-code/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'loop' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'loop' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'loop' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
