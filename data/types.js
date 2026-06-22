// 데이터 모델 명세 (참고용 JSDoc — 런타임 타입 강제는 없음)
//
// Film
//   id            string  - URL/식별자 (예: 'pulp-fiction')
//   title         string  - 한글 제목
//   titleEn       string
//   director      string
//   year          number
//   runtime       number  - 영화 러닝타임 (분)
//   type          string  - 'closed-loop' | 'double-line' | 'reverse' | 'realtime' | 'frame-compressed'
//   storyTime     { unit, min, max, note? } - 세로축 정의
//                   unit: 'year' | 'month' | 'day' | 'hour'  (라벨 용도)
//                   min/max: 숫자 (단위 일관)
//   events        Event[]   - 색상 그룹 (사건)
//   periods       Period[]  - 도형 그룹 (시점/시기) — 같은 시기에 돌아오면 같은 도형
//   points        Point[]
//   connections   Connection[]
//   omissions     Omission[]   (선택, 나중 단계)
//
// Event
//   id, label, color
//
// Period
//   id, label, shape ('circle'|'square'|'diamond'|'triangle'|'pentagon'|'hexagon'|'star')
//
// Point
//   id            string
//   filmTime      number  - 영화 시간 (분, 0..runtime)
//   storyTime     number  - 세로축 값 (Film.storyTime.unit 단위)
//   kind          'default' | 'emphasis' | 'omitted'
//                   default = 검정 원
//                   emphasis = eventId의 색상 + periodId의 도형
//                   omitted = 외곽선만 (대사·암시로 알 수 있는 시점, 러닝타임상 그 대사가 나온 위치에 찍음)
//   eventId?      string  - emphasis 점일 때 색상 결정
//   periodId?     string  - emphasis 점일 때 도형 결정
//   label?        string
//   quote?        string
//
// Connection
//   from, to      Point.id
//   kind          'progress' | 'jump' | 'flashback'
//                   progress = 실선 직선
//                   jump     = 실선 곡선 (~10년 압축 같은 큰 점프)
//                   flashback= 점선 곡선 (역행)
//
// Omission  (나중에 면 토글로 표시)
//   filmTime, storyTime, label, mode: 'implied' | 'unknown'

export {}; // 모듈 신호용
