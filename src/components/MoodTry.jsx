import { useState } from 'react'
import { TRY_EMOTIONS } from '../data/emotions'
import Mascot from './Mascot'
import MoodScreen from './MoodScreen'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import Stagger from './Stagger'
import styles from './MoodTry.module.css'

export default function MoodTry() {
  const [picked, setPicked] = useState(null)
  const current = TRY_EMOTIONS.find((e) => e.name === picked) || null

  return (
    <section className={`section ${styles.band}`} id="try" aria-labelledby="try-title">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.panel} variant="left">
          <span className="section-kicker">미니 체험</span>
          <h2 id="try-title" className="section-title">지금 기분을 골라보세요</h2>
          <p className="section-desc">감정을 누르면 옆 화면이 그 마음에 맞게 바뀌어요.</p>

          <Stagger className={styles.chips} role="group" aria-label="감정 선택" step={90}>
            {TRY_EMOTIONS.map((e) => (
              <button
                key={e.name}
                type="button"
                className={styles.chip}
                style={{ '--tint': e.tint, '--tone': e.color }}
                aria-pressed={picked === e.name}
                onClick={() => setPicked(e.name)}
              >
                <Mascot index={e.index} className={styles.chipMascot} />
                {e.name}
              </button>
            ))}
          </Stagger>

          {/* 화면 낭독기용: 고른 감정의 문구를 읽어줘요 */}
          <p className={styles.live} role="status" aria-live="polite">
            {current ? `${current.name}: ${current.message}` : '감정을 선택해 보세요.'}
          </p>
        </Reveal>

        <Reveal className={styles.visual} variant="right" delay={120}>
          <PhoneMockup label={current ? `앱 화면 미리보기: ${current.title}. ${current.message}` : '앱 화면 미리보기: 감정을 고르면 이 화면이 바뀌어요'}>
            <MoodScreen emotion={current} />
          </PhoneMockup>
        </Reveal>
      </div>
    </section>
  )
}
