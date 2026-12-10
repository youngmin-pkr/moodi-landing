import { useEffect, useRef, useState } from 'react'
import styles from './PhoneMockup.module.css'

const SCREEN_W = 390 // 앱 스크린샷 기준 크기 (390 x 844)
const SCREEN_H = 844

/**
 * 폰 목업 프레임.
 * - image 를 주면 실제 앱 스크린샷(public/screens/…)을 넣어요.
 * - 없으면 children(HTML/CSS 로 만든 앱 화면)을 390x844 기준으로 그린 뒤, 프레임 너비에 맞춰 축소해요.
 */
export default function PhoneMockup({ image, alt = '', label, className = '', children }) {
  const screenRef = useRef(null)
  const [scale, setScale] = useState(0.7)

  useEffect(() => {
    const el = screenRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / SCREEN_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className={`${styles.phone} ${className}`}>
      <span className={styles.button} aria-hidden="true" />
      <div
        className={styles.screen}
        ref={screenRef}
        role={image ? undefined : 'img'}
        aria-label={image ? undefined : label}
      >
        {image ? (
          <img src={image} alt={alt} className={styles.image} width={SCREEN_W} height={SCREEN_H} />
        ) : (
          <div
            className={styles.canvas}
            style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
            aria-hidden="true"
          >
            {children}
          </div>
        )}
        <span className={styles.island} aria-hidden="true" />
      </div>
    </div>
  )
}
