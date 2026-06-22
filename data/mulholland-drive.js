// 멀홀랜드 드라이브 — 꿈/현실 (전반부=꿈, 후반부=현실의 파편)
// 18점 시범치.

export const mulhollandDrive = {
  id: 'mulholland-drive',
  title: '멀홀랜드 드라이브',
  titleEn: 'Mulholland Drive',
  director: '데이비드 린치',
  directorEn: 'David Lynch',
  year: 2001,
  runtime: 147,
  type: 'time-loop',
  totalShots: 980,
  poster: './images/14_mulholland-drive/poster.jpg',

  storyTime: {
    unit: 'day',
    min: 0,
    max: 8,
    note: '전반부 꿈 + 후반부 현실 파편.',
  },

  events: [
    { id: 'climax',    label: '진실/자살',  color: '#E53935' },
    { id: 'encounter', label: '꿈 속 만남', color: '#F9A825' },
  ],

  periods: [
    { id: 'dream-arrive', label: '꿈 — 도착',          labelEn: 'DREAM ARRIVE', shape: 'circle'   },
    { id: 'dream-betty',  label: '꿈 — 베티의 환상',   labelEn: 'DREAM BETTY',  shape: 'square'   },
    { id: 'dream-detect', label: '꿈 — 미스터리',      labelEn: 'DREAM SEARCH', shape: 'pentagon' },
    { id: 'club',         label: 'Club Silencio',      labelEn: 'SILENCIO',     shape: 'diamond'  },
    { id: 'real-diane',   label: '현실 — 다이앤',       labelEn: 'REAL DIANE',   shape: 'triangle' },
    { id: 'end',          label: '종결',                labelEn: 'END',          shape: 'hexagon'  },
  ],

  points: [
    // 꿈 시작
    { id: 'm1',  filmTime: 0,   storyTime: 7, kind: 'emphasis', periodId: 'dream-arrive', label: '지터버그' , image: './images/14_mulholland-drive/m1-tmdb.jpg' },
    { id: 'm2',  filmTime: 5,   storyTime: 7, kind: 'emphasis', periodId: 'dream-arrive', label: '베개와 꿈 진입' , image: './images/14_mulholland-drive/m2-tmdb.jpg' },
    { id: 'm3',  filmTime: 8,   storyTime: 7, kind: 'emphasis', periodId: 'dream-arrive', label: '멀홀랜드의 차 사고' , image: './images/14_mulholland-drive/m3-tmdb.jpg' },

    // 베티
    { id: 'm4',  filmTime: 14,  storyTime: 7, kind: 'emphasis', periodId: 'dream-betty', label: '베티의 공항 도착' , image: './images/14_mulholland-drive/m4-tmdb.jpg' },
    { id: 'm5',  filmTime: 18,  storyTime: 7, kind: 'emphasis', periodId: 'dream-betty', eventId: 'encounter', label: '아파트의 리타' , image: './images/14_mulholland-drive/m5-tmdb.jpg' },
    { id: 'm6',  filmTime: 30,  storyTime: 7, kind: 'emphasis', periodId: 'dream-betty', label: '오디션의 베티' , image: './images/14_mulholland-drive/m6-tmdb.jpg' },

    // 미스터리
    { id: 'm7',  filmTime: 40,  storyTime: 7, kind: 'emphasis', periodId: 'dream-detect', label: 'Winkie 식당의 노숙자' , image: './images/14_mulholland-drive/m7-tmdb.jpg' },
    { id: 'm8',  filmTime: 50,  storyTime: 7, kind: 'emphasis', periodId: 'dream-detect', label: '아담 감독 압박' , image: './images/14_mulholland-drive/m8-tmdb.jpg' },
    { id: 'm9',  filmTime: 65,  storyTime: 7, kind: 'emphasis', periodId: 'dream-detect', label: '카우보이의 충고' , image: './images/14_mulholland-drive/m9-tmdb.jpg' },
    { id: 'm10', filmTime: 78,  storyTime: 7, kind: 'emphasis', periodId: 'dream-detect', label: '리타와 베티, 침대' , image: './images/14_mulholland-drive/m10-tmdb.jpg' },

    // Club Silencio
    { id: 'm11', filmTime: 92,  storyTime: 7, kind: 'emphasis', periodId: 'club', label: 'Silencio, 모든 것은 환상' , image: './images/14_mulholland-drive/m11-tmdb.jpg' },
    { id: 'm12', filmTime: 98,  storyTime: 7, kind: 'emphasis', periodId: 'club', label: 'Llorando와 환영 붕괴' , image: './images/14_mulholland-drive/m12-tmdb.jpg' },
    { id: 'm13', filmTime: 102, storyTime: 7, kind: 'emphasis', periodId: 'club', label: '파란 상자 열림' , image: './images/14_mulholland-drive/m13-tmdb.jpg' },

    // 현실
    { id: 'm14', filmTime: 108, storyTime: 5, kind: 'emphasis', periodId: 'real-diane', label: '다이앤의 현실 자각' , image: './images/14_mulholland-drive/m14-tmdb.jpg' },
    { id: 'm15', filmTime: 115, storyTime: 5, kind: 'emphasis', periodId: 'real-diane', label: '오디션 실패' , image: './images/14_mulholland-drive/m15-tmdb.jpg' },
    { id: 'm16', filmTime: 122, storyTime: 6, kind: 'emphasis', periodId: 'real-diane', label: '카밀라의 약혼 파티' , image: './images/14_mulholland-drive/m16-tmdb.jpg' },
    { id: 'm17', filmTime: 132, storyTime: 6, kind: 'emphasis', periodId: 'real-diane', eventId: 'climax', label: 'Winkie의 청부 의뢰' , image: './images/14_mulholland-drive/m17-tmdb.jpg' },

    // 결말
    { id: 'm18', filmTime: 142, storyTime: 8, kind: 'emphasis', periodId: 'end', eventId: 'climax', label: '환각과 자살' , image: './images/14_mulholland-drive/m18-tmdb.jpg' },
  ],

  connections: [
    { from: 'm1',  to: 'm2',  kind: 'progress'  },
    { from: 'm2',  to: 'm3',  kind: 'progress'  },
    { from: 'm3',  to: 'm4',  kind: 'progress'  },
    { from: 'm4',  to: 'm5',  kind: 'progress'  },
    { from: 'm5',  to: 'm6',  kind: 'progress'  },
    { from: 'm6',  to: 'm7',  kind: 'progress'  },
    { from: 'm7',  to: 'm8',  kind: 'progress'  },
    { from: 'm8',  to: 'm9',  kind: 'progress'  },
    { from: 'm9',  to: 'm10', kind: 'progress'  },
    { from: 'm10', to: 'm11', kind: 'progress'  },
    { from: 'm11', to: 'm12', kind: 'progress'  },
    { from: 'm12', to: 'm13', kind: 'progress'  },
    { from: 'm13', to: 'm14', kind: 'flashback' },
    { from: 'm14', to: 'm15', kind: 'progress'  },
    { from: 'm15', to: 'm16', kind: 'progress'  },
    { from: 'm16', to: 'm17', kind: 'progress'  },
    { from: 'm17', to: 'm18', kind: 'progress'  },
  ],

  omissions: [],
};
