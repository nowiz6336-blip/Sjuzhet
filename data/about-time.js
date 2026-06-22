// 어바웃 타임 — 시간여행 (가족 능력, 자기 인생만 재여행)
// TODO: filmTime 정밀 측정 필요.

export const aboutTime = {
  id: 'about-time',
  title: '어바웃 타임',
  titleEn: 'About Time',
  director: '리처드 커티스',
  directorEn: 'Richard Curtis',
  year: 2013,
  runtime: 123,
  type: 'time-travel',
  totalShots: 1500,
  poster: './images/67_about-time/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 2008,
    max: 2018,
    note: '10년 인생 + 순간 재방문.',
  },

  events: [
    { id: 'rev',   label: '능력 알게 됨',    color: '#1E88E5' },
    { id: 'redo',  label: '재방문/수정',     color: '#F9A825' },
    { id: 'lose',  label: '상실/이별',       color: '#E53935' },
  ],

  periods: [
    { id: 'youth', label: '청년 — 21세',     labelEn: 'YOUTH',   shape: 'circle'   },
    { id: 'mary',  label: 'Mary 만남',       labelEn: 'MARY',    shape: 'square'   },
    { id: 'fam',   label: '가족 시간',       labelEn: 'FAMILY',  shape: 'triangle' },
    { id: 'lose',  label: '아버지 상실',     labelEn: 'LOSS',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 2008, kind: 'emphasis', periodId: 'youth', eventId: 'rev',  label: '21세의 능력 발견', image: './images/67_about-time/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 2009, kind: 'emphasis', periodId: 'youth', eventId: 'redo', label: 'Charlotte와 키스 재시도', image: './images/67_about-time/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 2010, kind: 'emphasis', periodId: 'mary',                    label: '어둠 속의 첫 만남', image: './images/67_about-time/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 2010, kind: 'emphasis', periodId: 'mary', eventId: 'redo', label: 'Mary와의 첫날밤', image: './images/67_about-time/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 50,  storyTime: 2011, kind: 'emphasis', periodId: 'mary',                    label: '청혼', image: './images/67_about-time/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 62,  storyTime: 2012, kind: 'emphasis', periodId: 'fam',                     label: '결혼식', image: './images/67_about-time/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 2013, kind: 'emphasis', periodId: 'fam',                     label: '첫 아이의 출산', image: './images/67_about-time/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 88,  storyTime: 2015, kind: 'emphasis', periodId: 'fam', eventId: 'redo', label: '동생의 사고와 대가', image: './images/67_about-time/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 100, storyTime: 2016, kind: 'emphasis', periodId: 'lose',                    label: '아버지의 암 진단', image: './images/67_about-time/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 112, storyTime: 2017, kind: 'emphasis', periodId: 'lose', eventId: 'lose', label: '아버지의 죽음', image: './images/67_about-time/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 120, storyTime: 2018, kind: 'emphasis', periodId: 'fam',                     label: '하루의 만끽', image: './images/67_about-time/p11-tmdb.jpg' },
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
