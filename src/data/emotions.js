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

// 미니 체험([4])에서 쓰는 문구. 제목·부제는 앱의 감정별 배너 문구와 같아요.
const TRY = {
  행복: ['행복한 하루', '좋은 일이 있었나 봐요. 오래 기억할 수 있게 적어둘까요?'],
  평온: ['평온한 하루', '마음이 잔잔한 하루였군요. 이 여유를 적어두면 지칠 때 꺼내 볼 수 있어요.'],
  슬픔: ['슬픈 하루', '오늘은 마음이 무거웠나 봐요. 어떤 마음이든 괜찮아요. 천천히 적어봐요.'],
  화남: ['화가 난 하루', '많이 속상했겠어요. 글로 털어놓으면 조금은 가벼워질 거예요.'],
  불안: ['불안한 하루', '마음이 조마조마했나 봐요. 걱정을 적어두면 조금은 덜어낼 수 있어요.'],
  피곤: ['피곤한 하루', '오늘도 정말 수고했어요. 한 줄만 남기고 푹 쉬어요.'],
}
export const TRY_EMOTIONS = LANDING_EMOTIONS.map((e) => ({ ...e, title: TRY[e.name][0], message: TRY[e.name][1] }))
