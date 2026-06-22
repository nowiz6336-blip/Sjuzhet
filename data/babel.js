// 바벨 — Hyperlink cinema (4개 스토리라인 교차, 시간 어긋남)
// 모로코·일본·미국·멕시코 4지역. 일본 스토리는 다른 시점일 가능성.
// TODO: filmTime 정밀 측정 필요.

export const babel = {
  id: 'babel',
  title: '바벨',
  titleEn: 'Babel',
  director: '알레한드로 곤잘레스 이냐리투',
  directorEn: 'Alejandro González Iñárritu',
  year: 2006,
  runtime: 143,
  type: 'hyperlink',
  totalShots: 1400,
  poster: './images/22_babel/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 5,
    note: '4지역 5일. 일본선 시점 불일치 가능.',
  },

  events: [
    { id: 'gunshot', label: '총격 (트리거)',   color: '#E53935' },
    { id: 'rescue',  label: '구조/이송',      color: '#1E88E5' },
    { id: 'gift',    label: '총 선물 (과거)',  color: '#F9A825' },
  ],

  periods: [
    { id: 'morocco', label: '모로코 — 수전 총격', labelEn: 'MOROCCO', shape: 'circle'   },
    { id: 'japan',   label: '일본 — 치에코',      labelEn: 'JAPAN',   shape: 'triangle' },
    { id: 'mexico',  label: '멕시코 — 보모',      labelEn: 'MEXICO',  shape: 'square'   },
    { id: 'us',      label: '미국 — 아이들',      labelEn: 'US',      shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 3,   storyTime: 0,   kind: 'emphasis', periodId: 'morocco', eventId: 'gift',    label: '농부와 사냥총', image: './images/22_babel/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,   storyTime: 1,   kind: 'emphasis', periodId: 'morocco',                      label: '소년들의 사격', image: './images/22_babel/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 14,  storyTime: 1.2, kind: 'emphasis', periodId: 'morocco', eventId: 'gunshot', label: '수전의 피격', image: './images/22_babel/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 22,  storyTime: 1.3, kind: 'emphasis', periodId: 'us',                           label: '아멜리아의 결혼식', image: './images/22_babel/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 30,  storyTime: 1.5, kind: 'emphasis', periodId: 'japan',                        label: '도쿄의 치에코', image: './images/22_babel/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 42,  storyTime: 1.6, kind: 'emphasis', periodId: 'morocco',                      label: '마을의 응급 처치', image: './images/22_babel/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 55,  storyTime: 2,   kind: 'emphasis', periodId: 'us',                           label: '아이들과 멕시코행', image: './images/22_babel/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 68,  storyTime: 2.2, kind: 'emphasis', periodId: 'mexico',                       label: '결혼식', image: './images/22_babel/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 78,  storyTime: 2.5, kind: 'emphasis', periodId: 'japan',                        label: '클럽과 약물', image: './images/22_babel/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88,  storyTime: 2.7, kind: 'emphasis', periodId: 'morocco', eventId: 'rescue',  label: '구급 헬기', image: './images/22_babel/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 100, storyTime: 3,   kind: 'emphasis', periodId: 'mexico',                       label: '국경의 도주', image: './images/22_babel/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 110, storyTime: 3.2, kind: 'emphasis', periodId: 'morocco',                      label: '추격과 형의 죽음', image: './images/22_babel/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 122, storyTime: 3.5, kind: 'emphasis', periodId: 'mexico',                       label: '사막에서 길을 잃다', image: './images/22_babel/p13-tmdb.jpg' },
    { id: 'p14', filmTime: 132, storyTime: 4,   kind: 'emphasis', periodId: 'japan', eventId: 'gift',       label: '형사에게 건넨 쪽지', image: './images/22_babel/p14-tmdb.jpg' },
    { id: 'p15', filmTime: 140, storyTime: 4.5, kind: 'emphasis', periodId: 'japan',                        label: '아버지와 발코니', image: './images/22_babel/p15-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1',  to: 'p2',  kind: 'progress' },
    { from: 'p2',  to: 'p3',  kind: 'progress' },
    { from: 'p3',  to: 'p4',  kind: 'jump'     },
    { from: 'p4',  to: 'p5',  kind: 'jump'     },
    { from: 'p5',  to: 'p6',  kind: 'jump'     },
    { from: 'p6',  to: 'p7',  kind: 'jump'     },
    { from: 'p7',  to: 'p8',  kind: 'progress' },
    { from: 'p8',  to: 'p9',  kind: 'jump'     },
    { from: 'p9',  to: 'p10', kind: 'jump'     },
    { from: 'p10', to: 'p11', kind: 'jump'     },
    { from: 'p11', to: 'p12', kind: 'jump'     },
    { from: 'p12', to: 'p13', kind: 'jump'     },
    { from: 'p13', to: 'p14', kind: 'jump'     },
    { from: 'p14', to: 'p15', kind: 'progress' },
  ],

  omissions: [],
};
