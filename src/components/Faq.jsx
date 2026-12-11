import { useState } from 'react'
import Reveal from './Reveal'
import Stagger from './Stagger'
import styles from './Faq.module.css'

// 답변은 앱 코드(app.js)와 README 에서 확인한 사실만 적었어요.
const ITEMS = [
  {
    q: '무료인가요?',
    a: '지금 무디는 결제 기능이 없는 체험 버전이에요. 가입이나 결제 없이 “로그인 없이 체험하기”로 바로 기록을 남겨볼 수 있어요.',
  },
  {
    q: '내 기록은 다른 사람이 볼 수 있나요?',
    a: '기록과 사진은 서버로 보내지 않고, 지금 쓰는 기기의 브라우저에만 저장돼요. 그래서 다른 사람이 볼 수 없어요. 다만 기기 간 동기화는 아직 없어서 브라우저 데이터를 지우면 기록도 사라져요. 중요한 기록은 프로필에서 JSON 파일로 백업해 두세요.',
  },
  {
    q: '하루에 여러 번 기록할 수 있나요?',
    a: '네, 가능해요. 같은 날에도 마음을 더 남길 수 있고, 날짜별로 모아서 볼 수 있어요.',
  },
  {
    q: '어떤 기기에서 쓸 수 있나요?',
    a: '스마트폰, 태블릿, 컴퓨터의 브라우저에서 쓸 수 있는 반응형 웹앱이에요. 앱스토어나 플레이스토어 앱은 아직 아니고, 브라우저의 “홈 화면에 추가”를 쓰면 앱처럼 열 수 있어요.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className={`container ${styles.wrap}`}>
        <Reveal className="section-head">
          <span className="section-kicker">FAQ</span>
          <h2 id="faq-title" className="section-title">자주 묻는 질문</h2>
        </Reveal>
        <Stagger className={styles.list} step={110}>
          {ITEMS.map((it, i) => {
            const isOpen = open === i
            return (
              <div key={it.q} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    className={styles.q}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{it.q}</span>
                    <span className={styles.icon} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={styles.a}>
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
