// 메멘토 — 이중 시간선 (정순 흑백 통화 + 역순 컬러 시퀀스)
// 영화 본 구조: 컬러 22 시퀀스가 역순, 흑백 11 시퀀스가 정순으로 교차, 끝에서 한 점으로 수렴.
// TODO: filmTime/storyTime 정밀 측정 필요.

export const memento = {
  id: 'memento',
  title: '메멘토',
  titleEn: 'Memento',
  director: '크리스토퍼 놀란',
  directorEn: 'Christopher Nolan',
  year: 2000,
  runtime: 113,
  type: 'multiple-timeline',
  totalShots: 1700,
  poster: './images/02_memento/poster.jpg',

  storyTime: {
    unit: 'episode',
    min: 0,
    max: 22,
    note: '에피소드 0(이른) ~ 22(살해) + 두 시간선 수렴.',
  },

  events: [
    { id: 'climax',   label: '살해',        color: '#E53935' },
    { id: 'reveal',   label: '결정적 폭로', color: '#1E88E5' },
  ],

  periods: [
    { id: 'bw-call',   label: '흑백 통화 (정순)',   labelEn: 'B&W CALL',  shape: 'square'  },
    { id: 'color-day', label: '컬러 시퀀스 (역순)', labelEn: 'COLOR REV', shape: 'circle'  },
    { id: 'converge',  label: '수렴 지점',          labelEn: 'CONVERGE',  shape: 'diamond' },
  ],

  points: [
    // ─── 오프닝: 살해 직후 (컬러 22) → 역순 ───
    { id: 'c1',  filmTime: 0,   storyTime: 22, kind: 'emphasis', periodId: 'color-day', eventId: 'climax', label: '폴라로이드, 살해 직후' , image: './images/02_memento/c1-tmdb.jpg' },
    { id: 'c2',  filmTime: 6,   storyTime: 21, kind: 'emphasis', periodId: 'color-day', label: '호텔로' , image: './images/02_memento/c2-tmdb.jpg' },
    { id: 'c3',  filmTime: 13,  storyTime: 20, kind: 'emphasis', periodId: 'color-day', label: '테디 등장' , image: './images/02_memento/c3-tmdb.jpg' },

    // 흑백 정순 시작 (모텔 통화)
    { id: 'bw1', filmTime: 4,   storyTime: 1,  kind: 'emphasis', periodId: 'bw-call', label: '모텔 통화' , image: './images/02_memento/bw1-tmdb.jpg' },
    { id: 'bw2', filmTime: 11,  storyTime: 2,  kind: 'emphasis', periodId: 'bw-call', label: 'Sammy 회상' , image: './images/02_memento/bw2-tmdb.jpg' },

    { id: 'c4',  filmTime: 20,  storyTime: 19, kind: 'emphasis', periodId: 'color-day', label: '도리스' , image: './images/02_memento/c4-tmdb.jpg' },
    { id: 'bw3', filmTime: 25,  storyTime: 3,  kind: 'emphasis', periodId: 'bw-call', label: '문신 설명' , image: './images/02_memento/bw3-tmdb.jpg' },

    { id: 'c5',  filmTime: 32,  storyTime: 18, kind: 'emphasis', periodId: 'color-day', label: '차 안 폭행 흔적' , image: './images/02_memento/c5-tmdb.jpg' },
    { id: 'bw4', filmTime: 37,  storyTime: 4,  kind: 'emphasis', periodId: 'bw-call', label: '보험 조사관 회상' , image: './images/02_memento/bw4-tmdb.jpg' },

    { id: 'c6',  filmTime: 44,  storyTime: 17, kind: 'emphasis', periodId: 'color-day', label: '모텔 방' , image: './images/02_memento/c6-tmdb.jpg' },
    { id: 'bw5', filmTime: 50,  storyTime: 5,  kind: 'emphasis', periodId: 'bw-call', label: 'Sammy의 결말' , image: './images/02_memento/bw5-tmdb.jpg' },

    { id: 'c7',  filmTime: 57,  storyTime: 16, kind: 'emphasis', periodId: 'color-day', label: '나탈리 술집' , image: './images/02_memento/c7-tmdb.jpg' },
    { id: 'bw6', filmTime: 63,  storyTime: 6,  kind: 'emphasis', periodId: 'bw-call', label: '자기 의심' , image: './images/02_memento/bw6-tmdb.jpg' },

    { id: 'c8',  filmTime: 70,  storyTime: 15, kind: 'emphasis', periodId: 'color-day', label: '나탈리 집' , image: './images/02_memento/c8-tmdb.jpg' },
    { id: 'bw7', filmTime: 76,  storyTime: 7,  kind: 'emphasis', periodId: 'bw-call', label: '새 폴라로이드' , image: './images/02_memento/bw7-tmdb.jpg' },

    { id: 'c9',  filmTime: 82,  storyTime: 14, kind: 'emphasis', periodId: 'color-day', eventId: 'reveal', label: 'Jimmy 만남' , image: './images/02_memento/c9-tmdb.jpg' },
    { id: 'bw8', filmTime: 88,  storyTime: 8,  kind: 'emphasis', periodId: 'bw-call', label: '도리스 회상' , image: './images/02_memento/bw8-tmdb.jpg' },

    { id: 'c10', filmTime: 94,  storyTime: 13, kind: 'emphasis', periodId: 'color-day', label: '차 추격' , image: './images/02_memento/c10-tmdb.jpg' },
    { id: 'bw9', filmTime: 99,  storyTime: 9,  kind: 'emphasis', periodId: 'bw-call', label: 'Sammy = 나' , image: './images/02_memento/bw9-tmdb.jpg' },

    // ─── 수렴 — 흑백과 컬러가 한 점에서 만남 ───
    { id: 'conv', filmTime: 108, storyTime: 12, kind: 'emphasis', periodId: 'converge', eventId: 'reveal', label: 'Jimmy 살해, 컬러 전환' , image: './images/02_memento/conv-tmdb.jpg' },
    { id: 'end',  filmTime: 113, storyTime: 22, kind: 'emphasis', periodId: 'converge', label: '차 안 결의' , image: './images/02_memento/end-tmdb.jpg' },
  ],

  connections: [
    // 컬러 (역순)
    { from: 'c1', to: 'c2', kind: 'flashback' },
    { from: 'c2', to: 'c3', kind: 'flashback' },
    { from: 'c3', to: 'c4', kind: 'flashback' },
    { from: 'c4', to: 'c5', kind: 'flashback' },
    { from: 'c5', to: 'c6', kind: 'flashback' },
    { from: 'c6', to: 'c7', kind: 'flashback' },
    { from: 'c7', to: 'c8', kind: 'flashback' },
    { from: 'c8', to: 'c9', kind: 'flashback' },
    { from: 'c9', to: 'c10', kind: 'flashback' },
    { from: 'c10', to: 'conv', kind: 'flashback' },
    // 흑백 (정순)
    { from: 'bw1', to: 'bw2', kind: 'progress' },
    { from: 'bw2', to: 'bw3', kind: 'progress' },
    { from: 'bw3', to: 'bw4', kind: 'progress' },
    { from: 'bw4', to: 'bw5', kind: 'progress' },
    { from: 'bw5', to: 'bw6', kind: 'progress' },
    { from: 'bw6', to: 'bw7', kind: 'progress' },
    { from: 'bw7', to: 'bw8', kind: 'progress' },
    { from: 'bw8', to: 'bw9', kind: 'progress' },
    { from: 'bw9', to: 'conv', kind: 'progress' },
    { from: 'conv', to: 'end', kind: 'jump' },
  ],

  omissions: [],
};
