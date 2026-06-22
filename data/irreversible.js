// 돌이킬 수 없는 — 12개 long-take 시퀀스가 역순 배열
// 14점 시범치 — 12 시퀀스 + 시작/끝 정보.

export const irreversible = {
  id: 'irreversible',
  title: '돌이킬 수 없는',
  titleEn: 'Irréversible',
  director: '가스파 노에',
  directorEn: 'Gaspar Noé',
  year: 2002,
  runtime: 97,
  type: 'reverse-chronology',
  totalShots: 12,
  poster: './images/10_irreversible/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 12,
    note: '하룻밤 12 long-take 끝→시작 + 카메라 역회전.',
  },

  events: [
    { id: 'climax',    label: '폭력의 정점', color: '#E53935' },
    { id: 'encounter', label: '연인의 한때', color: '#F9A825' },
  ],

  periods: [
    { id: 'aftermath', label: '여파',            labelEn: 'AFTERMATH',  shape: 'pentagon' },
    { id: 'rampage',   label: '복수의 광기',     labelEn: 'RAMPAGE',    shape: 'diamond'  },
    { id: 'assault',   label: '결정적 사건',     labelEn: 'ASSAULT',    shape: 'triangle' },
    { id: 'party',     label: '파티',            labelEn: 'PARTY',      shape: 'square'   },
    { id: 'morning',   label: '아침·공원',       labelEn: 'MORNING',    shape: 'circle'   },
  ],

  points: [
    { id: 'i1',  filmTime: 0,  storyTime: 12, kind: 'emphasis', periodId: 'aftermath', label: '텅 빈 방의 대화' , image: './images/10_irreversible/i1-tmdb.jpg' },
    { id: 'i2',  filmTime: 8,  storyTime: 11, kind: 'emphasis', periodId: 'aftermath', label: '길거리의 들것' , image: './images/10_irreversible/i2-tmdb.jpg' },
    { id: 'i3',  filmTime: 17, storyTime: 10, kind: 'emphasis', periodId: 'rampage',   label: 'Rectum 입구' , image: './images/10_irreversible/i3-tmdb.jpg' },
    { id: 'i4',  filmTime: 28, storyTime: 9,  kind: 'emphasis', periodId: 'rampage',   eventId: 'climax', label: 'Rectum의 소화기' , image: './images/10_irreversible/i4-tmdb.jpg' },
    { id: 'i5',  filmTime: 38, storyTime: 8,  kind: 'emphasis', periodId: 'rampage',   label: '택시와 복수의 결심' , image: './images/10_irreversible/i5-tmdb.jpg' },
    { id: 'i6',  filmTime: 48, storyTime: 7,  kind: 'emphasis', periodId: 'assault',   label: '지하도의 진입' , image: './images/10_irreversible/i6-tmdb.jpg' },
    { id: 'i7',  filmTime: 58, storyTime: 7,  kind: 'emphasis', periodId: 'assault',   eventId: 'climax', label: '지하도의 폭력' , image: './images/10_irreversible/i7-tmdb.jpg' },
    { id: 'i8',  filmTime: 68, storyTime: 6,  kind: 'emphasis', periodId: 'party',     label: '알렉스의 이탈' , image: './images/10_irreversible/i8-tmdb.jpg' },
    { id: 'i9',  filmTime: 76, storyTime: 5,  kind: 'emphasis', periodId: 'party',     label: '파티의 다툼' , image: './images/10_irreversible/i9-tmdb.jpg' },
    { id: 'i10', filmTime: 82, storyTime: 4,  kind: 'emphasis', periodId: 'party',     label: '파티 도착' , image: './images/10_irreversible/i10-tmdb.jpg' },
    { id: 'i11', filmTime: 88, storyTime: 2,  kind: 'emphasis', periodId: 'morning',   label: '지하철의 길' , image: './images/10_irreversible/i11-tmdb.jpg' },
    { id: 'i12', filmTime: 93, storyTime: 1,  kind: 'emphasis', periodId: 'morning',   eventId: 'encounter', label: '아파트의 임신 소식' , image: './images/10_irreversible/i12-tmdb.jpg' },
    { id: 'i13', filmTime: 95, storyTime: 0.5, kind: 'emphasis', periodId: 'morning',   label: '공원의 평온' , image: './images/10_irreversible/i13-tmdb.jpg' },
    { id: 'i14', filmTime: 96, storyTime: 0,  kind: 'emphasis', periodId: 'morning',   label: 'Time destroys all 자막' , image: './images/10_irreversible/i14-tmdb.jpg' },
  ],

  connections: [
    { from: 'i1',  to: 'i2',  kind: 'progress'  },
    { from: 'i2',  to: 'i3',  kind: 'flashback' },
    { from: 'i3',  to: 'i4',  kind: 'flashback' },
    { from: 'i4',  to: 'i5',  kind: 'flashback' },
    { from: 'i5',  to: 'i6',  kind: 'flashback' },
    { from: 'i6',  to: 'i7',  kind: 'flashback' },
    { from: 'i7',  to: 'i8',  kind: 'flashback' },
    { from: 'i8',  to: 'i9',  kind: 'flashback' },
    { from: 'i9',  to: 'i10', kind: 'flashback' },
    { from: 'i10', to: 'i11', kind: 'flashback' },
    { from: 'i11', to: 'i12', kind: 'flashback' },
    { from: 'i12', to: 'i13', kind: 'flashback' },
    { from: 'i13', to: 'i14', kind: 'progress'  },
  ],

  omissions: [],
};
