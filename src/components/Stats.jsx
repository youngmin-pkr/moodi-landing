import { useRef, useState } from 'react'
import { LANDING_EMOTIONS } from '../data/emotions'
import { PERIODS, STATS } from '../data/stats'
import PhoneMockup from './PhoneMockup'
import Reveal from './Reveal'
import useReveal from '../hooks/useReveal'
import StatsScreen from './StatsScreen'
import styles from './Stats.module.css'

export default function Stats() {
  const [period, setPeriod] = useState('week')
  const tabRefs = useRef({})
  const [phoneRef, ready] = useReveal() // 폰이 보이면 막대가 자라나요
  const d = STATS[period]
  const total = d.counts.reduce((a, b) => a + b, 0)
  const max = Math.max(...d.counts)
  const top = LANDING_EMOTIONS[d.counts.indexOf(max)]

  // 탭 키보드 조작: ← → Home End (Tab 은 선택된 탭으로만 들어와요)
  const onKeyDown = (e) => {
    const i = PERIODS.indexOf(period)
    let next = null
    if (e.key === 'ArrowRight') next = PERIODS[(i + 1) % PERIODS.length]
    if (e.key === 'ArrowLeft') next = PERIODS[(i - 1 + PERIODS.length) % PERIODS.length]
    if (e.key === 'Home') next = PERIODS[0]
    if (e.key === 'End') next = PERIODS[PERIODS.length - 1]
    if (next) {
      e.preventDefault()
      setPeriod(next)
      tabRefs.current[next]?.focus()
    }
  }

  const summary = `${d.period} 예시 통계: 총 ${total}번의 기록. ${LANDING_EMOTIONS.map((e, i) => `${e.name} ${d.counts[i]}개`).join(', ')}`

  return (
    <section className="section" id="stats" aria-labelledby="stats-title">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.panel} variant="left">
          <span className="section-kicker">통계</span>
          <h2 id="stats-title" className="section-title">
            기록이 쌓이면,
            <br />
            마음의 흐름이 보여요
          </h2>

          <div className={styles.tabs} role="tablist" aria-label="통계 기간" onKeyDown={onKeyDown}>
            {PERIODS.map((p) => (
              <button
                key={p}
                ref={(el) => (tabRefs.current[p] = el)}
                id={`stats-tab-${p}`}
                role="tab"
                type="button"
                aria-selected={period === p}
                aria-controls="stats-panel"
                tabIndex={period === p ? 0 : -1}
                className={`${styles.tab} ${period === p ? styles.active : ''}`}
                onClick={() => setPeriod(p)}
              >
                {STATS[p].tab}
              </button>
            ))}
          </div>

          <div id="stats-panel" role="tabpanel" aria-labelledby={`stats-tab-${period}`} className={styles.tabpanel}>
            <p className={styles.desc} key={period}>
              {d.desc}
            </p>
            <p className={styles.insight}>
              <span>
                <i className={styles.dot} style={{ background: top.color }} aria-hidden="true" />
                가장 자주 찾아온 마음은 <b>{top.name}</b>, {total}개 중 {max}개예요.
              </span>
            </p>
            <p className={styles.note}>* 화면 속 차트는 예시 데이터예요.</p>
          </div>
        </Reveal>

        <Reveal className={styles.visual} variant="right" delay={120}>
          <div ref={phoneRef}>
            <PhoneMockup label={summary}>
              <StatsScreen period={period} ready={ready} />
            </PhoneMockup>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
