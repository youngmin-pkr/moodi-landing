import Mascot from './Mascot'
import styles from './HomeScreen.module.css'

const DAYS = ['월', '화', '수', '목', '금', '토', '일']

/**
 * 앱 '홈' 화면을 HTML/CSS 로 다시 그린 임시 화면이에요. (390 x 844 기준)
 * 실제 스크린샷이 준비되면 <PhoneMockup image="/screens/home.png" /> 로 바꿔 끼우면 돼요.
 */
export default function HomeScreen() {
  return (
    <div className={styles.home}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Mascot index={8} className={styles.brandMark} />
          MOODI
        </div>
      </div>

      <p className={styles.date}>10월 26일 월요일</p>
      <h3 className={styles.title}>
        오늘의 마음을
        <br />
        가만히 펼쳐볼까요?
      </h3>

      <section className={styles.banner}>
        <p className={styles.bannerSmall}>마음이 머무는 곳 ───</p>
        <p className={styles.bannerTitle}>
          어떤 마음이든
          <br />
          여기서는 괜찮아요.
        </p>
        <Mascot index={8} className={styles.bannerMascot} />
        <p className={styles.bannerCta}>✎ 오늘의 마음 기록하기</p>
      </section>

      <p className={styles.h2}>이번 주의 마음</p>
      <div className={styles.week}>
        {DAYS.map((d, i) => (
          <div key={d} className={`${styles.day} ${i === 0 ? styles.today : ''}`}>
            <span>{d}</span>
            <div className={styles.dayCell}>{i === 0 ? <Mascot index={0} className={styles.dayMascot} /> : <span className={styles.empty} />}</div>
          </div>
        ))}
      </div>

      <div className={styles.rowTitle}>
        <p className={styles.h2}>최근 기록</p>
        <span>전체 보기 ›</span>
      </div>
      <div className={styles.record}>
        <Mascot index={0} className={styles.recordMascot} />
        <div>
          <p className={styles.recordMeta}>
            10월 23일 <b>행복</b>
          </p>
          <p className={styles.recordTitle}>작은 행복을 발견한 날</p>
          <p className={styles.recordBody}>퇴근길 하늘이 참 예뻤다.</p>
        </div>
      </div>

      <div className={styles.tabbar}>
        {['홈', '기록', '', '통계', '프로필'].map((t, i) =>
          i === 2 ? (
            <span key="add" className={styles.add}>
              +
            </span>
          ) : (
            <span key={t} className={i === 0 ? styles.tabOn : ''}>
              {t}
            </span>
          ),
        )}
      </div>
    </div>
  )
}
