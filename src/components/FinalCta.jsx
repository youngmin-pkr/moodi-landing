import { APP_URL } from '../config'
import { LANDING_EMOTIONS } from '../data/emotions'
import Mascot from './Mascot'
import Reveal from './Reveal'
import Stagger from './Stagger'
import styles from './FinalCta.module.css'

export default function FinalCta() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="cta-title">
      <div className="container">
        <Reveal className={styles.card} variant="scale">
          <Stagger as="ul" className={styles.clouds} aria-hidden="true" step={100}>
            {LANDING_EMOTIONS.map((e) => (
              <li key={e.name}>
                <Mascot index={e.index} className={styles.cloud} />
              </li>
            ))}
          </Stagger>
          <h2 id="cta-title" className={styles.title}>오늘 하루, 어떤 마음이었나요?</h2>
          <a className={`btn ${styles.btn}`} href={APP_URL} target="_blank" rel="noopener noreferrer">
            무디 시작하기
          </a>
        </Reveal>
      </div>
    </section>
  )
}
