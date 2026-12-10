import { useEffect, useState } from 'react'
import { APP_URL, BRAND, NAV_LINKS } from '../config'
import Mascot from './Mascot'
import styles from './Header.module.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // 스크롤하면 배경이 생겨요
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 메뉴가 열려 있을 때: Esc 로 닫기, 데스크톱 너비가 되면 자동으로 닫기
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const close = () => setOpen(false)
  const solid = scrolled || open

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ''}`}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} onClick={close} aria-label={`${BRAND} 홈`}>
          <Mascot index={8} className={styles.logoMark} />
          <span>{BRAND}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="주요 메뉴">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className={`btn btn--sm ${styles.cta}`} href={APP_URL} target="_blank" rel="noopener noreferrer">
          무디 시작하기
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.burgerLines} ${open ? styles.burgerOpen : ''}`} aria-hidden="true" />
        </button>
      </div>

      <nav id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`} aria-label="모바일 메뉴" hidden={!open}>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn" href={APP_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
          무디 시작하기
        </a>
      </nav>
    </header>
  )
}
