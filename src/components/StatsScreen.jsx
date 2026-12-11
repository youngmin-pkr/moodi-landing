import { LANDING_EMOTIONS } from '../data/emotions'
import { PERIODS, STATS } from '../data/stats'
import Mascot from './Mascot'
import styles from './StatsScreen.module.css'

const LABEL = { week: '주간', month: '월간', year: '연간' }

/** 앱 '감정 통계' 화면(390x844)을 예시값으로 다시 그린 임시 화면이에요. */
export default function StatsScreen({ period, ready = true }) {
  const d = STATS[period]
  const total = d.counts.reduce((a, b) => a + b, 0)
  const max = Math.max(...d.counts)
  const top = LANDING_EMOTIONS[d.counts.indexOf(max)]

  // 막대: 연간은 월별, 주/월은 감정별
  const bars =
    period === 'year'
      ? d.months.map((n, i) => ({ label: String(i + 1), n, color: i % 3 ? '#cfc0ed' : '#b0a7db' }))
      : LANDING_EMOTIONS.map((e, i) => ({ label: e.name, n: d.counts[i], color: e.color }))
  const peak = Math.max(...bars.map((b) => b.n))

  let acc = 0
  const stops = LANDING_EMOTIONS.map((e, i) => {
    const start = acc
    acc += (d.counts[i] / total) * 100
    return `${e.color} ${start}% ${acc}%`
  }).join(',')

  return (
    <div className={styles.screen}>
      <p className={styles.header}>감정 통계</p>
      <div className={styles.tabs}>
        {PERIODS.map((p) => (
          <span key={p} className={p === period ? styles.on : ''}>
            {LABEL[p]}
          </span>
        ))}
      </div>
      <p className={styles.period}>{d.period}</p>
      <p className={styles.count}>{total}번의 마음을 기록했어요</p>

      <div className={styles.banner}>
        <Mascot index={top.index} className={styles.bannerMascot} />
        <div>
          <small>가장 자주 찾아온 마음</small>
          <h3>{top.name}</h3>
          <p>
            {total}개의 기록 중 {max}개가 {top.name}이에요.
          </p>
        </div>
      </div>

      <h4 className={styles.h}>감정의 흐름</h4>
      <div className={styles.chart}>
        {bars.map((b) => (
          <div key={b.label} className={styles.col}>
            <span>{b.n}</span>
            <i style={{ height: `${ready ? Math.max(2, (b.n / peak) * 95) : 2}px`, background: b.color }} />
            <small>{b.label}</small>
          </div>
        ))}
      </div>

      <h4 className={styles.h2}>감정 비율</h4>
      <div className={styles.ratio}>
        <div className={styles.donut} style={{ background: `conic-gradient(${stops})` }}>
          <div>
            <b>{total}</b>
            <small>개의 마음</small>
          </div>
        </div>
        <ul className={styles.legend}>
          {LANDING_EMOTIONS.map((e, i) =>
            d.counts[i] ? (
              <li key={e.name}>
                <span style={{ background: e.color }} />
                {e.name}
                <b>{Math.round((d.counts[i] / total) * 100)}%</b>
              </li>
            ) : null,
          )}
        </ul>
      </div>
    </div>
  )
}
