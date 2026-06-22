// 인셉션 — 중첩된 꿈 (현실 + 4단계 꿈 + 림보)
// 24점 시범치 — 각 단계의 진입/사건/탈출.

export const inception = {
  id: 'inception',
  title: '인셉션',
  titleEn: 'Inception',
  director: '크리스토퍼 놀란',
  directorEn: 'Christopher Nolan',
  year: 2010,
  runtime: 148,
  type: 'time-loop',
  totalShots: 1750,
  poster: './images/16_inception/poster.jpg',

  storyTime: {
    unit: 'hour',
    min: 0,
    max: 24,
    note: '현실 10h = 림보 수십 년 + 단계별 시간 확대.',
  },

  events: [
    { id: 'climax',    label: 'Inception 성공', color: '#E53935' },
    { id: 'encounter', label: '림보·Mal',       color: '#F9A825' },
  ],

  periods: [
    { id: 'reality',      label: '현실',                  labelEn: 'REALITY',   shape: 'circle'   },
    { id: 'dream1-city',  label: '꿈 1 — 도시 (비)',     labelEn: 'DREAM 1',   shape: 'square'   },
    { id: 'dream2-hotel', label: '꿈 2 — 호텔 (무중력)', labelEn: 'DREAM 2',   shape: 'diamond'  },
    { id: 'dream3-snow',  label: '꿈 3 — 설원 요새',     labelEn: 'DREAM 3',   shape: 'triangle' },
    { id: 'limbo',        label: '림보 (무한)',           labelEn: 'LIMBO',     shape: 'pentagon' },
  ],

  points: [
    // 림보/현실 — 액자 오프닝
    { id: 'in1',  filmTime: 0,   storyTime: 1,  kind: 'emphasis', periodId: 'limbo',   eventId: 'encounter', label: '림보의 해변' , image: './images/16_inception/in1-tmdb.jpg' },
    { id: 'in2',  filmTime: 5,   storyTime: 2,  kind: 'emphasis', periodId: 'reality', label: 'Saito와의 거래' , image: './images/16_inception/in2-tmdb.jpg' },

    // 현실 — 의뢰
    { id: 'in3',  filmTime: 14,  storyTime: 4,  kind: 'emphasis', periodId: 'reality', label: '사이토의 요청' , image: './images/16_inception/in3-tmdb.jpg' },
    { id: 'in4',  filmTime: 22,  storyTime: 6,  kind: 'emphasis', periodId: 'reality', label: '아리아드네 모집' , image: './images/16_inception/in4-tmdb.jpg' },
    { id: 'in5',  filmTime: 30,  storyTime: 8,  kind: 'emphasis', periodId: 'reality', label: 'Eames 영입' , image: './images/16_inception/in5-tmdb.jpg' },
    { id: 'in6',  filmTime: 36,  storyTime: 9,  kind: 'emphasis', periodId: 'reality', label: 'Yusuf의 약' , image: './images/16_inception/in6-tmdb.jpg' },
    { id: 'in7',  filmTime: 44,  storyTime: 11, kind: 'emphasis', periodId: 'reality', label: 'Fischer 진입' , image: './images/16_inception/in7-tmdb.jpg' },

    // 꿈 1 — 도시
    { id: 'in8',  filmTime: 50,  storyTime: 12, kind: 'emphasis', periodId: 'dream1-city', label: '비 오는 도시' , image: './images/16_inception/in8-tmdb.jpg' },
    { id: 'in9',  filmTime: 58,  storyTime: 12, kind: 'emphasis', periodId: 'dream1-city', label: '납치와 추격' , image: './images/16_inception/in9-tmdb.jpg' },
    { id: 'in10', filmTime: 66,  storyTime: 12, kind: 'emphasis', periodId: 'dream1-city', label: '창고의 심문' , image: './images/16_inception/in10-tmdb.jpg' },

    // 꿈 2 — 호텔
    { id: 'in11', filmTime: 75,  storyTime: 12, kind: 'emphasis', periodId: 'dream2-hotel', label: '호텔과 Arthur' , image: './images/16_inception/in11-tmdb.jpg' },
    { id: 'in12', filmTime: 84,  storyTime: 12, kind: 'emphasis', periodId: 'dream2-hotel', label: 'Fischer의 위장 자살' , image: './images/16_inception/in12-tmdb.jpg' },
    { id: 'in13', filmTime: 92,  storyTime: 12, kind: 'emphasis', periodId: 'dream2-hotel', label: '무중력 복도 전투' , image: './images/16_inception/in13-tmdb.jpg' },

    // 꿈 3 — 설원
    { id: 'in14', filmTime: 100, storyTime: 12, kind: 'emphasis', periodId: 'dream3-snow', label: '설원 요새' , image: './images/16_inception/in14-tmdb.jpg' },
    { id: 'in15', filmTime: 108, storyTime: 12, kind: 'emphasis', periodId: 'dream3-snow', label: '요새 침투' , image: './images/16_inception/in15-tmdb.jpg' },

    // 림보
    { id: 'in16', filmTime: 115, storyTime: 12, kind: 'emphasis', periodId: 'limbo',   label: 'Cobb과 Ariadne의 진입' , image: './images/16_inception/in16-tmdb.jpg' },
    { id: 'in17', filmTime: 122, storyTime: 12, kind: 'emphasis', periodId: 'limbo',   eventId: 'encounter', label: '림보 아파트와 Mal' , image: './images/16_inception/in17-tmdb.jpg' },
    { id: 'in18', filmTime: 128, storyTime: 12, kind: 'emphasis', periodId: 'limbo',   label: 'Mal의 죽음' , image: './images/16_inception/in18-tmdb.jpg' },

    // 절정 — Fischer 금고
    { id: 'in19', filmTime: 132, storyTime: 12, kind: 'emphasis', periodId: 'dream3-snow', eventId: 'climax', label: '금고와 아버지의 화해' , image: './images/16_inception/in19-tmdb.jpg' },

    // 깨어남 (역순)
    { id: 'in20', filmTime: 136, storyTime: 12, kind: 'emphasis', periodId: 'dream2-hotel', label: '꿈 2 Kick' , image: './images/16_inception/in20-tmdb.jpg' },
    { id: 'in21', filmTime: 140, storyTime: 12, kind: 'emphasis', periodId: 'dream1-city',  label: '꿈 1 Kick' , image: './images/16_inception/in21-tmdb.jpg' },
    { id: 'in22', filmTime: 143, storyTime: 14, kind: 'emphasis', periodId: 'reality',     label: '비행기의 깨어남' , image: './images/16_inception/in22-tmdb.jpg' },
    { id: 'in23', filmTime: 146, storyTime: 15, kind: 'emphasis', periodId: 'reality',     label: '공항의 입국' , image: './images/16_inception/in23-tmdb.jpg' },
    { id: 'in24', filmTime: 148, storyTime: 16, kind: 'emphasis', periodId: 'reality',     label: '팽이' , image: './images/16_inception/in24-tmdb.jpg' },
  ],

  connections: [
    { from: 'in1',  to: 'in2',  kind: 'flashback' },
    { from: 'in2',  to: 'in3',  kind: 'progress'  },
    { from: 'in3',  to: 'in4',  kind: 'progress'  },
    { from: 'in4',  to: 'in5',  kind: 'progress'  },
    { from: 'in5',  to: 'in6',  kind: 'progress'  },
    { from: 'in6',  to: 'in7',  kind: 'progress'  },
    { from: 'in7',  to: 'in8',  kind: 'progress'  },
    { from: 'in8',  to: 'in9',  kind: 'progress'  },
    { from: 'in9',  to: 'in10', kind: 'progress'  },
    { from: 'in10', to: 'in11', kind: 'progress'  },
    { from: 'in11', to: 'in12', kind: 'progress'  },
    { from: 'in12', to: 'in13', kind: 'progress'  },
    { from: 'in13', to: 'in14', kind: 'progress'  },
    { from: 'in14', to: 'in15', kind: 'progress'  },
    { from: 'in15', to: 'in16', kind: 'progress'  },
    { from: 'in16', to: 'in17', kind: 'progress'  },
    { from: 'in17', to: 'in18', kind: 'progress'  },
    { from: 'in18', to: 'in19', kind: 'progress'  },
    { from: 'in19', to: 'in20', kind: 'progress'  },
    { from: 'in20', to: 'in21', kind: 'progress'  },
    { from: 'in21', to: 'in22', kind: 'progress'  },
    { from: 'in22', to: 'in23', kind: 'progress'  },
    { from: 'in23', to: 'in24', kind: 'progress'  },
  ],

  omissions: [],
};
