import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App'

// JS 가 켜져 있을 때만 스크롤 등장 효과를 쓰도록 표시해요 (JS 없으면 내용이 그대로 보임)
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
