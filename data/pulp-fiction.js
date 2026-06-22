// 펄프 픽션 — 닫힌 고리
// 시범 측정치. 작가 본인이 영화 다시 보며 정밀화할 것.
// storyTime: 분수년 (year decimal). 0.001년 ≈ 8.76시간 → 같은 날짜 안의 사건도 분리 가능.

export const pulpFiction = {
  id: 'pulp-fiction',
  title: '펄프 픽션',
  titleEn: 'Pulp Fiction',
  director: '쿠엔틴 타란티노',
  directorEn: 'Quentin Tarantino',
  year: 1994,
  runtime: 154,
  type: 'closed-loop',
  totalShots: 1500,    // 추정 — 본 영화의 전체 컷 수 근사치
  poster: './images/01_pulp-fiction/펄프픽션_포스터.webp',

  storyTime: {
    unit: 'year',
    min: 1969,
    max: 1994.25,
    note: '1994년 3월말~4월초 며칠 + 1969 부치 회상.',
  },

  events: [
    { id: 'climax',   label: '식당 강도 (닫힌 고리)', color: '#E53935' },  // 빨강 — 절정
    { id: 'encounter', label: '미아 데이트',          color: '#F9A825' },  // 호박 — 만남
  ],

  periods: [
    { id: 'childhood',        label: '부치 어린 시절 (1969경)',         labelEn: 'CHILDHOOD',    shape: 'triangle' },
    { id: 'few-days-before',  label: '강도 며칠 전 — 빈센트·줄스 일과', labelEn: 'DAYS BEFORE',  shape: 'square'   },
    { id: 'match-day',        label: '시합·도주일',                     labelEn: 'MATCH DAY',    shape: 'diamond'  },
    { id: 'robbery-day',      label: '강도 당일 (식당)',                labelEn: 'ROBBERY DAY',  shape: 'circle'   },
  ],

  points: [
    // 시작 — 식당 강도
    { id: 'p1',  filmTime: 0,   storyTime: 1994.238, kind: 'emphasis', eventId: 'climax', periodId: 'robbery-day',
      label: '식당 강도 선언', quote: 'Any of you fucking pricks move...',
      image: './images/01_pulp-fiction/p1.jpg',
      description: 'Pumpkin과 Honey Bunny가 식당 강도를 선언하며 영화가 시작된다. 이 장면은 영화의 끝(p16)과 정확히 같은 사건이며, 닫힌 고리 구조의 시작점.' },

    // 회상: 며칠 전 아침
    { id: 'p2',  filmTime: 8,   storyTime: 1994.230, kind: 'emphasis', periodId: 'few-days-before',
      label: '차 안 — Royale with cheese', quote: 'Royale with cheese.',
      image: './images/01_pulp-fiction/p2.jpg' },
    { id: 'p3',  filmTime: 18,  storyTime: 1994.231, kind: 'emphasis', periodId: 'few-days-before',
      label: '아파트 — 처형 직전 대사', quote: 'Ezekiel 25:17',
      image: './images/01_pulp-fiction/p3.jpg' },
    { id: 'p4',  filmTime: 25,  storyTime: 1994.231, kind: 'emphasis', eventId: 'death', periodId: 'few-days-before',
      label: '아파트 살해',
      image: './images/01_pulp-fiction/p4.jpg' },

    // 빈센트·미아 데이트 (같은 며칠 안)
    { id: 'p5',  filmTime: 32,  storyTime: 1994.232, kind: 'emphasis', eventId: 'encounter', periodId: 'few-days-before',
      label: '마샬과 빈센트 — 의뢰',
      image: './images/01_pulp-fiction/p5.jpg' },
    { id: 'p6',  filmTime: 45,  storyTime: 1994.232, kind: 'emphasis', eventId: 'encounter', periodId: 'few-days-before',
      label: '미아 방문',
      image: './images/01_pulp-fiction/p6.jpg' },
    { id: 'p7',  filmTime: 58,  storyTime: 1994.232, kind: 'emphasis', eventId: 'encounter', periodId: 'few-days-before',
      label: '잭래빗 슬림스',
      image: './images/01_pulp-fiction/p7.jpg' },
    { id: 'p8',  filmTime: 70,  storyTime: 1994.233, kind: 'emphasis', eventId: 'encounter', periodId: 'few-days-before',
      label: '미아 과다복용 → 소생',
      image: './images/01_pulp-fiction/p8.jpg' },

    // 부치 어린 시절 — 가장 깊은 회상 (1969)
    { id: 'p9',  filmTime: 85,  storyTime: 1969.500, kind: 'emphasis', periodId: 'childhood',
      label: '쿤스 대위, 황금시계 전달', quote: 'This watch was first purchased...',
      image: './images/01_pulp-fiction/p9.jpg',
      description: '영화에서 가장 깊은 역행 — 1969년 부치의 어린 시절. 쿤스 대위가 아버지의 시계를 전달한다. 이 단일 회상이 영화의 스토리 시간 범위를 25년 이상으로 확장한다.' },

    // 부치 — 시합·도주일
    { id: 'p10', filmTime: 92,  storyTime: 1994.244, kind: 'emphasis', eventId: 'match', periodId: 'match-day',
      label: '시합 회피, 도주 결정',
      image: './images/01_pulp-fiction/p10.jpg' },
    { id: 'p11', filmTime: 105, storyTime: 1994.245, kind: 'emphasis', periodId: 'match-day',
      label: '아파트 복귀 — 시계 회수',
      image: './images/01_pulp-fiction/p11.jpg' },
    { id: 'p12', filmTime: 112, storyTime: 1994.245, kind: 'emphasis', eventId: 'death', periodId: 'match-day',
      label: '빈센트 사살 (욕실)',
      image: './images/01_pulp-fiction/p12.jpg',
      description: '부치가 자신의 아파트로 돌아왔을 때, 욕실에서 나오던 빈센트와 마주친다. 빈센트는 사살된다. 영화의 시간 구조에서 가장 늦은 스토리 시점에 해당하지만, 영화 중반에 배치되어 있다.' },
    { id: 'p13', filmTime: 125, storyTime: 1994.245, kind: 'emphasis', periodId: 'match-day',
      label: '전당포 — 마샬 구출',
      image: './images/01_pulp-fiction/p13.jpg' },

    // 마빈 사고 회상
    { id: 'p14', filmTime: 135, storyTime: 1994.234, kind: 'emphasis', periodId: 'few-days-before',
      label: '마빈 사고 — 빈센트 생존',
      image: './images/01_pulp-fiction/p14.jpg' },
    { id: 'p15', filmTime: 142, storyTime: 1994.234, kind: 'emphasis', periodId: 'few-days-before',
      label: '울프의 정리',
      image: './images/01_pulp-fiction/p15.jpg' },

    // 종결 — 시작과 같은 사건 (닫힌 고리)
    { id: 'p16', filmTime: 150, storyTime: 1994.238, kind: 'emphasis', eventId: 'climax', periodId: 'robbery-day',
      label: '식당 강도 종결',
      image: './images/01_pulp-fiction/p16.jpg',
      description: '닫힌 고리의 종결점 — p1과 정확히 같은 사건(같은 storyTime). 영화는 시작과 끝이 같은 장소·시간으로 돌아오는 원형 구조를 완성한다.' },
  ],

  connections: [
    { from: 'p1',  to: 'p2',  kind: 'flashback' },
    { from: 'p2',  to: 'p3',  kind: 'progress'  },
    { from: 'p3',  to: 'p4',  kind: 'progress'  },
    { from: 'p4',  to: 'p5',  kind: 'progress'  },
    { from: 'p5',  to: 'p6',  kind: 'progress'  },
    { from: 'p6',  to: 'p7',  kind: 'progress'  },
    { from: 'p7',  to: 'p8',  kind: 'progress'  },
    { from: 'p8',  to: 'p9',  kind: 'flashback' },  // 가장 깊은 역행
    { from: 'p9',  to: 'p10', kind: 'jump'      },  // 25년 점프
    { from: 'p10', to: 'p11', kind: 'progress'  },
    { from: 'p11', to: 'p12', kind: 'progress'  },
    { from: 'p12', to: 'p13', kind: 'progress'  },
    { from: 'p13', to: 'p14', kind: 'flashback' },
    { from: 'p14', to: 'p15', kind: 'progress'  },
    { from: 'p15', to: 'p16', kind: 'jump'      },
  ],

  omissions: [],
};
