// 매디슨 카운티의 다리 — Frame (자녀들이 어머니 일기 발견)
// TODO: filmTime 정밀 측정 필요.

export const madisonCounty = {
  id: 'madison-county',
  title: '매디슨 카운티의 다리',
  titleEn: 'The Bridges of Madison County',
  director: '클린트 이스트우드',
  directorEn: 'Clint Eastwood',
  year: 1995,
  runtime: 135,
  type: 'frame-narrative',
  totalShots: 1100,
  poster: './images/51_madison-county/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1965,
    max: 1989,
    note: '1989 프레임 + 1965 4일 회상.',
  },

  events: [
    { id: 'meet',  label: '만남',         color: '#1E88E5' },
    { id: 'love',  label: '4일 사랑',     color: '#F9A825' },
    { id: 'sep',   label: '이별/선택',    color: '#E53935' },
  ],

  periods: [
    { id: 'present', label: '1989 — 장례, 일기', labelEn: 'PRESENT', shape: 'circle'   },
    { id: 'pastA',   label: '1965 — Day 1~2',   labelEn: 'PAST A',  shape: 'square'   },
    { id: 'pastB',   label: '1965 — Day 3~4',   labelEn: 'PAST B',  shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1989, kind: 'emphasis', periodId: 'present',                  label: '자녀들과 어머니 유품' , image: './images/51_madison-county/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10,  storyTime: 1989, kind: 'emphasis', periodId: 'present',                  label: '일기 발견' , image: './images/51_madison-county/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: 1965, kind: 'emphasis', periodId: 'pastA',  eventId: 'meet', label: '농장의 Robert' , image: './images/51_madison-county/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 30,  storyTime: 1965, kind: 'emphasis', periodId: 'pastA',                    label: '산책과 다리 사진' , image: './images/51_madison-county/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45,  storyTime: 1965, kind: 'emphasis', periodId: 'pastA',                    label: '저녁 식사와 음악' , image: './images/51_madison-county/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 60,  storyTime: 1965, kind: 'emphasis', periodId: 'pastA',  eventId: 'love', label: '첫날밤' , image: './images/51_madison-county/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 75,  storyTime: 1965, kind: 'emphasis', periodId: 'pastB',                    label: '떠나자는 제안' , image: './images/51_madison-county/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 90,  storyTime: 1965, kind: 'emphasis', periodId: 'pastB',                    label: '도시 산책과 댄스' , image: './images/51_madison-county/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 105, storyTime: 1965, kind: 'emphasis', periodId: 'pastB',  eventId: 'sep', label: '가족 귀가와 마지막 만남' , image: './images/51_madison-county/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 118, storyTime: 1965, kind: 'emphasis', periodId: 'pastB',  eventId: 'sep', label: '빗속의 트럭' , image: './images/51_madison-county/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 130, storyTime: 1989, kind: 'emphasis', periodId: 'present',                  label: '자녀들의 유언 이행' , image: './images/51_madison-county/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'progress' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'jump' },
  ],

  omissions: [],
};
