import Mascot from './Mascot'
import Reveal from './Reveal'
import styles from './Empathy.module.css'

const CARDS = [
  { emotion: 7, text: '기분이 가라앉는데\n이유를 모르겠는 날' },
  { emotion: 5, text: '생각이 많아서\n잠이 오지 않는 밤' },
  { emotion: 8, text: '몇 달 전의 나는 무슨\n생각을 했는지 궁금한 날' },
]

export default function Empathy() {
  return (
    <section className="section" id="empathy" aria-labelledby="empathy-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="empathy-title" className="section-title">이런 날, 있지 않나요?</h2>
        </Reveal>
        <ul className={styles.grid}>
          {CARDS.map((c, i) => (
            <Reveal as="li" key={c.text} delay={i * 120} className={styles.card}>
              <Mascot index={c.emotion} className={styles.mascot} />
              <p className={styles.text}>{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
