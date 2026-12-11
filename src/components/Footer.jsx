import { BRAND, GITHUB_URL, MAKER } from '../config'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          만든 사람 <b>{MAKER}</b>
        </p>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>
          GitHub
          <span className="sr-only"> (새 탭에서 열림)</span>
        </a>
        <p className={styles.copy}>© 2026 {BRAND}</p>
      </div>
    </footer>
  )
}
