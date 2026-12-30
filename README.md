# 톤핏 (TonFit)

보내기 전에, 받는 사람에 맞는 말투로 바꿔 주는 AI 메시지 톤 변환 서비스

## 시작하기

Node.js 24 기준입니다.

1. `npm install`
2. `.env.example` 을 `.env.local` 로 복사하고 `GEMINI_API_KEY` 를 넣습니다. (키는 절대 커밋하지 않습니다)
3. `npm run dev` 실행 후 http://localhost:3000 접속

PR 을 올리기 전에 `npm run lint` 와 `npm run build` 를 확인해 주세요.

## 담당별 파일

| 담당 | 파일 |
|---|---|
| 1. AI 변환 | `app/api/convert/route.ts` |
| 2. 카테고리 | `components/CategorySection.tsx`, `data/defaultCategories.ts` |
| 3. 입력 + 첫 변환 | `components/InputSection.tsx` |
| 4. 결과 + 추가 수정 | `components/ResultSection.tsx` |
| 공통 (바꾸기 전에 공유) | `types/index.ts`, `app/page.tsx` |

## 기술 스택

Next.js, TypeScript, Tailwind CSS, Gemini API, Vercel
