// 박하사탕 — 순수 역순 (7개 챕터, 1999 → 1979)
// 각 챕터의 시작/중간/끝을 측정 — 20점 시범치.

export const peppermintCandy = {
  id: 'peppermint-candy',
  title: '박하사탕',
  titleEn: 'Peppermint Candy',
  director: '이창동',
  directorEn: 'Lee Chang-dong',
  year: 1999,
  runtime: 130,
  type: 'reverse-chronology',
  totalShots: 900,
  poster: './images/03_peppermint-candy/poster.jpg',

  storyTime: {
    unit: 'year',
    min: 1979,
    max: 1999,
    note: '20년 역순, 7개 챕터. 1999 자살 → 1979 입대 전.',
  },

  events: [
    { id: 'climax', label: '자살',        color: '#E53935' },
    { id: 'pure',   label: '순수의 시작', color: '#1E88E5' },
  ],

  periods: [
    { id: 'ch1', label: '야유회 (1999 봄)',       labelEn: 'PICNIC 1999',     shape: 'circle'   },
    { id: 'ch2', label: '사진기 (1999 봄, 3일전)', labelEn: 'CAMERA 1999',     shape: 'circle'   },
    { id: 'ch3', label: '삶은 아름답다 (1994)',    labelEn: 'BEAUTIFUL 1994',  shape: 'square'   },
    { id: 'ch4', label: '고백 (1987)',             labelEn: 'CONFESSION 1987', shape: 'diamond'  },
    { id: 'ch5', label: '기도 (1984)',             labelEn: 'PRAYER 1984',     shape: 'triangle' },
    { id: 'ch6', label: '면회 (1980 광주)',        labelEn: 'VISIT 1980',      shape: 'pentagon' },
    { id: 'ch7', label: '소풍 (1979)',             labelEn: 'PICNIC 1979',     shape: 'hexagon'  },
  ],

  points: [
    // 챕터 1 — 야유회 (1999, 자살)
    { id: 'pc1',  filmTime: 0,   storyTime: 1999, kind: 'emphasis', periodId: 'ch1', eventId: 'climax', label: '야유회의 영호' , image: './images/03_peppermint-candy/pc1-tmdb.jpg' },
    { id: 'pc2',  filmTime: 6,   storyTime: 1999, kind: 'emphasis', periodId: 'ch1', label: '강가 노래' , image: './images/03_peppermint-candy/pc2-tmdb.jpg' },
    { id: 'pc3',  filmTime: 12,  storyTime: 1999, kind: 'emphasis', periodId: 'ch1', eventId: 'climax', label: '철로 위의 외침' , image: './images/03_peppermint-candy/pc3-tmdb.jpg' },

    // 챕터 2 — 사진기 (3일 전)
    { id: 'pc4',  filmTime: 20,  storyTime: 1999, kind: 'emphasis', periodId: 'ch2', label: '폐허의 사무실' , image: './images/03_peppermint-candy/pc4-tmdb.jpg' },
    { id: 'pc5',  filmTime: 28,  storyTime: 1999, kind: 'emphasis', periodId: 'ch2', label: '사진기 반환' , image: './images/03_peppermint-candy/pc5-tmdb.jpg' },
    { id: 'pc6',  filmTime: 35,  storyTime: 1999, kind: 'emphasis', periodId: 'ch2', label: '순임의 면회' , image: './images/03_peppermint-candy/pc6-tmdb.jpg' },

    // 챕터 3 — 삶은 아름답다 (1994)
    { id: 'pc7',  filmTime: 45,  storyTime: 1994, kind: 'emphasis', periodId: 'ch3', label: '가구점과 가정 파탄' , image: './images/03_peppermint-candy/pc7-tmdb.jpg' },
    { id: 'pc8',  filmTime: 53,  storyTime: 1994, kind: 'emphasis', periodId: 'ch3', label: '식당의 불륜' , image: './images/03_peppermint-candy/pc8-tmdb.jpg' },
    { id: 'pc9',  filmTime: 60,  storyTime: 1994, kind: 'emphasis', periodId: 'ch3', label: '경찰서의 권력' , image: './images/03_peppermint-candy/pc9-tmdb.jpg' },

    // 챕터 4 — 고백 (1987)
    { id: 'pc10', filmTime: 70,  storyTime: 1987, kind: 'emphasis', periodId: 'ch4', label: '고문의 일상' , image: './images/03_peppermint-candy/pc10-tmdb.jpg' },
    { id: 'pc11', filmTime: 78,  storyTime: 1987, kind: 'emphasis', periodId: 'ch4', label: '군산과 순임 거부' , image: './images/03_peppermint-candy/pc11-tmdb.jpg' },
    { id: 'pc12', filmTime: 85,  storyTime: 1987, kind: 'emphasis', periodId: 'ch4', label: '아내의 임신' , image: './images/03_peppermint-candy/pc12-tmdb.jpg' },

    // 챕터 5 — 기도 (1984)
    { id: 'pc13', filmTime: 92,  storyTime: 1984, kind: 'emphasis', periodId: 'ch5', label: '신참의 첫 고문' , image: './images/03_peppermint-candy/pc13-tmdb.jpg' },
    { id: 'pc14', filmTime: 99,  storyTime: 1984, kind: 'emphasis', periodId: 'ch5', label: '박하사탕 거절' , image: './images/03_peppermint-candy/pc14-tmdb.jpg' },

    // 챕터 6 — 면회 (1980, 광주)
    { id: 'pc15', filmTime: 107, storyTime: 1980, kind: 'emphasis', periodId: 'ch6', label: '광주 출동' , image: './images/03_peppermint-candy/pc15-tmdb.jpg' },
    { id: 'pc16', filmTime: 113, storyTime: 1980, kind: 'emphasis', periodId: 'ch6', eventId: 'climax', label: '소녀 오발 사살' , image: './images/03_peppermint-candy/pc16-tmdb.jpg' },
    { id: 'pc17', filmTime: 118, storyTime: 1980, kind: 'emphasis', periodId: 'ch6', label: '면회와 순수 상실' , image: './images/03_peppermint-candy/pc17-tmdb.jpg' },

    // 챕터 7 — 소풍 (1979, 첫 만남)
    { id: 'pc18', filmTime: 122, storyTime: 1979, kind: 'emphasis', periodId: 'ch7', eventId: 'pure', label: '동료들과의 소풍' , image: './images/03_peppermint-candy/pc18-tmdb.jpg' },
    { id: 'pc19', filmTime: 126, storyTime: 1979, kind: 'emphasis', periodId: 'ch7', eventId: 'pure', label: '순임과의 약속' , image: './images/03_peppermint-candy/pc19-tmdb.jpg' },
    { id: 'pc20', filmTime: 129, storyTime: 1979, kind: 'emphasis', periodId: 'ch7', eventId: 'pure', label: '하늘과 눈물' , image: './images/03_peppermint-candy/pc20-tmdb.jpg' },
  ],

  connections: [
    { from: 'pc1',  to: 'pc2',  kind: 'progress'  },
    { from: 'pc2',  to: 'pc3',  kind: 'progress'  },
    { from: 'pc3',  to: 'pc4',  kind: 'flashback' },
    { from: 'pc4',  to: 'pc5',  kind: 'progress'  },
    { from: 'pc5',  to: 'pc6',  kind: 'progress'  },
    { from: 'pc6',  to: 'pc7',  kind: 'flashback' },
    { from: 'pc7',  to: 'pc8',  kind: 'progress'  },
    { from: 'pc8',  to: 'pc9',  kind: 'progress'  },
    { from: 'pc9',  to: 'pc10', kind: 'flashback' },
    { from: 'pc10', to: 'pc11', kind: 'progress'  },
    { from: 'pc11', to: 'pc12', kind: 'progress'  },
    { from: 'pc12', to: 'pc13', kind: 'flashback' },
    { from: 'pc13', to: 'pc14', kind: 'progress'  },
    { from: 'pc14', to: 'pc15', kind: 'flashback' },
    { from: 'pc15', to: 'pc16', kind: 'progress'  },
    { from: 'pc16', to: 'pc17', kind: 'progress'  },
    { from: 'pc17', to: 'pc18', kind: 'flashback' },
    { from: 'pc18', to: 'pc19', kind: 'progress'  },
    { from: 'pc19', to: 'pc20', kind: 'progress'  },
  ],

  omissions: [],
};
