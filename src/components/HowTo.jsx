import Mascot from './Mascot'
import Reveal from './Reveal'
import { LANDING_EMOTIONS } from '../data/emotions'
import styles from './HowTo.module.css'

const BARS = [
  ['#ffdc7d', 78],
  ['#a1d9cd', 52],
  ['#a9cef3', 36],
  ['#f2a1a5', 22],
  ['#c8b5e9', 44],
]

// 단계별 작은 그림 (장식)
function Visual({ n }) {
  if (n === 0)
    return (
      <div className={styles.vChips}>
        {LANDING_EMOTIONS.slice(0, 3).map((e, i) => (
          <span key={e.name} className={i === 0 ? styles.on : ''}>
            <Mascot index={e.index} className={styles.vMascot} />
          </span>
        ))}
      </div>
    )
  if (n === 1)
    return (
      <div className={styles.vNote}>
        <i style={{ width: '70%' }} />
        <i style={{ width: '92%' }} />
        <i style={{ width: '48%' }} className={styles.caret} />
      </div>
    )
  return (
    <div className={styles.vBars}>
      {BARS.map(([c, h]) => (
        <i key={c} style={{ background: c, height: `${h}%` }} />
      ))}
    </div>
  )
}

const STEPS = [
  ['01', '감정 고르기', '지금 마음에 가장 가까운 감정을 골라요'],
  ['02', '하루 적기', '짧아도 괜찮아요. 떠오르는 대로 적어보세요'],
  ['03', '돌아보기', '쌓인 기록으로 그 시기의 마음을 다시 만나요'],
]

export default function HowTo() {
  return (
    <section className={`section ${styles.band}`} id="features" aria-labelledby="how-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-kicker">사용 방법</span>
          <h2 id="how-title" className="section-title">하루를 정리하는 세 단계</h2>
        </Reveal>
        <ol className={styles.steps}>
          {STEPS.map(([num, title, desc], i) => (
            <Reveal as="li" key={num} delay={i * 120} className={styles.step}>
              <div className={styles.visual} aria-hidden="true">
                <Visual n={i} />
              </div>
              <span className={styles.num}>{num}</span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.desc}>{desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
