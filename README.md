# Moody 랜딩페이지

감정 일기 앱 **무디(MOODI)** 를 소개하는 랜딩페이지예요. (포트폴리오 프로젝트)
앱 저장소: [youngmin-pkr/moodi](https://github.com/youngmin-pkr/moodi)

## 기술
Vite + React · CSS Modules(Tailwind 없음) · Pretendard(npm 패키지로 셀프 호스팅) · Vercel 배포

## 시작하기
```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 로 빌드
```

## Vercel 배포
Vercel 에서 이 저장소를 Import 하면 `vercel.json` 설정(Vite, `dist`)으로 바로 배포돼요.

## 자주 바꾸는 곳
| 무엇 | 어디 |
|---|---|
| 색·간격·그림자 | `src/styles/tokens.css` (CSS 변수 한 곳) |
| "무디 시작하기" 링크, 브랜드명, 깃허브 주소 | `src/config.js` |
| 감정 이름·색 | `src/data/emotions.js` (앱과 동일 값) |
| 실제 앱 스크린샷 | `public/screens/` → `<PhoneMockup image="/screens/home.png" alt="…" />` |
| OG 이미지 | `public/og-image.png` (1200×630) 추가 후 `index.html` 의 `og:image` 를 배포 주소로 |

## 진행 현황
- [x] [0] 내비게이션 · [1] 히어로 · [2] 공감 · [3] 사용 방법 · [4] 미니 체험
- [x] [5] 통계 · [6] 만든 이야기 · [7] FAQ · [8] 마지막 CTA · [9] 푸터
- [ ] 남은 일: 실제 앱 스크린샷 교체, OG 이미지, 앱 배포 주소 확정, Vercel 배포
