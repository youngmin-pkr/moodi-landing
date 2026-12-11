import { MAKER } from '../config'
import Mascot from './Mascot'
import Reveal from './Reveal'
import styles from './Story.module.css'

export default function Story() {
  return (
    <section className={`section ${styles.band}`} id="story" aria-labelledby="story-title">
      <div className="container">
        <Reveal className={styles.card} variant="scale">
          <Mascot index={8} className={styles.mascot} />
          <span className="section-kicker">만든 이야기</span>
          <h2 id="story-title" className="section-title">무디를 만든 이유</h2>
          <blockquote className={styles.quote}>
            <p>저는 글로 적으면서 생각을 정리하는 편이에요.</p>
            <p>
              그런데 시간이 지나 “그때 나는 왜 그런 생각을 했을까?” 궁금해질 때, 돌아볼 기록이 없었어요.
            </p>
            <p>
              그래서 감정과 글을 함께 남기고, 시간이 흐른 뒤 다시 꺼내 볼 수 있는 기록장을 만들었어요.
            </p>
            <footer className={styles.sign}>— 무디를 만든 {MAKER}</footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
