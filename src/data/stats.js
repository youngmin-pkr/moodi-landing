// [5] 통계 섹션의 예시 데이터예요. (실제 사용자 기록이 아니라 화면을 보여주기 위한 값)
// counts 순서: 행복·평온·슬픔·화남·불안·피곤 (LANDING_EMOTIONS 순서와 같음)
export const STATS = {
  week: {
    tab: '주',
    desc: '이번 주엔 어떤 감정이 많았을까요',
    period: '이번 주',
    counts: [3, 2, 1, 0, 1, 2],
  },
  month: {
    tab: '월',
    desc: '한 달의 마음을 한눈에',
    period: '2026년 10월',
    counts: [8, 4, 2, 1, 2, 3],
  },
  year: {
    tab: '연',
    desc: '1년 전 오늘의 나를 만나보세요',
    period: '2026년',
    counts: [52, 34, 18, 10, 16, 30],
    months: [8, 11, 14, 12, 17, 15, 13, 18, 16, 14, 12, 10], // 월별 기록 수 (앱 연간 차트와 같은 방식)
  },
}
export const PERIODS = ['week', 'month', 'year']
