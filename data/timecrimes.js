// 타임크라임 — 시간루프 (스페인 SF, 자기 자신 3명이 한 장소에)
// TODO: filmTime 정밀 측정 필요.

export const timecrimes = {
  id: 'timecrimes',
  title: '타임크라임',
  titleEn: 'Timecrimes',
  director: '나초 비가론도',
  directorEn: 'Nacho Vigalondo',
  year: 2007,
  runtime: 92,
  type: 'time-loop',
  totalShots: 900,
  poster: './images/69_timecrimes/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 3,
    note: '오후 3시간 + 3중 자기 timeline.',
  },

  events: [
    { id: 'jump',  label: '시간기계 진입', color: '#1E88E5' },
    { id: 'kill',  label: '살해/사고',    color: '#E53935' },
    { id: 'forge', label: '루프 봉인',    color: '#F9A825' },
  ],

  periods: [
    { id: 'h0',  label: 'H0 — 원본',  labelEn: 'HECTOR 0', shape: 'circle'   },
    { id: 'h1',  label: 'H1 — 1차',  labelEn: 'HECTOR 1', shape: 'square'   },
    { id: 'h2',  label: 'H2 — 2차',  labelEn: 'HECTOR 2', shape: 'triangle' },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 0,   kind: 'emphasis', periodId: 'h0',                       label: '집 마당' , image: './images/69_timecrimes/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 10, storyTime: 0.5, kind: 'emphasis', periodId: 'h0',                       label: '망원경과 숲속 여성' , image: './images/69_timecrimes/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 1,   kind: 'emphasis', periodId: 'h0',  eventId: 'kill',    label: '복면의 칼, 실험실 도주' , image: './images/69_timecrimes/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 28, storyTime: 1.5, kind: 'emphasis', periodId: 'h0',  eventId: 'jump',    label: '시간기계와 1시간 전' , image: './images/69_timecrimes/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 38, storyTime: 0.5, kind: 'emphasis', periodId: 'h1',                       label: '자기 자신 관찰' , image: './images/69_timecrimes/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 48, storyTime: 1,   kind: 'emphasis', periodId: 'h1',  eventId: 'kill',    label: '복면의 정체' , image: './images/69_timecrimes/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 60, storyTime: 1.5, kind: 'emphasis', periodId: 'h1',                       label: '아내와 사고' , image: './images/69_timecrimes/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 70, storyTime: 2,   kind: 'emphasis', periodId: 'h1',  eventId: 'jump',    label: '두 번째 시간점프' , image: './images/69_timecrimes/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 80, storyTime: 1.5, kind: 'emphasis', periodId: 'h2',  eventId: 'forge',   label: '아내 위장' , image: './images/69_timecrimes/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 88, storyTime: 2.5, kind: 'emphasis', periodId: 'h2',                       label: '루프 봉인, 아내의 죽음' , image: './images/69_timecrimes/p10-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'progress' },
    { from: 'p2', to: 'p3', kind: 'progress' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'loop' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'loop' },
    { from: 'p9', to: 'p10', kind: 'progress' },
  ],

  omissions: [],
};
