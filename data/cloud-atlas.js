// 클라우드 아틀라스 — Multi-line (6개 시대 환생 모티프, 잘게 교차)
// TODO: filmTime 정밀 측정 필요.

export const cloudAtlas = {
  id: 'cloud-atlas',
  title: '클라우드 아틀라스',
  titleEn: 'Cloud Atlas',
  director: '워쇼스키 자매·톰 티크베어',
  directorEn: 'The Wachowskis & Tom Tykwer',
  year: 2012,
  runtime: 172,
  type: 'multiple-timeline',
  totalShots: 2200,
  poster: './images/27_cloud-atlas/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1849,
    max: 2321,
    note: '6시대: 1849/1936/1973/2012/2144/2321.',
  },

  events: [
    { id: 'birth', label: '환생/태어남 (모티프)', color: '#F9A825' },
    { id: 'death', label: '죽음/희생',           color: '#E53935' },
    { id: 'rev',   label: '저항/혁명',           color: '#1E88E5' },
  ],

  periods: [
    { id: 'pacific', label: '1849 — 태평양 항해',  labelEn: 'PACIFIC 1849',  shape: 'circle'   },
    { id: 'cambridge', label: '1936 — 케임브리지', labelEn: 'CAMBRIDGE 1936', shape: 'square'   },
    { id: 'sf',      label: '1973 — 샌프란시스코', labelEn: 'SF 1973',       shape: 'triangle' },
    { id: 'uk',      label: '2012 — 영국 출판인',  labelEn: 'UK 2012',       shape: 'diamond'  },
    { id: 'neoseoul', label: '2144 — 네오 서울',    labelEn: 'NEO SEOUL 2144', shape: 'pentagon' },
    { id: 'hawaii',   label: '2321 — 하와이 후폭락', labelEn: 'HAWAII 2321',  shape: 'hexagon'  },
  ],

  points: [
    { id: 'p1',  filmTime: 5,   storyTime: 1849, kind: 'emphasis', periodId: 'pacific',                  label: '1849, 유잉과 노예', image: './images/27_cloud-atlas/p1-tmdb.jpg' },
    { id: 'p2',  filmTime: 15,  storyTime: 1936, kind: 'emphasis', periodId: 'cambridge',                label: '1936, 프로비셔의 작곡', image: './images/27_cloud-atlas/p2-tmdb.jpg' },
    { id: 'p3',  filmTime: 28,  storyTime: 1973, kind: 'emphasis', periodId: 'sf',     eventId: 'rev',  label: '1973, 루이자의 원전 폭로', image: './images/27_cloud-atlas/p3-tmdb.jpg' },
    { id: 'p4',  filmTime: 42,  storyTime: 2012, kind: 'emphasis', periodId: 'uk',                        label: '2012, 카벤디시의 양로원', image: './images/27_cloud-atlas/p4-tmdb.jpg' },
    { id: 'p5',  filmTime: 58,  storyTime: 2144, kind: 'emphasis', periodId: 'neoseoul', eventId: 'rev', label: '2144, 손미의 각성', image: './images/27_cloud-atlas/p5-tmdb.jpg' },
    { id: 'p6',  filmTime: 75,  storyTime: 2321, kind: 'emphasis', periodId: 'hawaii',                   label: '2321, 자크리와 메로니어', image: './images/27_cloud-atlas/p6-tmdb.jpg' },
    { id: 'p7',  filmTime: 90,  storyTime: 1849, kind: 'emphasis', periodId: 'pacific', eventId: 'death', label: '유잉의 독살 위기', image: './images/27_cloud-atlas/p7-tmdb.jpg' },
    { id: 'p8',  filmTime: 105, storyTime: 1936, kind: 'emphasis', periodId: 'cambridge', eventId: 'death', label: 'Sextet 완성과 자살', image: './images/27_cloud-atlas/p8-tmdb.jpg' },
    { id: 'p9',  filmTime: 120, storyTime: 1973, kind: 'emphasis', periodId: 'sf',                       label: '폭로 보고서 입수', image: './images/27_cloud-atlas/p9-tmdb.jpg' },
    { id: 'p10', filmTime: 135, storyTime: 2012, kind: 'emphasis', periodId: 'uk',                       label: '카벤디시의 탈출', image: './images/27_cloud-atlas/p10-tmdb.jpg' },
    { id: 'p11', filmTime: 150, storyTime: 2144, kind: 'emphasis', periodId: 'neoseoul', eventId: 'death', label: '손미의 처형, 메시지', image: './images/27_cloud-atlas/p11-tmdb.jpg' },
    { id: 'p12', filmTime: 165, storyTime: 2321, kind: 'emphasis', periodId: 'hawaii',  eventId: 'birth', label: '별의 자손, 우주', image: './images/27_cloud-atlas/p12-tmdb.jpg' },
  ],

  connections: [
    { from: 'p1', to: 'p2', kind: 'jump' },
    { from: 'p2', to: 'p3', kind: 'jump' },
    { from: 'p3', to: 'p4', kind: 'jump' },
    { from: 'p4', to: 'p5', kind: 'jump' },
    { from: 'p5', to: 'p6', kind: 'jump' },
    { from: 'p6', to: 'p7', kind: 'jump' },
    { from: 'p7', to: 'p8', kind: 'jump' },
    { from: 'p8', to: 'p9', kind: 'jump' },
    { from: 'p9', to: 'p10', kind: 'jump' },
    { from: 'p10', to: 'p11', kind: 'jump' },
    { from: 'p11', to: 'p12', kind: 'jump' },
  ],

  omissions: [],
};
