// 라이언 일병 구하기 — Frame (1998 묘지 회상 → 1944 D-day)
// TODO: filmTime 정밀 측정 필요.

export const savingPrivateRyan = {
  id: 'saving-private-ryan',
  title: '라이언 일병 구하기',
  titleEn: 'Saving Private Ryan',
  director: '스티븐 스필버그',
  directorEn: 'Steven Spielberg',
  year: 1998,
  runtime: 169,
  type: 'frame-narrative',
  totalShots: 1700,
  poster: './images/53_saving-private-ryan/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1944,
    max: 1998,
    note: '1998 노년 Ryan 프레임 + 1944.6 ~ 11.',
  },

  events: [
    { id: 'dday',   label: 'D-day (오마하)',  color: '#E53935' },
    { id: 'mission',label: '임무 — 라이언 찾기', color: '#1E88E5' },
    { id: 'final',  label: '라멜 다리 방어',   color: '#F9A825' },
  ],

  periods: [
    { id: 'mem',   label: '1998 — 묘지',     labelEn: 'MEMORIAL', shape: 'circle'   },
    { id: 'dday',  label: 'D-day — 오마하',  labelEn: 'D-DAY',    shape: 'triangle' },
    { id: 'march', label: '내륙 행군',       labelEn: 'MARCH',    shape: 'square'   },
    { id: 'ramelle',label: '라멜 마을',      labelEn: 'RAMELLE',  shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,   storyTime: 1998, kind: 'emphasis', periodId: 'mem',                       label: '묘지의 노년 Ryan', image: './images/53_saving-private-ryan/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 5,   storyTime: 1944, kind: 'emphasis', periodId: 'dday',  eventId: 'dday',    label: '오마하 상륙', image: './images/53_saving-private-ryan/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28,  storyTime: 1944, kind: 'emphasis', periodId: 'dday',                       label: '해변 정복과 사상자', image: './images/53_saving-private-ryan/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 40,  storyTime: 1944, kind: 'emphasis', periodId: 'march', eventId: 'mission', label: '라이언 구출 임무', image: './images/53_saving-private-ryan/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 55,  storyTime: 1944, kind: 'emphasis', periodId: 'march',                      label: '8명 분대 출발', image: './images/53_saving-private-ryan/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 70,  storyTime: 1944, kind: 'emphasis', periodId: 'march',                      label: '통신탑 교전', image: './images/53_saving-private-ryan/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 85,  storyTime: 1944, kind: 'emphasis', periodId: 'march',                      label: '잘못된 라이언', image: './images/53_saving-private-ryan/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 100, storyTime: 1944, kind: 'emphasis', periodId: 'march',                      label: 'Wade 사망과 포로 논쟁', image: './images/53_saving-private-ryan/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 115, storyTime: 1944, kind: 'emphasis', periodId: 'ramelle',                    label: '진짜 라이언 발견', image: './images/53_saving-private-ryan/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 130, storyTime: 1944, kind: 'emphasis', periodId: 'ramelle', eventId: 'final', label: '다리 방어 준비', image: './images/53_saving-private-ryan/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 145, storyTime: 1944, kind: 'emphasis', periodId: 'ramelle', eventId: 'final', label: '분대원의 죽음', image: './images/53_saving-private-ryan/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 158, storyTime: 1944, kind: 'emphasis', periodId: 'ramelle',                    label: 'Miller의 Earn this', image: './images/53_saving-private-ryan/p12-tmdb.jpg' },
    { id: 'p13', filmTime: 165, storyTime: 1998, kind: 'emphasis', periodId: 'mem',                       label: '묘지의 가족', image: './images/53_saving-private-ryan/p13-tmdb.jpg' },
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
    { from: 'p12', to: 'p13', kind: 'jump' },
  ],

  omissions: [],
};
