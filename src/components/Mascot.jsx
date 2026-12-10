import { useId } from 'react'
import { EMOTIONS } from '../data/emotions'

/**
 * 앱의 구름 캐릭터(app.js mascot())를 React 로 옮긴 컴포넌트예요.
 * index 는 감정 번호(0 행복 … 8 기타). 장식용이면 title 없이 aria-hidden 으로 둬요.
 */
export default function Mascot({ index = 8, className = '', title }) {
  const gid = useId()
  const color = EMOTIONS[index].color
  const happy = index === 0
  const sleepy = index === 2 || index === 6

  const eyes = happy ? (
    <path d="M39 47q5-8 10 0m22 0q5-8 10 0" />
  ) : sleepy ? (
    <path d="M39 48q5 5 10 0m22 0q5 5 10 0" />
  ) : (
    <>
      <circle cx="44" cy="47" r="3" fill="#514364" />
      <circle cx="76" cy="47" r="3" fill="#514364" />
    </>
  )

  const mouth =
    index === 0 || index === 1 ? (
      <path d="M52 58q8 12 16 0Z" fill="#87617e" />
    ) : index === 3 || index === 5 || index === 7 ? (
      <path d="M53 63q7-9 14 0" />
    ) : (
      <path d="M55 61h10" />
    )

  const extra = {
    1: (
      <text x="91" y="20" fill="#df72a4" fontSize="20">
        ♥
      </text>
    ),
    3: <path d="M89 51q-10 15 0 15t0-15" fill="#70acde" />,
    6: (
      <text x="88" y="26" fill="#80778e" fontSize="13">
        z
      </text>
    ),
    4: <path d="m39 36 10 5m22 0 10-5" stroke="#80526a" strokeWidth="3" />,
  }[index]

  const cloud =
    'M28 85C10 85 6 67 17 57 8 41 21 21 38 25 47 5 70 7 77 26 99 22 110 42 101 57 117 71 105 91 89 89 72 103 46 102 28 85Z'

  return (
    <svg
      className={className}
      viewBox="0 0 120 110"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} x2=".7" y2="1">
          <stop stopColor="#fff" stopOpacity=".4" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="35" ry="5" fill={color} opacity=".18" />
      <path d={cloud} fill={color} />
      <path d={cloud} fill={`url(#${gid})`} />
      <ellipse cx="34" cy="60" rx="9" ry="5" fill="#eda4c0" opacity=".65" />
      <ellipse cx="86" cy="60" rx="9" ry="5" fill="#eda4c0" opacity=".65" />
      <g stroke="#514364" strokeWidth="2.5" strokeLinecap="round" fill="none">
        {eyes}
        {mouth}
      </g>
      <ellipse cx="38" cy="91" rx="10" ry="6" fill={color} />
      <ellipse cx="83" cy="91" rx="10" ry="6" fill={color} />
      {extra}
    </svg>
  )
}
