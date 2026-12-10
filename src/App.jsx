import Header from './components/Header'
import Hero from './components/Hero'
import Empathy from './components/Empathy'
import HowTo from './components/HowTo'
import MoodTry from './components/MoodTry'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Empathy />
        <HowTo />
        <MoodTry />
        {/* [5] 통계 → [6] 만든 이야기 → [7] FAQ → [8] CTA : 다음 단계에서 추가 */}
      </main>
    </>
  )
}
