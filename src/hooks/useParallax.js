import { useEffect, useRef } from 'react'

/** 스크롤에 따라 --py(px) 값을 갱신해요. 움직임 줄이기 설정이면 아무것도 하지 않아요. */
export default function useParallax(speed = 0.07) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, 900)
      el.style.setProperty('--py', `${(-y * speed).toFixed(1)}px`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [speed])
  return ref
}
