import { Children, cloneElement } from 'react'
import useReveal from '../hooks/useReveal'

/**
 * 자식들이 화면에 들어올 때 하나씩 차례로 나타나요. (자식마다 --i 로 순서를 줘요)
 * 자식의 hover 효과와 부딪히지 않도록 transition 이 아니라 animation 을 써요.
 */
export default function Stagger({ as: Tag = 'div', step = 80, className = '', children, ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} className={`stagger ${visible ? 'is-visible' : ''} ${className}`} style={{ '--step': `${step}ms` }} {...rest}>
      {Children.map(children, (child, i) =>
        child ? cloneElement(child, { style: { ...(child.props.style || {}), '--i': i } }) : child,
      )}
    </Tag>
  )
}
