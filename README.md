# 공부 기록장

공부한 과목, 배운 내용, 공부 시간을 기록하는 React SPA입니다.

- 배포 주소: https://study-log-three-nu.vercel.app

## 기술 스택

- React 19, Vite
- React Router
- Supabase (데이터베이스)
- 순수 CSS
- Vercel (배포)

## 주요 기능

- 기록 등록, 목록/상세 조회, 수정, 삭제
- 과목별로 골라 보기
- 필수값 검사와 에러 문구, 저장 중 표시
- 로딩/에러/빈 상태를 공통 컴포넌트로 표시
- 저장, 수정, 삭제 후 알림 (Context로 관리하는 전역 상태)

## 실행 방법

Node.js 20.19 이상(20.x) 또는 22.12 이상이 필요합니다.

1. Supabase 프로젝트의 SQL Editor에서 `supabase/schema.sql`을 한 번 실행합니다.
2. `.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

   | 이름 | 값 |
   | --- | --- |
   | `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 |
   | `VITE_SUPABASE_KEY` | Publishable key |

3. 아래 명령을 실행하고 터미널에 나오는 주소로 접속합니다.

   ```bash
   npm install
   npm run dev
   ```

배포할 때는 Vercel의 Environment Variables에 위의 두 값을 등록합니다.

## 페이지

| 주소 | 화면 |
| --- | --- |
| `/` | 홈 |
| `/logs` | 기록 목록 |
| `/logs/new` | 새 기록 |
| `/logs/:id` | 기록 상세 |
| `/logs/:id/edit` | 기록 수정 |
| 그 외 | Not Found |

## 폴더 구조

- `src/pages`: 주소마다 하나씩 있는 화면
- `src/components`: 여러 화면에서 재사용하는 컴포넌트
- `src/hooks`: 데이터 조회(`useLogs`, `useLogDetail`), 알림(`useToast`)
- `src/lib`: Supabase 요청, 입력값 검사, 날짜/시간 표시

## 데이터 흐름

사용자 이벤트가 상태를 바꾸고, 상태가 바뀌면 화면이 다시 그려집니다.

| 이벤트 | 바뀌는 상태 | 화면 변화 |
| --- | --- | --- |
| 과목 선택 | `LogListPage`의 `subject` | 목록이 걸러진다 |
| 입력 | `LogForm`의 `values`, `errors` | 입력값이 보이고 에러 문구가 사라진다 |
| 저장 성공 | `ToastProvider`의 `toast` | 알림이 나타난다 |

## 참고

로그인 기능이 없는 연습용 앱이라 누구나 기록을 읽고 쓸 수 있습니다. 개인정보는 저장하지 않습니다.
