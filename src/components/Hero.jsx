import { APP_URL } from '../config'
import { LANDING_EMOTIONS } from '../data/emotions'
import Mascot from './Mascot'
import PhoneMockup from './PhoneMockup'
import HomeScreen from './HomeScreen'
import Reveal from './Reveal'
import useParallax from '../hooks/useParallax'
import styles from './Hero.module.css'

export default function Hero() {
  const stageRef = useParallax(0.06)
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Reveal as="p" className={styles.eyebrow}>감정 일기 앱 무디</Reveal>
          <Reveal as="h1" delay={120} id="hero-title" className={styles.title}>
            오늘의 마음,
            <br />
            글로 남겨두세요
          </Reveal>
          <Reveal as="p" delay={240} className={styles.sub}>
            감정을 고르고, 하루를 적고, 지난 마음을 돌아보는 감정 일기 무디
          </Reveal>
          <Reveal delay={360}>
            <a className={`btn ${styles.cta}`} href={APP_URL} target="_blank" rel="noopener noreferrer">
              무디 시작하기
            </a>
          </Reveal>
        </div>

        <Reveal className={styles.visual} variant="scale" delay={200}>
          <div className={styles.stage} ref={stageRef}>
            <div className={styles.glow} aria-hidden="true" />
            {/* 감정 구름들이 목업 주변을 천천히 떠다녀요 (장식) */}
            <ul className={styles.floaters} aria-hidden="true">
              {LANDING_EMOTIONS.map((e, i) => (
                <li key={e.name} className={styles.floater} style={{ '--i': i }}>
                  <Mascot index={e.index} className={styles.floaterSvg} />
                </li>
              ))}
            </ul>
            <PhoneMockup label="무디 앱 홈 화면: 오늘의 마음을 기록하는 버튼과 이번 주 감정 기록, 최근 기록이 보여요">
              <HomeScreen />
            </PhoneMockup>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
