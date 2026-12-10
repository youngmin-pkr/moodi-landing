// 앱(youngmin-pkr/moodi)의 app.js 감정 정의를 그대로 가져왔어요.
// [이름, 대표색, 연한 배경색]  — 앱에는 9종이 있고, 랜딩에서는 6종만 보여줘요(landing: true).
const RAW = [
  ['행복', '#ffdc7d', '#fff5d9', true],
  ['설렘', '#f6afce', '#fff0f6', false],
  ['평온', '#a1d9cd', '#eaf8f3', true],
  ['슬픔', '#a9cef3', '#edf5ff', true],
  ['화남', '#f2a1a5', '#fff0f0', true],
  ['불안', '#c8b5e9', '#f1ebfa', true],
  ['피곤', '#c3bdd6', '#f1eff7', true],
  ['우울', '#aaa9dc', '#efeffb', false],
  ['기타', '#d7bde9', '#f4ebfa', false],
]

// index 는 앱의 감정 번호와 같아요 (Mascot 컴포넌트가 이 번호로 표정을 그려요).
export const EMOTIONS = RAW.map(([name, color, tint, landing], index) => ({
  index,
  name,
  color,
  tint,
  landing,
}))

export const LANDING_EMOTIONS = EMOTIONS.filter((e) => e.landing)
