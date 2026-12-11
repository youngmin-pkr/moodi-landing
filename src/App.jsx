import Header from './components/Header'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import Empathy from './components/Empathy'
import HowTo from './components/HowTo'
import MoodTry from './components/MoodTry'
import Stats from './components/Stats'
import Story from './components/Story'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Empathy />
        <HowTo />
        <MoodTry />
        <Stats />
        <Story />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
