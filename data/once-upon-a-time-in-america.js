// 원스 어폰 어 타임 인 아메리카 — Triple-line (1922 / 1933 / 1968 세 시기 교차)
// TODO: filmTime 정밀 측정 필요.

export const onceUponATimeInAmerica = {
  id: 'once-upon-a-time-in-america',
  title: '원스 어폰 어 타임 인 아메리카',
  titleEn: 'Once Upon a Time in America',
  director: '세르지오 레오네',
  directorEn: 'Sergio Leone',
  year: 1984,
  runtime: 229,
  type: 'multiple-timeline',
  totalShots: 2200,
  poster: './images/44_once-upon-a-time-in-america/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1922,
    max: 1968,
    note: '1922 아동기 / 1933 청년 / 1968 노년 3시기.',
  },

  events: [
    { id: 'betray', label: '배신/밀고',     color: '#E53935' },
    { id: 'love',   label: '데보라 사랑',   color: '#F9A825' },
    { id: 'opium',  label: '아편굴 (프레임)', color: '#1E88E5' },
  ],

  periods: [
    { id: '1922', label: '1922 — 어린 시절',  labelEn: '1922', shape: 'triangle' },
    { id: '1933', label: '1933 — 갱스터',    labelEn: '1933', shape: 'square'   },
    { id: '1968', label: '1968 — 노년',     labelEn: '1968', shape: 'circle'   },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1933, kind: 'emphasis', periodId: '1933', eventId: 'betray', label: 'Eve 살해, 도주', image: './images/44_once-upon-a-time-in-america/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 12,  storyTime: 1933, kind: 'emphasis', periodId: '1933', eventId: 'opium', label: '아편굴 흡연', image: './images/44_once-upon-a-time-in-america/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 25,  storyTime: 1968, kind: 'emphasis', periodId: '1968',                    label: '옛 친구 방문', image: './images/44_once-upon-a-time-in-america/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 38,  storyTime: 1922, kind: 'emphasis', periodId: '1922',                    label: '브루클린의 4인방', image: './images/44_once-upon-a-time-in-america/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 1922, kind: 'emphasis', periodId: '1922', eventId: 'love',  label: '도미닉 사망과 첫사랑', image: './images/44_once-upon-a-time-in-america/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 75,  storyTime: 1933, kind: 'emphasis', periodId: '1933',                    label: '강도와 부의 정점', image: './images/44_once-upon-a-time-in-america/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 95,  storyTime: 1933, kind: 'emphasis', periodId: '1933', eventId: 'love',  label: '데보라 댄스와 강간', image: './images/44_once-upon-a-time-in-america/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 115, storyTime: 1933, kind: 'emphasis', periodId: '1933',                    label: '맥스의 도박', image: './images/44_once-upon-a-time-in-america/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 135, storyTime: 1933, kind: 'emphasis', periodId: '1933', eventId: 'betray',label: '친구들 밀고', image: './images/44_once-upon-a-time-in-america/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 155, storyTime: 1968, kind: 'emphasis', periodId: '1968',                    label: '베일리 장관의 정체', image: './images/44_once-upon-a-time-in-america/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 180, storyTime: 1968, kind: 'emphasis', periodId: '1968',                    label: '데보라 재회', image: './images/44_once-upon-a-time-in-america/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 205, storyTime: 1968, kind: 'emphasis', periodId: '1968', eventId: 'betray',label: '맥스의 진실', image: './images/44_once-upon-a-time-in-america/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 225, storyTime: 1933, kind: 'emphasis', periodId: '1933', eventId: 'opium', label: '아편굴의 미소', image: './images/44_once-upon-a-time-in-america/p13-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'flashback' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
    { from: 'p12', to: 'p13', kind: 'flashback' },
  ],

  omissions: [],
};
