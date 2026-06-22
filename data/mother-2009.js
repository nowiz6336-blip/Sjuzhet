// 마더 — Mystery reveal (어머니가 진실을 발견하고 묻는 이야기)
// TODO: filmTime 정밀 측정 필요.

export const mother2009 = {
  id: 'mother-2009',
  title: '마더',
  titleEn: 'Mother',
  director: '봉준호',
  directorEn: 'Bong Joon-ho',
  year: 2009,
  runtime: 129,
  type: 'unreliable-narrator',
  totalShots: 1100,
  poster: './images/86_mother-2009/poster.jpg',

  storyTime: {
    unit: 'week',
    min: 0,
    max: 12,
    note: '3개월, 사건 → 진실 → 망각.',
  },

  events: [
    { id: 'kill',  label: '여학생 사망',     color: '#E53935' },
    { id: 'arr',   label: '도준 체포',       color: '#1E88E5' },
    { id: 'rev',   label: '진실 폭로',       color: '#F9A825' },
  ],

  periods: [
    { id: 'open',  label: '오프닝 — 들판 춤', labelEn: 'OPEN',    shape: 'diamond'  },
    { id: 'crime', label: '사건',             labelEn: 'CRIME',   shape: 'circle'   },
    { id: 'invest',label: '어머니의 수사',     labelEn: 'INVEST',  shape: 'square'   },
    { id: 'rev',   label: '진실',             labelEn: 'REVEAL',  shape: 'triangle' },
    { id: 'forget',label: '망각 (버스)',     labelEn: 'FORGET',  shape: 'pentagon' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 12, kind: 'emphasis', periodId: 'open',                       label: '들판의 춤' , image: './images/86_mother-2009/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 0,  kind: 'emphasis', periodId: 'crime',                      label: '도준, 차 사고' , image: './images/86_mother-2009/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 22, storyTime: 1,  kind: 'emphasis', periodId: 'crime', eventId: 'kill',  label: '옥상의 아정 시신' , image: './images/86_mother-2009/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32, storyTime: 1.5,kind: 'emphasis', periodId: 'crime', eventId: 'arr',  label: '도준 체포와 자백' , image: './images/86_mother-2009/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45, storyTime: 2,  kind: 'emphasis', periodId: 'invest',                    label: '변호사 무능' , image: './images/86_mother-2009/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58, storyTime: 3,  kind: 'emphasis', periodId: 'invest',                    label: '진태 의심' , image: './images/86_mother-2009/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 5,  kind: 'emphasis', periodId: 'invest',                    label: '아정의 휴대폰 매춘' , image: './images/86_mother-2009/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 7,  kind: 'emphasis', periodId: 'invest',                    label: '폐기물 노인' , image: './images/86_mother-2009/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 98, storyTime: 8,  kind: 'emphasis', periodId: 'rev',  eventId: 'rev',   label: '노인의 증언, 도준이 범인' , image: './images/86_mother-2009/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 108, storyTime: 8.5,kind: 'emphasis', periodId: 'rev',                      label: '노인 살해와 방화' , image: './images/86_mother-2009/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 120, storyTime: 11, kind: 'emphasis', periodId: 'forget',                   label: '도준 출소, 침통 발견' , image: './images/86_mother-2009/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 126, storyTime: 12, kind: 'emphasis', periodId: 'forget',                   label: '버스의 어머니, 망각의 침' , image: './images/86_mother-2009/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
    { from: 'p11', to: 'p12', kind: 'progress' },
  ],

  omissions: [],
};
