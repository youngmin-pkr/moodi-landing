import Mascot from './Mascot'
import styles from './MoodScreen.module.css'

/** 미니 체험용 앱 화면(390x844). 감정을 고르면 배경색·캐릭터·문구가 바뀌어요. */
export default function MoodScreen({ emotion }) {
  const e = emotion
  return (
    <div className={styles.screen} style={{ '--tint': e ? e.tint : '#f4ebfa', '--tone': e ? e.color : '#d7bde9' }}>
      <p className={styles.header}>오늘의 감정 기록</p>
      <p className={styles.date}>10월 26일 월요일</p>
      <div className={styles.stage}>
        <div className={styles.halo} />
        <Mascot key={e ? e.name : 'none'} index={e ? e.index : 8} className={styles.mascot} />
      </div>
      <h3 className={styles.title}>{e ? e.title : '오늘은 어떤 기분인가요?'}</h3>
      <p className={styles.message}>{e ? e.message : '아래에서 지금 마음과 가장 가까운 감정을 골라보세요.'}</p>
      <div className={styles.field}>무슨 일이 있었나요?</div>
      <div className={styles.btn}>저장</div>
    </div>
  )
}
