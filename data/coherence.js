// 코히어런스 — 평행우주 (혜성으로 multiple realities 교차)
// TODO: filmTime 정밀 측정 필요.

export const coherence = {
  id: 'coherence',
  title: '코히어런스',
  titleEn: 'Coherence',
  director: '제임스 워드 비킷',
  directorEn: 'James Ward Byrkit',
  year: 2013,
  runtime: 89,
  type: 'multiple-timeline',
  totalShots: 700,
  poster: './images/64_coherence/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 8,
    note: '저녁 식사 1회. 혜성 통과 중 다중 현실 중첩.',
  },

  events: [
    { id: 'comet', label: '혜성 통과',       color: '#E53935' },
    { id: 'split', label: 'reality 분기',   color: '#1E88E5' },
    { id: 'kill',  label: '대체 자아 제거', color: '#F9A825' },
  ],

  periods: [
    { id: 'dinner', label: '식사 — 보통 저녁', labelEn: 'DINNER',  shape: 'circle'   },
    { id: 'comet',  label: '혜성 — 정전',     labelEn: 'COMET',   shape: 'triangle' },
    { id: 'house2', label: '다른 집 방문',     labelEn: 'OTHER',   shape: 'square'   },
    { id: 'paranoia', label: '편집/혼란',     labelEn: 'PARANOIA',shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'dinner',                      label: '깨진 휴대폰' , image: './images/64_coherence/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0.5, kind: 'emphasis', periodId: 'dinner',                      label: '저녁 식사' , image: './images/64_coherence/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 1.5, kind: 'emphasis', periodId: 'comet', eventId: 'comet',    label: '정전, 혜성 통과' , image: './images/64_coherence/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 26, storyTime: 2,   kind: 'emphasis', periodId: 'comet',                      label: '다른 집의 불빛' , image: './images/64_coherence/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 36, storyTime: 2.5, kind: 'emphasis', periodId: 'house2',                      label: '정찰과 자기 사진' , image: './images/64_coherence/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 48, storyTime: 3,   kind: 'emphasis', periodId: 'house2', eventId: 'split',  label: '같은 집, 다른 자아' , image: './images/64_coherence/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 58, storyTime: 4,   kind: 'emphasis', periodId: 'paranoia',                    label: '식별 box' , image: './images/64_coherence/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 68, storyTime: 5,   kind: 'emphasis', periodId: 'paranoia',                    label: '진짜 친구의 의심' , image: './images/64_coherence/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78, storyTime: 7,   kind: 'emphasis', periodId: 'paranoia', eventId: 'kill', label: '행복한 reality와 교체' , image: './images/64_coherence/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 86, storyTime: 8,   kind: 'emphasis', periodId: 'paranoia',                    label: '아침, 잠재워진 Em' , image: './images/64_coherence/p10-tmdb.jpg' },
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
  ],

  omissions: [],
};
