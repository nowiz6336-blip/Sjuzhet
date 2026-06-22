// 유주얼 서스펙트 — Unreliable narrator (Kint 심문의 거짓말)
// TODO: filmTime 정밀 측정 필요.

export const usualSuspects = {
  id: 'usual-suspects',
  title: '유주얼 서스펙트',
  titleEn: 'The Usual Suspects',
  director: '브라이언 싱어',
  directorEn: 'Bryan Singer',
  year: 1995,
  runtime: 106,
  type: 'unreliable-narrator',
  totalShots: 1200,
  poster: './images/29_usual-suspects/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 60,
    note: '심문 프레임 + 6주 회상 + 거짓 폭로.',
  },

  events: [
    { id: 'interr', label: '심문 (프레임)',  color: '#1E88E5' },
    { id: 'heist',  label: '강도 + 배 폭발',  color: '#E53935' },
    { id: 'reveal', label: 'Soze 정체',     color: '#F9A825' },
  ],

  periods: [
    { id: 'frame', label: '심문실',          labelEn: 'INTERROG', shape: 'circle'   },
    { id: 'crew',  label: '5인조 결성',      labelEn: 'CREW',     shape: 'square'   },
    { id: 'lie',   label: 'Kint 거짓 회상',  labelEn: 'STORY',    shape: 'triangle' },
    { id: 'truth', label: '진실 폭로',       labelEn: 'TRUTH',    shape: 'diamond'  },
  ],

  points: [
    { id: 'p1',  filmTime: 0,  storyTime: 60, kind: 'emphasis', periodId: 'truth', eventId: 'heist',  label: '배 폭발, Soze 그림자' , image: './images/29_usual-suspects/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 8,  storyTime: 60, kind: 'emphasis', periodId: 'frame', eventId: 'interr', label: 'Kint 심문' , image: './images/29_usual-suspects/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 18, storyTime: 0,  kind: 'emphasis', periodId: 'crew',                       label: '5인조 라인업' , image: './images/29_usual-suspects/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 32, storyTime: 5,  kind: 'emphasis', periodId: 'crew',                       label: '보석상 강도' , image: './images/29_usual-suspects/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 45, storyTime: 15, kind: 'emphasis', periodId: 'crew',                       label: 'LA, Redfoot' , image: './images/29_usual-suspects/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 58, storyTime: 25, kind: 'emphasis', periodId: 'lie',  eventId: 'reveal',  label: 'Kobayashi와 Soze의 명령' , image: './images/29_usual-suspects/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 72, storyTime: 45, kind: 'emphasis', periodId: 'lie',                        label: '배 임무, 90M 마약' , image: './images/29_usual-suspects/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 85, storyTime: 60, kind: 'emphasis', periodId: 'lie',  eventId: 'heist',  label: '배 폭발, Keaton 살해' , image: './images/29_usual-suspects/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 95, storyTime: 60, kind: 'emphasis', periodId: 'frame',                     label: 'Kint 풀려남' , image: './images/29_usual-suspects/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 102, storyTime: 60, kind: 'emphasis', periodId: 'truth', eventId: 'reveal',label: 'Kint=Soze 자각' , image: './images/29_usual-suspects/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 105, storyTime: 60, kind: 'emphasis', periodId: 'truth',                    label: '절뚝걸음의 소실' , image: './images/29_usual-suspects/p11-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'flashback' },
    { from: 'p2', to: 'p3', kind: 'flashback' },
    { from: 'p3', to: 'p4', kind: 'progress' },
    { from: 'p4', to: 'p5', kind: 'progress' },
    { from: 'p5', to: 'p6', kind: 'progress' },
    { from: 'p6', to: 'p7', kind: 'progress' },
    { from: 'p7', to: 'p8', kind: 'progress' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'progress' },
    { from: 'p10', to: 'p11', kind: 'progress' },
  ],

  omissions: [],
};
