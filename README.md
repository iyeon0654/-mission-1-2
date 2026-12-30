# 공부 기록장

공부한 과목, 배운 내용, 공부 시간을 기록하는 React SPA입니다.

- 배포 주소: https://study-log-three-nu.vercel.app

## 목차

1. [기술 스택](#기술-스택)
2. [주요 기능](#주요-기능)
3. [배포 사이트 동작 확인](#배포-사이트-동작-확인)
4. [화면별 캡처](#화면별-캡처)
5. [실행 방법](#실행-방법)
6. [페이지](#페이지)
7. [폴더 구조](#폴더-구조)
8. [데이터 흐름](#데이터-흐름)
9. [Supabase를 고른 이유와 연동하면서 겪은 어려움](#supabase를-고른-이유와-연동하면서-겪은-어려움)
10. [만든 과정](#만든-과정)
11. [핵심 개념 정리](#핵심-개념-정리)
12. [미션 체크리스트](#미션-체크리스트)
13. [평가 보완 내역](#평가-보완-내역)
14. [참고](#참고)
15. [공부 노트](#공부-노트) 📚 이 프로젝트에서 배운 내용 정리

## 기술 스택

- React 19, Vite
- React Router
- Supabase (데이터베이스, 로그인)
- 순수 CSS
- Vercel (배포)

## 주요 기능

- 기록 등록, 목록/상세 조회, 수정, 삭제
- 로그인과 로그아웃. 보기는 누구나, 쓰기/고치기/지우기는 로그인한 사람만
- 과목별로 골라 보기
- 화면이 바뀔 때 부드럽게 나타나는 효과
- 필수값 검사와 에러 문구, 저장 중 표시
- 로딩/에러/빈 상태를 공통 컴포넌트로 표시
- 저장, 수정, 삭제 후 알림 (Context로 관리하는 전역 상태)

## 배포 사이트 동작 확인

모두 Supabase에 저장된 실제 데이터로 확인했습니다.

| 확인 기준 | 1차: CRUD 확인 | 2차: 로그인 추가 후 확인 |
| --- | --- | --- |
| 날짜 | 2026년 12월 28일 오후 3시 30분쯤 | 2026년 12월 28일 오후 5시 30분쯤 |
| 주소 | https://study-log-three-nu.vercel.app | 같음 |
| 환경 | Windows PC, Chromium 계열 브라우저, 화면 크기 800×800 (목록 캡처는 Edge) | Windows PC, 웹 브라우저 |
| 결과 | 목록/등록/상세/수정/삭제 모두 동작 | 로그인하지 않으면 보기만 되고 등록/수정/삭제는 거절됨(401). 로그인하면 모두 동작 |

**CRUD가 동작하는 순서** (아래 캡처는 1차 확인 화면이라 메뉴에 로그인이 보이지 않습니다)

| 기능 | 한 일 | 요청 | 성공한 뒤 이동 | 화면 결과 |
| --- | --- | --- | --- | --- |
| 목록 조회 | `/logs`에 접속 | `fetchLogs` | 없음 | 기록이 카드로 나옴 |
| 상세 조회 | 카드 제목 클릭 | `fetchLog` | 없음 | 주소의 `id`에 맞는 기록이 나옴 |
| 등록 | 새 기록을 쓰고 저장하기 | `createLog` | 상세 화면 | "저장했어요." |
| 수정 | 제목을 바꾸고 수정 완료 | `updateLog` | 상세 화면 | "수정했어요."와 바뀐 제목 |
| 삭제 | 삭제하기 → 확인 | `deleteLog` | 목록 화면 | "삭제했어요."와 새로 불러온 목록 |

**목록 조회** (주소창에 배포 주소가 보입니다)

<img src="docs/screenshots/deploy-list.png" alt="배포 주소에서 연 기록 목록" width="800">

| 등록: 입력 | 등록 결과: 상세 화면과 알림 |
| --- | --- |
| <img src="docs/screenshots/deploy-create-form.png" alt="배포 사이트에서 새 기록을 입력한 화면" width="400"> | <img src="docs/screenshots/deploy-create-done.png" alt="저장했어요 알림이 뜬 상세 화면" width="400"> |

| 수정: 제목 바꾸기 | 수정 결과: 바뀐 제목과 알림 |
| --- | --- |
| <img src="docs/screenshots/deploy-update-form.png" alt="배포 사이트에서 제목을 고치는 화면" width="400"> | <img src="docs/screenshots/deploy-update-done.png" alt="수정했어요 알림이 뜬 상세 화면" width="400"> |

| 삭제 결과: 목록에서 사라짐 |  |
| --- | --- |
| <img src="docs/screenshots/deploy-delete-done.png" alt="삭제했어요 알림이 뜬 기록 목록" width="400"> |  |

## 화면별 캡처

아래는 같은 코드를 로컬에서 실행하고 테스트용 응답을 넣어 찍은 화면입니다. 로딩이나 에러는 배포 사이트에서 일부러 만들기 어려워 이 방법을 썼습니다.

### 주소별 화면

| `/` 홈 | `/logs` 기록 목록 |
| --- | --- |
| <img src="docs/screenshots/route-home.png" alt="홈 화면" width="400"> | <img src="docs/screenshots/route-list.png" alt="기록 목록 화면" width="400"> |

| `/logs/new` 새 기록 | `/logs/:id` 기록 상세 |
| --- | --- |
| <img src="docs/screenshots/route-new.png" alt="새 기록 화면" width="400"> | <img src="docs/screenshots/route-detail.png" alt="기록 상세 화면" width="400"> |

| `/logs/:id/edit` 기록 수정 | 없는 주소(`/abc`) |
| --- | --- |
| <img src="docs/screenshots/route-edit.png" alt="기록 수정 화면" width="400"> | <img src="docs/screenshots/route-not-found.png" alt="페이지를 찾을 수 없습니다 화면" width="400"> |

| `/login` 로그인 |  |
| --- | --- |
| <img src="docs/screenshots/route-login.png" alt="로그인 화면" width="400"> |  |

### 로그인과 보호 라우트 화면

| 로그인 안 함: 수정/삭제 버튼이 없음 | 로그인 안 하고 새 기록을 누름: 로그인 화면으로 이동 |
| --- | --- |
| <img src="docs/screenshots/auth-detail-guest.png" alt="로그인하지 않은 기록 상세 화면" width="400"> | <img src="docs/screenshots/route-login.png" alt="보호 라우트가 보낸 로그인 화면" width="400"> |

| 비밀번호가 틀림: 안내 문구 | 로그인 성공: 가려던 새 기록 화면으로 이동 |
| --- | --- |
| <img src="docs/screenshots/auth-login-failed.png" alt="이메일 또는 비밀번호가 맞지 않는다는 문구" width="400"> | <img src="docs/screenshots/auth-login-done.png" alt="로그인했어요 알림이 뜬 새 기록 화면" width="400"> |

### 삭제 확인 창

삭제하기를 누르면 바로 지우지 않고 한 번 더 묻습니다. 취소를 누르면 기록이 그대로 남습니다.

<img src="docs/screenshots/delete-confirm.png" alt="이 기록을 삭제할까요? 되돌릴 수 없습니다. 라고 묻는 확인 창" width="600">

### 로딩/에러/빈/성공 상태 비교

같은 목록 화면이 상태에 따라 이렇게 바뀝니다.

| 로딩: `Loading` | 에러: `ErrorState` |
| --- | --- |
| <img src="docs/screenshots/state-loading.png" alt="불러오는 중 스피너" width="400"> | <img src="docs/screenshots/state-error.png" alt="요청 실패 문구와 다시 시도 버튼" width="400"> |

| 빈 상태: `EmptyState` | 성공: `LogList` |
| --- | --- |
| <img src="docs/screenshots/state-empty.png" alt="표시할 데이터가 없다는 문구" width="400"> | <img src="docs/screenshots/route-list.png" alt="기록 카드 목록" width="400"> |

### 입력 폼의 상태 비교

| 빈칸으로 저장: 칸마다 에러 문구 | 저장 중: 버튼이 흐려지고 "저장 중..." |
| --- | --- |
| <img src="docs/screenshots/form-error.png" alt="빈칸마다 에러 문구가 나온 폼" width="400"> | <img src="docs/screenshots/form-submitting.png" alt="저장 중 표시와 비활성화된 버튼" width="400"> |

| 저장 실패: 버튼 위에 안내 | 과목 고르기: 목록이 걸러짐 |
| --- | --- |
| <img src="docs/screenshots/form-failed.png" alt="저장하지 못했다는 문구" width="400"> | <img src="docs/screenshots/filter.png" alt="영어 기록만 남은 목록" width="400"> |

**저장에 실패했을 때 다시 시도하는 순서** (`LogForm.jsx`의 `handleSubmit`)

| 순서 | `submitting` | `submitFailed` | 화면 |
| --- | --- | --- | --- |
| 1. 저장하기 클릭 | `true` | `false` | 버튼이 "저장 중..."이 되고 눌리지 않음 |
| 2. 요청 실패 | `false` | `true` | 안내 문구가 나오고 버튼이 다시 눌림. **쓴 글은 그대로 남음** |
| 3. 다시 저장하기 클릭 | `true` | `false` | 안내 문구가 사라지고 다시 요청 |
| 4. 요청 성공 | - | - | 알림이 나오고 상세 화면으로 이동 |

검사 규칙은 `src/lib/validateLog.js`에 있습니다.

| 잘못 입력한 경우 | 나오는 문구 |
| --- | --- |
| 과목이 비어 있음 | 과목을 입력해 주세요. |
| 제목이 비어 있음 | 제목을 입력해 주세요. |
| 내용이 비어 있음 | 배운 내용을 입력해 주세요. |
| 시간이 비었거나 1~1440의 정수가 아님 | 공부 시간은 1~1440 사이의 숫자로 입력해 주세요. |

## 실행 방법

Node.js 20.19 이상(20.x) 또는 22.12 이상이 필요합니다.

1. Supabase 프로젝트의 SQL Editor에서 `supabase/schema.sql`을 한 번 실행합니다.
2. Supabase의 **Authentication → Users → Add user**에서 로그인할 계정을 만듭니다. **Auto confirm user**를 체크합니다. (회원가입 화면은 없습니다.)
3. `.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

   | 이름 | 값 |
   | --- | --- |
   | `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 |
   | `VITE_SUPABASE_KEY` | Publishable key |

4. 아래 명령을 실행하고 터미널에 나오는 주소로 접속합니다.

   ```bash
   npm install
   npm run dev
   ```

배포할 때는 Vercel의 Environment Variables에 위의 두 값을 등록합니다.

## 페이지

| 주소 | 화면 | 로그인 | 화면 예시 |
| --- | --- | --- | --- |
| `/` | 홈 | 필요 없음 | 사이트 소개와 목록으로 가는 링크 |
| `/login` | 로그인 | 필요 없음 | 이메일과 비밀번호 입력칸 |
| `/logs` | 기록 목록 | 필요 없음 | 과목 선택 상자와 기록 카드 |
| `/logs/:id` | 기록 상세 | 보기는 필요 없음 | 과목, 제목, 시간, 배운 내용. 로그인하면 수정/삭제 버튼 |
| `/logs/new` | 새 기록 | **필요** | 빈 입력 폼과 저장하기 버튼 |
| `/logs/:id/edit` | 기록 수정 | **필요** | 기존 내용이 채워진 폼과 수정 완료 버튼 |
| 그 외 | Not Found | 필요 없음 | "페이지를 찾을 수 없습니다"와 홈으로 가는 링크 |

보호 라우트 이동 예시: 로그아웃 상태에서 `/logs/new` → `/login` → 로그인 성공 → `/logs/new`

## 폴더 구조

먼저 볼 핵심 파일입니다.

| 폴더 | 역할 | 대표 파일 |
| --- | --- | --- |
| `pages` | 주소마다 하나씩 있는 화면 | **`LogListPage.jsx`** |
| `components` | 다시 쓰는 화면 조각 | **`LogForm.jsx`** |
| `hooks` | 상태와 데이터 조회 | **`useLogs.js`** |
| `lib` | 화면이 없는 공통 코드 | **`logsApi.js`** |

전체 파일은 이렇게 놓여 있습니다.

```
src
├─ App.jsx                 주소와 페이지를 짝지은 표
├─ main.jsx                앱의 시작점
├─ index.css               전체 스타일
├─ pages                   주소마다 하나씩 있는 화면
│  ├─ HomePage.jsx         홈: 사이트 소개
│  ├─ LoginPage.jsx        로그인
│  ├─ LogListPage.jsx      기록 목록
│  ├─ LogNewPage.jsx       새 기록 쓰기 (로그인 필요)
│  ├─ LogDetailPage.jsx    기록 하나 자세히 보기, 삭제
│  ├─ LogEditPage.jsx      기록 고치기 (로그인 필요)
│  └─ NotFoundPage.jsx     없는 주소 안내
├─ components              여러 화면에서 쓰는 화면 조각
│  ├─ Layout.jsx, Header.jsx                        공통 틀
│  ├─ Button.jsx, Input.jsx, Card.jsx               기본 부품
│  ├─ Loading.jsx, ErrorState.jsx, EmptyState.jsx   상태 화면
│  ├─ LogList.jsx, LogCard.jsx, LogForm.jsx         기록 관련
│  ├─ LoginForm.jsx, ProtectedRoute.jsx             로그인 폼, 로그인 확인
│  └─ SubjectFilter.jsx, Toast.jsx                  과목 선택, 알림
├─ hooks                   상태를 다루는 커스텀 훅
│  ├─ useLogs.js           기록 목록 조회
│  ├─ useLogDetail.js      기록 하나 조회
│  ├─ useAuth.jsx          로그인한 사용자(전역 상태)
│  └─ useToast.jsx         알림(전역 상태)
└─ lib                     화면이 없는 공통 코드
   ├─ supabase.js          Supabase 연결
   ├─ logsApi.js           조회/등록/수정/삭제 요청
   ├─ authApi.js           로그인/로그아웃 요청
   ├─ validateLog.js       입력값 검사
   └─ format.js            시간과 날짜 표시
```

## 데이터 흐름

사용자 이벤트가 상태를 바꾸고, 상태가 바뀌면 화면이 다시 그려집니다.

| 이벤트 | 상태 변화 (전 → 후) | 화면 변화 (전 → 후) | 코드 위치 |
| --- | --- | --- | --- |
| 과목에서 "영어" 선택 | `subject`: `''` → `'영어'` | 전체 기록 → 영어 기록만 | `LogListPage.jsx` |
| 빈칸 에러가 난 뒤 제목 입력 | `values.title`: `''` → `'덧셈'`, `errors.title`: 문구 → 없음 | 빨간 문구 → 입력한 글자 | `LogForm.jsx`, `Input.jsx` |
| 저장하기 클릭 | `submitting`: `false` → `true` | "저장하기" → "저장 중..." | `LogForm.jsx`, `Button.jsx` |
| 저장 성공 | `toast`: `null` → `{ message: '저장했어요.' }` | 알림 없음 → 알림 3초 표시 | `useToast.jsx`, `Toast.jsx` |
| 다시 시도 클릭 | `reloadCount`: `0` → `1`, `loading`: `false` → `true` | 에러 화면 → 로딩 → 목록 | `useLogs.js`, `LogListPage.jsx` |
| 로그인 성공 | `user`: `null` → 사용자 정보 | 메뉴의 "로그인" → "로그아웃" | `useAuth.jsx`, `Header.jsx` |

## Supabase를 고른 이유와 연동하면서 겪은 어려움

### 고른 이유

미션에서는 Supabase와 Firebase 중 하나를 골라야 했습니다. **이미 쓰던 GitHub 계정으로 바로 시작할 수 있어서** Supabase를 골랐습니다. 코드도 GitHub에 올리기 때문에 계정을 하나로 쓸 수 있었습니다.

### 실제로 겪은 어려움

가장 어려웠던 것은 낯선 관리 화면에서 **무엇을 어디에 넣어야 하는지** 아는 일이었습니다. SQL을 넣는 곳에 파일 이름을 적기도 했고, 연결할 주소와 키를 찾지 못해 프로젝트를 지우고 처음부터 다시 만들기도 했습니다.

| 사례 | 원인 | 해결 | 결과 |
| --- | --- | --- | --- |
| SQL Editor에 `supabase/schema.sql`이라는 파일 이름을 넣었다 | 파일을 찾아 실행하는 곳이 아니라 SQL 문장을 직접 실행하는 곳이었다 | 파일 안의 내용을 전부 붙여넣고 실행했다 | 표가 만들어졌다. "No rows returned"가 나와도 성공이라는 것을 알았다 |
| 연결할 주소와 키를 찾지 못해 프로젝트를 다시 만들었다 | 주소와 Publishable key가 필요하다는 것과 그 위치를 몰랐다 | 주소는 프로젝트 ID로 만들고, 키는 **Settings → API Keys**에서 복사했다 | 예시 기록 2개를 불러왔다. SQL을 파일로 저장해 두어 표도 바로 다시 만들었다 |

### 연동할 때 주의해서 처리한 점

| 주의할 점 | 처리한 방법 | 위치 |
| --- | --- | --- |
| Supabase는 요청이 실패해도 예외를 던지지 않고 `error`에 담아 준다 | `if (error) throw error`로 직접 던져 에러 화면이 나오게 했다 | `src/lib/logsApi.js` |
| RLS를 켜면 규칙이 없는 동안 데이터를 읽거나 쓸 수 없다 | 보기는 누구나, 쓰기/고치기/지우기는 로그인한 사람만 되는 규칙을 추가했다 | `supabase/schema.sql` |
| `.env`는 GitHub에 없어서 Vercel이 값을 모른다 | Vercel의 Environment Variables에 따로 등록했다 | Vercel 설정 |

## 만든 과정

1. **화면 틀 만들기**: Vite로 React 프로젝트를 만들고, 주소마다 다른 페이지가 나오게 했습니다. 헤더는 `Layout`에 한 번만 만들어 모든 페이지가 함께 씁니다.
2. **데이터베이스 연결하기**: Supabase에 `study_logs` 표를 만들고 앱과 연결했습니다. 주소와 키는 `.env`에 두고 GitHub에는 올리지 않았습니다.
3. **기록 보여주기**: 목록과 상세 페이지를 만들고, 로딩/에러/빈 상태를 공통 컴포넌트로 만들었습니다.
4. **쓰기, 고치기, 지우기**: 등록과 수정이 같은 `LogForm`을 쓰게 했습니다. 빈칸이 있으면 저장하지 않고, 삭제하기 전에는 한 번 더 물어봅니다.
5. **골라 보기와 알림**: 과목별로 골라 보는 기능과, 저장/수정/삭제 뒤 3초 동안 나오는 알림을 만들었습니다.
6. **배포하기**: GitHub에 코드를 올리고 Vercel로 배포했습니다. Vercel에는 환경변수를 따로 등록했습니다.
7. **로그인 추가하기**: Supabase Auth로 로그인을 만들고, 새 기록과 수정 페이지를 보호 라우트로 바꿨습니다. 데이터베이스 규칙도 로그인한 사람만 쓸 수 있게 바꿨습니다.

## 핵심 개념 정리

### 컴포넌트가 왜 필요한가

컴포넌트는 레고 블록처럼 여러 번 쓰는 화면 조각입니다. 한 번 만들어 두면 여러 화면에서 쓰고, 고칠 때도 한 곳만 고치면 됩니다.

나눈 기준은 두 가지입니다.

- 주소마다 하나씩 있는 화면은 `pages`에 둡니다.
- 여러 곳에서 다시 쓰거나 역할이 하나로 분명한 조각은 `components`에 둡니다.

역할별로는 이렇게 나눴습니다.

| 역할 | 컴포넌트 | 따로 나눈 기준 |
| --- | --- | --- |
| 기본 부품 | `Button`, `Input`, `Card` | 어떤 화면에서도 같은 모양이어야 한다 |
| 상태 화면 | `Loading`, `ErrorState`, `EmptyState` | 페이지마다 따로 만들면 문구와 모양이 달라진다 |
| 목록 표시 | `LogList`, `LogCard` | 여러 개를 늘어놓는 일과 하나를 그리는 일은 다르다 |
| 입력 폼 | `LogForm`, `LoginForm` | 입력값과 검사는 폼 안에서만 쓰고, 저장 방법은 페이지가 `onSubmit`으로 정한다 |
| 조작 | `SubjectFilter` | 선택만 받고, 걸러내는 일은 페이지가 한다 |
| 알림 | `Toast` | 문구를 보여주기만 하고, 언제 띄울지는 `ToastProvider`가 정한다 |

컴포넌트별로 쓰는 곳입니다.

| 컴포넌트 | 하는 일 | 쓰는 곳 | 쓰이는 화면 |
| --- | --- | --- | --- |
| `Button` | `variant`에 따라 색이 달라지는 버튼 | `LogForm`, `LoginForm`, `ErrorState`, `LogDetailPage` | 새 기록, 수정, 로그인, 상세, 에러 화면 |
| `Input` | 이름표, 입력칸, 에러 문구 묶음 | `LogForm`에서 4번, `LoginForm`에서 2번 | 새 기록, 수정, 로그인 |
| `Card` | 흰 상자 | `LogCard`, `LogDetailPage` | 목록, 상세 |
| `Loading` | 로딩 표시 | `LogListPage`, `LogDetailPage`, `LogEditPage`, `LoginPage`, `ProtectedRoute` | 목록, 상세, 수정, 로그인 확인 중 |
| `ErrorState` | 실패 문구와 다시 시도 버튼 | `LogListPage`, `LogDetailPage`, `LogEditPage` | 목록, 상세, 수정 |
| `EmptyState` | 데이터가 없을 때 문구 | `LogListPage`, `LogDetailPage`, `LogEditPage` | 목록, 상세, 수정 |
| `LogList` | 기록 배열을 카드 목록으로 표시 | `LogListPage` | 목록 |
| `LogCard` | 기록 하나를 카드로 표시 | `LogList`에서 기록 수만큼 | 목록 |
| `LogForm` | 입력 폼 | `LogNewPage`, `LogEditPage` | 새 기록, 수정 |
| `LoginForm` | 이메일과 비밀번호 입력 폼 | `LoginPage` | 로그인 |
| `SubjectFilter` | 과목 선택 상자 | `LogListPage` | 목록 |
| `Toast` | 잠깐 나타나는 알림 | `ToastProvider` | 모든 화면 |

### props와 state의 차이

- **state**: 컴포넌트가 기억하는 값입니다. 바뀌면 화면이 다시 그려집니다.
- **props**: 부모가 자식에게 건네주는 값입니다. 자식은 읽기만 합니다.

예를 들어 고른 과목(`subject`)은 `LogListPage`의 state입니다. 과목 상자와 목록이 둘 다 이 값의 영향을 받기 때문에, 둘의 부모인 페이지에 두었습니다.

- 아래로: 페이지가 `SubjectFilter`에 현재 과목을, `LogList`에 보여줄 기록을 props로 내려줍니다.
- 위로: `SubjectFilter`에서 과목을 고르면 props로 받은 `onChange` 함수로 페이지에 알려줍니다.

**state를 두는 기준은 하나입니다. 그 값을 함께 쓰는 곳들의 가장 가까운 부모에 둡니다.**

| 함께 쓰는 범위 | 두는 곳 | 이 앱의 예 |
| --- | --- | --- |
| 컴포넌트 하나 | 그 컴포넌트 | `values`, `submitting` → `LogForm` |
| 한 페이지 안의 여러 컴포넌트 | 그 페이지 | `subject` → `LogListPage` |
| 여러 페이지 | Context | `toast`, `user` → `ToastProvider`, `AuthProvider` |

`subject`를 다른 곳에 두면 문제가 생깁니다. `SubjectFilter`에 두면 목록이 값을 몰라서 걸러낼 수 없고, Context에 두면 다른 페이지는 쓰지 않는 값까지 전역이 됩니다.

### useEffect는 언제 실행되나

`useEffect`는 화면이 그려진 뒤에 실행됩니다. 이 앱에서는 데이터를 요청할 때 씁니다.

- `useLogs`: 목록 화면이 처음 나타날 때와 "다시 시도"를 눌렀을 때 실행됩니다. 의존성은 `[reloadCount]`입니다.
- `useLogDetail`: 위의 경우에 더해, 주소의 `id`가 바뀔 때도 실행됩니다. 의존성은 `[id, reloadCount]`입니다.

의존성 배열에 따라 다시 실행되는 조건이 달라집니다.

| 배열 | 처음 | `id`가 바뀜 | 다시 시도 클릭 | 다른 state가 바뀜 | 쓰는 곳 |
| --- | --- | --- | --- | --- | --- |
| **배열 없음** | 실행 | 실행 | 실행 | **실행 (위험)** | 쓰지 않음 |
| `[]` | 실행 | - | - | - | `useAuth`: 로그인 상태 지켜보기 시작 |
| `[id]` | 실행 | 실행 | - | - | 다시 시도를 못 해서 쓰지 않음 |
| `[reloadCount]` | 실행 | - | 실행 | - | `useLogs`: 목록에는 `id`가 없음 |
| `[id, reloadCount]` | 실행 | 실행 | 실행 | - | `useLogDetail`: 둘 다 필요함 |

**배열을 빼면 위험한 이유**: 데이터를 받아 `setLogs`를 부르면 화면이 다시 그려지고, 그러면 `useEffect`가 또 실행됩니다. **요청 → 상태 변경 → 렌더링 → 요청**이 끝없이 반복되어 화면이 계속 깜빡이고 서버에 요청이 쌓입니다.

"다시 시도"는 `reloadCount`를 1 늘립니다. 값이 바뀌었으니 `useEffect`가 다시 실행되고 데이터를 새로 요청합니다.

### 로딩/성공/실패/빈 상태 처리

상태 하나에 화면 하나가 대응합니다. 위에서부터 순서대로 확인합니다.

| 상태 | 코드의 조건 | 화면 |
| --- | --- | --- |
| 로딩 | `loading` | `Loading` |
| 실패 | `error` | `ErrorState` |
| 빈 상태 | `logs.length === 0` 또는 `!log` | `EmptyState` |
| 성공 | 위에 해당하지 않음 | `LogList`, 기록 내용, `LogForm` |

바뀌는 순서는 **로딩 → (실패, 빈 상태, 성공 중 하나)** 입니다. 실패에서 다시 시도를 누르면 로딩으로 돌아갑니다.

**상태별로 쓰이는 화면**

| 화면 | 로딩: `Loading` | 실패: `ErrorState` | 빈 상태: `EmptyState` | 성공 |
| --- | --- | --- | --- | --- |
| 목록 `/logs` | 불러오는 중 | 다시 시도 버튼 | "표시할 데이터가 없습니다." + 첫 기록 남기기 | `LogList` |
| 상세 `/logs/:id` | 불러오는 중 | 다시 시도 버튼 | "기록을 찾을 수 없습니다." + 목록으로 | 기록 내용 |
| 수정 `/logs/:id/edit` | 불러오는 중 | 다시 시도 버튼 | "기록을 찾을 수 없습니다." + 목록으로 | 내용이 채워진 `LogForm` |
| 로그인 `/login`, 보호 라우트 | 로그인 상태 확인 중 | - | - | 로그인 폼 또는 가려던 페이지 |

새 기록 화면은 불러올 기록이 없어서 로그인 확인 말고는 쓰지 않습니다. 저장 중과 저장 실패는 `LogForm`이 보여줍니다.

### 커스텀 훅으로 나눈 이유

페이지와 훅의 책임을 한 문장씩 짝지으면 이렇습니다.

| 페이지의 책임 | 훅의 책임 |
| --- | --- |
| **무엇을 보여줄지** 고른다 | **어떻게 가져올지** 맡는다 |
| `loading`이면 `Loading`을 보여준다 | 요청을 시작하고 끝낼 때 `loading`을 바꾼다 |
| `error`면 `ErrorState`를 보여준다 | 요청이 실패하면 `error`에 담는다 |
| 다시 시도 버튼에 `reload`를 연결한다 | `reload`가 불리면 다시 요청한다 |

```jsx
// src/pages/LogListPage.jsx: 훅을 한 줄로 부르고 결과만 쓴다
const { logs, loading, error, reload } = useLogs()
```

**훅의 입력과 출력**

| 훅 | 입력값 | 반환값 | 부르는 곳 |
| --- | --- | --- | --- |
| `useLogs()` | 없음 | `logs`(배열), `loading`, `error`, `reload` | `LogListPage` |
| `useLogDetail(id)` | 기록의 `id` | `log`(하나 또는 `null`), `loading`, `error`, `reload` | `LogDetailPage`, `LogEditPage` |
| `useToast()` | 없음 | `showToast(문구)` 함수 | `LogNewPage`, `LogEditPage`, `LogDetailPage`, `LoginPage`, `Header` |
| `useAuth()` | 없음 | `user`(없으면 `null`), `loading` | `ProtectedRoute`, `Header`, `LoginPage`, `LogDetailPage` |

- **장점**: `useLogDetail` 하나를 상세와 수정 화면이 함께 씁니다. 페이지 코드가 짧아지고, 요청 방법이 바뀌어도 페이지는 그대로입니다.
- **단점**: 파일이 늘어나서 흐름을 보려면 페이지와 훅을 오가야 합니다. 한 곳에서만 쓰는 아주 짧은 코드라면 나누지 않는 편이 더 읽기 쉽습니다.

### 로그인과 보호 라우트

**로그인 흐름**

1. `LoginForm`에 이메일과 비밀번호를 쓰고 로그인을 누릅니다.
2. `signIn()`이 Supabase Auth에 확인을 요청합니다. 틀리면 폼에 안내 문구가 나옵니다.
3. 맞으면 Supabase가 로그인 상태가 바뀌었다고 알려주고, `AuthProvider`가 `user`를 바꿉니다.
4. `user`가 바뀌어 화면이 다시 그려집니다. 메뉴에 로그아웃이 나오고 가려던 페이지로 이동합니다.

**보호 라우트**: `App.jsx`에서 새 기록과 수정 페이지를 `ProtectedRoute`로 감쌌습니다.

```jsx
// src/components/ProtectedRoute.jsx
if (loading) return <Loading message="로그인 상태를 확인하는 중입니다..." />
if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
return <Outlet />
```

| 상태 | 화면 |
| --- | --- |
| 로그인했는지 확인하는 중 | `Loading`. 이 단계가 없으면 로그인한 사람도 새로고침할 때 로그인 화면으로 밀려난다 |
| 로그인하지 않음 | 로그인 화면으로 이동. 가려던 주소를 `from`에 기억한다 |
| 로그인함 | 원래 페이지 |

**두 겹으로 막은 이유**: 화면만 막으면 주소와 공개 키를 아는 사람이 데이터베이스에 직접 요청할 수 있습니다. 그래서 Supabase의 RLS로도 로그인하지 않은 사람의 등록/수정/삭제를 막았습니다. 화면의 보호 라우트는 안내이고, 실제 자물쇠는 RLS입니다.

### 기능 하나가 동작하는 순서 (새 기록 저장)

새 기록 저장과 다른 두 기능을 같은 순서로 정리했습니다.

| 단계 | 새 기록 저장 | 과목 고르기 | 기록 삭제 |
| --- | --- | --- | --- |
| 1. 라우팅 | 로그인하고 `/logs/new`에 접속 | `/logs`에 접속 | 로그인하고 `/logs/4`에 접속 |
| 2. 컴포넌트 | `LogNewPage` → `LogForm` | `LogListPage` → `SubjectFilter`, `LogList` | `LogDetailPage` → `Button` |
| 3. 이벤트 | 저장하기 클릭 | "영어" 선택 | 삭제하기 클릭 → 확인 |
| 4. 상태 | `submitting`: `true` | `subject`: `'영어'` | `deleting`: `true` |
| 5. 요청 | `createLog` | 없음 | `deleteLog` |
| 6. 렌더링 | "저장 중..." → 알림 → 상세 화면 | 영어 기록만 표시 | "삭제 중..." → 알림 → 새로 불러온 목록 |
| 실패하면 | 폼에 안내 문구, 쓴 글 유지 | - | 버튼 아래에 안내 문구 |

## 미션 체크리스트

### 기능 1. 프로젝트 기본 구성
- [x] React 프로젝트로 시작 (Vite)
- [x] `pages`, `components`, `hooks`, `lib` 폴더로 역할 분리 ([폴더 구조](#폴더-구조))
- [x] 공통 레이아웃(헤더, 메뉴)을 모든 페이지에 적용 (`Layout.jsx`)
- [x] 서비스 주제: 공부 기록 하나만 다루는 CRUD

### 기능 2. 라우팅
- [x] 5개 이상의 라우트 동작 (`/`, `/login`, `/logs`, `/logs/new`, `/logs/:id`, `/logs/:id/edit`)
- [x] 목록과 상세 라우트 포함
- [x] 잘못된 주소에서 Not Found 페이지 표시 (`path="*"`)
- [x] 메뉴에서 주요 라우트로 이동 (`Header.jsx`)

### 기능 3. 컴포넌트 설계
- [x] prop을 받는 재사용 컴포넌트 8개 이상 (12개: [컴포넌트 표](#컴포넌트가-왜-필요한가))
- [x] 페이지 컴포넌트와 UI 컴포넌트 분리
- [x] 로딩/에러/빈 상태를 공통 컴포넌트로 통일

### 기능 4. 상태 관리
- [x] 폼 입력 상태를 controlled input으로 관리 (`LogForm.jsx`)
- [x] 목록/상세 데이터 상태 관리
- [x] 로딩/에러 상태 관리
- [x] 데이터 조회를 커스텀 훅으로 분리 (`useLogs`, `useLogDetail`)

### 기능 5. CRUD
- [x] Supabase의 원격 데이터로 동작
- [x] 목록 조회: 카드 목록 표시
- [x] 상세 조회: 주소의 `id`로 기록을 불러와 표시
- [x] 등록/수정: 입력 → 저장 → 상세 화면으로 이동
- [x] 삭제: 삭제 후 목록으로 이동하고 새로 불러오기

### 기능 6. 폼 UX
- [x] 필수값 검증 (빈칸이 있으면 저장 불가)
- [x] 입력칸 바로 아래에 에러 문구 표시
- [x] 저장 중에는 버튼 비활성화와 "저장 중..." 표시
- [x] 요청 실패 시 화면에 안내 문구 표시

### 기능 7. 이벤트와 렌더링
- [x] 이벤트 → 상태 변경 → 렌더링 흐름 ([데이터 흐름](#데이터-흐름))
- [x] 상태 변경이 화면 변화로 이어지는 지점 3곳 이상 (과목 선택, 입력, 저장 알림 등 6곳)

### 기능 8. 배포
- [x] Vercel로 배포하고 외부에서 접속 가능
- [x] 배포 주소에서 목록/상세 조회, 등록/수정/삭제 동작 ([확인 화면](#배포-사이트-동작-확인))
- [x] 배포 환경에 환경변수 등록
- [x] README에 실행 방법과 기술 스택 작성

### 제약 사항
- [x] React 18 이상 (React 19 사용)
- [x] 백엔드로 Supabase 사용
- [x] API Key를 `.env`에 저장하고 `.gitignore`에 `.env` 포함
- [x] API Key가 들어간 코드를 GitHub에 올리지 않음

### 보너스 과제 (선택)
- [x] 전역 상태: 알림과 로그인한 사용자를 Context로 관리 (`useToast.jsx`, `useAuth.jsx`)
- [x] 성능 최적화: `showToast`에 `useCallback` 적용. 알림이 뜨고 사라질 때 알림을 쓰는 페이지까지 다시 그리지 않음. `AuthProvider`에는 `useMemo` 적용
- [x] 인증: Supabase Auth 로그인과 보호 라우트 ([로그인과 보호 라우트](#로그인과-보호-라우트))

## 평가 보완 내역

평가를 받을 때마다 의견을 README에 반영했습니다.

| 항목 | 1차에 보완한 내용 | 2차에 보완한 내용 | 바로 가기 |
| --- | --- | --- | --- |
| #1 | 주소 7개의 화면 캡처 | 주소별 화면 예시와 보호 라우트 이동을 한 줄씩 추가 | [페이지](#페이지) |
| #2 | 등록/수정/삭제 결과와 삭제 확인 창 캡처 | CRUD 순서를 표 하나로 정리 | [배포 사이트 동작 확인](#배포-사이트-동작-확인) |
| #3 | 로딩/에러/빈/성공 화면 비교 캡처 | 화면별로 쓰는 상태를 표 하나로 정리 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #4 | 에러 문구, 저장 중, 저장 실패 캡처 | 실패한 뒤 다시 시도하는 순서를 추가 | [입력 폼의 상태 비교](#입력-폼의-상태-비교) |
| #5 | 배포 사이트의 CRUD 확인 캡처 | 확인한 날짜, 시간, 환경을 표로 추가 | [배포 사이트 동작 확인](#배포-사이트-동작-확인) |
| #6 | 훅 분리의 장단점 | 훅의 입력값과 반환값을 비교 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #7 | 폴더별 전체 파일 | 폴더마다 대표 파일을 따로 정리 | [폴더 구조](#폴더-구조) |
| #8 | 컴포넌트별로 쓰는 곳 | 역할별로 나눈 기준을 한 줄씩 추가 | [컴포넌트가 왜 필요한가](#컴포넌트가-왜-필요한가) |
| #9 | 페이지별 상태 컴포넌트 | 로그인과 보호 라우트의 사용 사례를 추가 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #10 | 훅을 부르는 코드와 파일 | 페이지와 훅의 책임을 한 문장씩 짝지음 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #11 | `subject` 위치의 대안 비교 | 함께 쓰는 범위를 기준으로 state 위치를 정리 | [props와 state의 차이](#props와-state의-차이) |
| #12 | 의존성 배열별 차이 | 배열이 없을 때의 위험과 재실행 조건을 추가 | [useEffect는 언제 실행되나](#useeffect는-언제-실행되나) |
| #13 | 성공했을 때의 화면 전환 | 상태와 화면을 1:1로 정리하고 순서를 한 줄로 줄임 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #14 | 상태를 바꾸는 파일 위치 | 상태와 화면의 전/후를 한 줄씩 정리 | [데이터 흐름](#데이터-흐름) |
| #15 | 과목 고르기와 삭제 예시 | 세 기능을 같은 단계로 맞춘 표로 정리 | [기능 하나가 동작하는 순서 (새 기록 저장)](#기능-하나가-동작하는-순서-새-기록-저장) |
| #16 | 고른 이유와 겪은 사례 2가지 | 이유와 어려움을 한 단락씩 나누고 결과를 요약 | [실제로 겪은 어려움](#실제로-겪은-어려움) |

## 참고

- 기록은 누구나 볼 수 있으므로 개인정보는 저장하지 않습니다.
- 회원가입 화면은 없습니다. 로그인한 사람은 모든 기록을 고치고 지울 수 있습니다.

---

## 공부 노트

이 프로젝트를 만들면서 **같이 배운 내용**을 비전공자 눈높이로 정리한 노트입니다.
미션 1-1에서 배운 HTML, CSS, JavaScript 위에 React가 무엇을 더해 주는지 이어서 볼 수 있어요.

> 💡 **공부 팁**: 코드를 조금 바꿔 보고 `Ctrl + Z`로 되돌려 보세요. `npm run dev`가 켜져 있으면 저장하자마자 화면이 바뀌어요. 각 항목의 🧪 **직접 해보기**가 그 연습이에요.

### 공부 노트 목차

**1부. React로 화면 만들기**

1. [전체 그림](#1-전체-그림)
2. [React와 JSX](#2-react와-jsx)
3. [컴포넌트와 props](#3-컴포넌트와-props)
4. [라우팅](#4-라우팅)

**2부. 화면 움직이기**

5. [state와 렌더링](#5-state와-렌더링)
6. [useEffect와 데이터 요청](#6-useeffect와-데이터-요청)
7. [커스텀 훅](#7-커스텀-훅)
8. [폼 다루기](#8-폼-다루기)
9. [전역 상태와 Context](#9-전역-상태와-context)

**3부. 저장하고 올리기**

10. [Supabase와 CRUD](#10-supabase와-crud)
11. [환경변수와 보안](#11-환경변수와-보안)
12. [GitHub와 Vercel 배포](#12-github와-vercel-배포)
13. [겪은 문제와 해결](#13-겪은-문제와-해결)
14. [과제 목표 설명 연습](#14-과제-목표-설명-연습)
15. [동료평가 발표 대본](#15-동료평가-발표-대본)

---

### 1. 전체 그림

도서관에 비유하면 이렇습니다.

| 도구 | 비유 | 하는 일 |
|---|---|---|
| **React** | 안내 데스크 | 화면을 보여주고 버튼에 반응해요 |
| **Supabase** | 책 창고 | 기록을 인터넷에 저장해요 |
| **`.env`** | 창고 주소와 출입증 메모 | 앱이 창고를 찾아가게 해요 |
| **GitHub** | 코드 사물함 | 코드를 보관하고 공유해요 |
| **Vercel** | 문을 연 가게 | 누구나 사이트에 들어오게 해요 |

기록 목록을 열면 **React가 부탁 → Supabase가 기록을 보냄 → React가 카드로 그림** 순서로 움직여요.

---

### 2. React와 JSX

미션 1-1에서는 상태를 바꾼 뒤 화면을 고치는 코드도 직접 썼어요. React에서는 **"상태가 이럴 때 화면은 이렇다"** 만 적으면, 바뀐 부분을 React가 알아서 고쳐요.

| 미션 1-1 (JavaScript) | 이번 미션 (React) |
|---|---|
| `querySelector`로 요소를 찾아 고침 | 상태만 바꾸면 화면이 따라 바뀜 |
| `addEventListener('click', ...)` | `onClick={...}` |
| `render` 함수를 직접 부름 | React가 다시 그려 줌 |

JavaScript 안에 HTML처럼 쓰는 문법을 **JSX**라고 해요.

```jsx
<h1>{log.title}</h1>
```

중괄호 `{ }` 안에는 JavaScript 값이 들어가요. HTML의 `class`는 JSX에서 `className`으로 써요.

🧪 **직접 해보기**: `HomePage.jsx`의 `<h1>` 글자를 바꾸고 저장해 보세요.

---

### 3. 컴포넌트와 props

**컴포넌트**는 화면을 만드는 레고 블록이에요. **props**는 블록에 건네주는 주문서예요. 같은 블록도 주문서가 다르면 다르게 보여요.

```jsx
<Button>저장하기</Button>
<Button variant="danger">삭제하기</Button>
```

둘 다 `Button`이지만 `variant`가 달라서 색이 달라요.

목록은 `map`으로 데이터 하나를 카드 하나로 바꿔요.

```jsx
{logs.map((log) => (
  <li key={log.id}>
    <LogCard log={log} />
  </li>
))}
```

`key`는 React가 각 항목을 구분하는 **이름표**예요. 겹치면 안 돼서 기록마다 다른 `id`를 써요.

🧪 **직접 해보기**: `LogDetailPage.jsx`의 `variant="danger"`를 지우면 삭제 버튼이 초록색이 돼요.

---

### 4. 라우팅

**라우팅**은 주소에 맞는 페이지를 보여주는 일이에요. `App.jsx`가 안내판 역할을 해요.

```jsx
<Route path="/logs/:id" element={<LogDetailPage />} />
```

- `:id`는 **빈칸**이에요. `/logs/1`, `/logs/2`가 모두 이 페이지로 와요. 값은 `useParams()`로 읽어요.
- `path="*"`는 어디에도 해당하지 않는 주소예요. "페이지를 찾을 수 없습니다"가 나와요.
- `Layout`의 `<Outlet />` 자리에 현재 페이지가 들어와서 헤더는 그대로 있어요.

**`<a>` 대신 `<Link>`를 쓰는 이유**: `<a>`는 페이지 전체를 새로 불러와 state가 사라져요. `<Link>`는 필요한 부분만 바꿔요. 이렇게 한 페이지 안에서 화면만 바뀌는 사이트를 **SPA**라고 해요.

**화면이 스르륵 나타나는 이유**: `Layout`이 현재 주소를 `key`로 써요. 주소가 바뀌면 React가 내용을 새로 그리고, 그때마다 CSS 애니메이션(`appear`)이 다시 시작돼요. 컴퓨터에서 "움직임 줄이기"를 켠 사람에게는 효과를 보여주지 않아요.

🧪 **직접 해보기**: 주소 끝에 `/abc`를 붙여 보세요. `index.css`의 `0.4s`를 `2s`로 바꾸면 아주 천천히 나타나요.

---

### 5. state와 렌더링

**state**는 컴포넌트가 기억하는 값이에요.

```jsx
const [subject, setSubject] = useState('')
```

- `subject`: 지금 값
- `setSubject`: 값을 바꾸는 함수. 이 함수로 바꿔야 React가 알아채고 화면을 다시 그려요.
- `useState('')`: 처음 값

과목을 고르면 이렇게 이어져요.

**과목 선택(이벤트) → `setSubject('영어')`(상태 변경) → 영어 기록만 보임(렌더링)**

걸러진 목록(`visibleLogs`)은 state로 만들지 않았어요. `logs`와 `subject`로 **계산할 수 있는 값**이라서, 따로 저장하면 서로 어긋날 수 있거든요.

🧪 **직접 해보기**: `LogListPage.jsx`의 `useState('')`를 `useState('React')`로 바꾸면 처음부터 React 기록만 보여요. (React 과목 기록이 있어야 해요.)

---

### 6. useEffect와 데이터 요청

화면을 그리는 일 말고 **바깥과 주고받는 일**(데이터 요청, 타이머)은 `useEffect`에 넣어요.

```jsx
useEffect(() => {
  // 할 일
}, [id])
```

맨 끝 대괄호를 **의존성 배열**이라고 해요. "이 값이 바뀌면 다시 해 줘"라는 뜻이에요.

| 쓰는 법 | 실행되는 때 |
|---|---|
| `[]` | 화면이 처음 나타날 때 |
| `[id]` | 처음, 그리고 `id`가 바뀔 때 |
| 배열 없음 | 화면이 그려질 때마다 |

데이터를 요청하는 `useEffect`에 배열을 빼면 **요청 → 상태 변경 → 다시 그림 → 또 요청**이 끝없이 반복될 수 있어요.

`return () => { ignore = true }`는 **뒷정리**예요. 화면을 떠난 뒤 늦게 온 응답을 무시해요.

> 개발할 때는 `StrictMode`가 문제를 찾으려고 일부러 두 번 실행해요. 요청이 두 번 보여도 고장이 아니에요.

---

### 7. 커스텀 훅

`use`로 시작하는 React 함수를 **훅**이라고 해요. 직접 만든 훅이 **커스텀 훅**이에요.

```jsx
const { logs, loading, error, reload } = useLogs()
```

페이지는 "기록 주세요"라고만 하고, 어떻게 가져오는지는 `useLogs`가 맡아요. 음식을 주문하는 손님과 요리하는 주방을 나눈 것과 같아요.

| 훅 | 하는 일 |
|---|---|
| `useLogs` | 기록 목록 가져오기 |
| `useLogDetail` | 기록 하나 가져오기 |
| `useToast` | 알림 띄우기 |

---

### 8. 폼 다루기

입력칸의 글자를 state가 관리하는 방식을 **제어 컴포넌트(controlled input)** 라고 해요.

```jsx
<Input value={values.title} onChange={handleChange} />
```

글자를 치면 `onChange`가 state를 바꾸고, 바뀐 state가 다시 입력칸에 보여요.

저장하기를 누르면 이 순서로 움직여요.

1. `preventDefault()`로 페이지가 새로고침되는 것을 막아요.
2. `validateLog`가 빈칸과 시간(1~1440분)을 검사해요. 문제가 있으면 여기서 멈춰요.
3. 버튼을 "저장 중..."으로 바꾸고 못 누르게 해요. 두 번 저장되는 것을 막아요.
4. 성공하면 상세 화면으로 이동하고, 실패하면 에러 문구를 보여줘요. 쓴 글은 그대로 남아요.

🧪 **직접 해보기**: 빈칸으로 저장한 다음 과목 칸에 한 글자만 써 보세요. 그 칸의 빨간 글씨만 사라져요.

---

### 9. 전역 상태와 Context

props는 부모에서 자식으로 한 칸씩 전달돼요. 여러 페이지가 함께 쓰는 값은 전달하기 번거로워서 **Context**를 써요. 어느 교실에서나 들리는 **교내 방송**과 같아요.

```jsx
const showToast = useToast()
showToast('저장했어요.')
```

`ToastProvider`가 앱 전체를 감싸고 있어서 어느 페이지에서든 이렇게 알림을 띄울 수 있어요. 알림은 `setTimeout`으로 3초 뒤에 지워요.

#### 로그인한 사용자도 전역 상태예요

메뉴, 상세 화면, 보호 라우트가 모두 "지금 누가 로그인했지?"를 알아야 해요. 그래서 `AuthProvider`가 `user`를 기억하고 `useAuth()`로 꺼내 써요.

도서관으로 치면 **로그인은 회원증 확인**, **보호 라우트는 회원 전용 방**이에요. 회원증 없이 방에 들어가려고 하면 `ProtectedRoute`가 로그인 화면으로 안내하고, 로그인하면 가려던 방으로 다시 보내줘요.

🧪 **직접 해보기**: 로그아웃하고 새 기록을 눌러 보세요. 로그인하면 새 기록 화면으로 바로 가요.

#### 무엇을 Context에 넣을까?

모든 값을 Context에 넣지는 않았어요. 고른 과목처럼 한 페이지만 쓰는 값은 그 페이지의 state로 충분해요.

---

### 10. Supabase와 CRUD

데이터베이스의 표는 엑셀 표와 비슷해요. **열**은 과목, 제목 같은 항목이고 **행**은 기록 하나예요.

| CRUD | 뜻 | 이 앱의 함수 | Supabase 명령 |
|---|---|---|---|
| **C**reate | 쓰기 | `createLog` | `insert` |
| **R**ead | 보기 | `fetchLogs`, `fetchLog` | `select` |
| **U**pdate | 고치기 | `updateLog` | `update` |
| **D**elete | 지우기 | `deleteLog` | `delete` |

- 고치거나 지울 때는 `.eq('id', id)`로 **어떤 기록인지** 꼭 정해요.
- Supabase는 실패해도 오류를 던지지 않고 `error`에 담아 줘요. 그래서 `if (error) throw error`로 직접 던져야 화면에서 실패를 알 수 있어요.

🧪 **직접 해보기**: 앱에서 글을 저장하고 Supabase의 **Table Editor**를 열어 보세요. 방금 쓴 글이 표에 들어 있어요.

---

### 11. 환경변수와 보안

**환경변수**는 코드 밖에 따로 적어 두는 설정값이에요. 이 앱은 Supabase 주소와 키를 `.env`에 적어요.

- `.gitignore`에 `.env`를 적어서 GitHub에 올라가지 않게 했어요.
- `.env.example`은 어떤 값이 필요한지 알려주는 **빈 양식**이라 올려도 돼요.
- Vite에서는 이름이 `VITE_`로 시작해야 앱에서 읽을 수 있어요. 이 값은 완성된 사이트에 들어가므로 **비밀 값은 넣으면 안 돼요.**

| 키 | 넣어도 되나요? |
|---|---|
| Publishable key (`sb_publishable_`) | 됩니다. 브라우저에서 쓰라고 만든 공개용 키예요 |
| Secret key (`sb_secret_`) | **안 됩니다.** 모든 데이터를 마음대로 다룰 수 있는 키예요 |

**RLS**는 표마다 누가 읽고 쓸 수 있는지 정하는 규칙이에요. 이 앱은 **보기는 누구나**, **쓰기/고치기/지우기는 로그인한 사람만** 되게 했어요. 여러 명이 쓰는 실제 서비스라면 자기 글만 고치게 하는 규칙도 필요해요.

---

### 12. GitHub와 Vercel 배포

```bash
git add .                  # 짐 싸기
git commit -m "바꾼 내용"    # 이름표 붙이기
git push                   # 사물함에 넣기
```

Vercel은 GitHub와 연결되어 있어서, **push하면 사이트도 자동으로 새로 만들어져요.**

- **환경변수는 따로 등록해요.** `.env`는 GitHub에 없으니 Vercel이 알 수 없어요. 나중에 값을 바꾸면 다시 배포해야 적용돼요.
- **`vercel.json`이 필요한 이유**: SPA에는 실제로 `/logs`라는 파일이 없어요. 그래서 이 주소에서 새로고침하면 404가 날 수 있어요. `vercel.json`은 어떤 주소로 와도 `index.html`을 보내 주게 해요. 그다음은 React Router가 맞는 페이지를 보여줘요.

---

### 13. 겪은 문제와 해결

| 겪은 문제 | 원인 | 해결 |
|---|---|---|
| SQL Editor에 `supabase/schema.sql`이라고 적음 | 파일 **이름**을 넣었음 | 파일을 열어 **안의 내용**을 붙여넣기 |
| 연결에 필요한 주소와 키를 못 찾아 프로젝트를 다시 만듦 | 설정 메뉴 안쪽에 있음 | 주소는 `https://프로젝트ID.supabase.co`, 키는 **Settings → API Keys** |
| Vercel에서 Import 버튼이 "수입"으로 보임 | 브라우저 자동 번역 | 번역을 끄고 원본 보기 |
| Vercel 미리보기 글자가 네모(□)로 보임 | 미리보기에 한글 글꼴이 없음 | 고장 아님. 실제 사이트는 정상 |
| `git push`에서 `Invalid username or token` | GitHub에서 로그인 권한을 취소(Revoke)했음 | 다시 `git push` → 로그인 → **Authorize** |
| 자격 증명 관리자가 안 열림 | 공용 컴퓨터라 관리자가 막아 둠 | GitHub의 **Settings → Applications**에서 Git Credential Manager를 **Revoke** |

---

### 14. 과제 목표 설명 연습

#### 꼭 말할 수 있어야 하는 3가지

1. **버튼을 누르면 왜 화면이 바뀌나요?**
   → 앱이 기억하는 값(state)이 바뀌면 React가 화면을 다시 그려요.
2. **컴포넌트를 왜 나눴나요?**
   → 레고 블록처럼 여러 화면에서 다시 쓰려고요.
3. **왜 Supabase를 골랐나요?**
   → 이미 있는 GitHub 계정으로 바로 시작할 수 있어서요.

#### 자세히 설명하기

아래 질문에 먼저 소리 내어 답해 보고, 그다음 예시 답과 비교해 보세요.

<details>
<summary><b>Q1. 컴포넌트가 왜 필요하고, 어떤 기준으로 나눴나요?</b></summary>

같은 화면 조각을 여러 번 만들지 않고 다시 쓰기 위해서예요. 고칠 때도 한 곳만 고치면 돼요. 주소마다 하나씩 있는 화면은 `pages`에, 다시 쓰거나 역할이 분명한 조각은 `components`에 두었어요. 예를 들어 `LogForm` 하나를 등록과 수정 화면이 함께 써요.

📍 내 코드: `src/pages`, `src/components`
</details>

<details>
<summary><b>Q2. props와 state는 어떻게 다르고, 상태를 어디에 두었나요?</b></summary>

state는 컴포넌트가 기억하고 바꾸는 값이고, props는 부모에게 받아서 읽기만 하는 값이에요. 고른 과목은 `LogListPage`의 state예요. 과목 상자와 목록이 모두 이 값과 관련 있어서 둘의 부모에 두었어요. 값은 props로 내려가고, 선택한 결과는 `onChange` 함수로 올라와요.

📍 내 코드: `LogListPage.jsx`, `SubjectFilter.jsx`
</details>

<details>
<summary><b>Q3. useEffect는 언제 실행되고, 데이터 요청과 어떤 관계인가요?</b></summary>

화면이 그려진 뒤에 실행되고, 의존성 배열의 값이 바뀌면 다시 실행돼요. 데이터 요청은 화면 그리기와 별개인 바깥 작업이라 여기에 넣었어요. 상세 화면은 `[id, reloadCount]`라서 다른 기록으로 가거나 다시 시도를 누르면 새로 요청해요.

📍 내 코드: `useLogs.js`, `useLogDetail.js`
</details>

<details>
<summary><b>Q4. 로딩, 성공, 실패, 빈 상태를 어떻게 표현했나요?</b></summary>

훅이 `loading`, `error`, 데이터를 돌려주면 페이지가 `if`로 하나를 골라요. 로딩이면 `Loading`, 실패면 `ErrorState`, 데이터가 없으면 `EmptyState`, 있으면 목록을 보여줘요. 목록, 상세, 수정 화면이 같은 컴포넌트를 써서 모양이 똑같아요.

📍 내 코드: `LogListPage.jsx`, `LogDetailPage.jsx`, `LogEditPage.jsx`
</details>

<details>
<summary><b>Q5. 기능 하나가 라우팅부터 렌더링까지 어떻게 연결되나요?</b></summary>

새 기록 저장으로 설명하면, `/logs/new` 주소로 가면(라우팅) `LogNewPage`가 `LogForm`을 보여줘요(컴포넌트). 글자를 치면 `values`에 저장되고(상태), 저장하기를 누르면 검사하고 Supabase로 보내요(이벤트). 성공하면 알림이 뜨고 상세 화면이 나와요(렌더링).

📍 내 코드: `App.jsx` → `LogNewPage.jsx` → `LogForm.jsx` → `logsApi.js`
</details>

<details>
<summary><b>Q6. 로그인하지 않은 사람은 어떻게 막았나요?</b></summary>

두 겹으로 막았어요. 화면에서는 `ProtectedRoute`가 `user`가 없으면 로그인 화면으로 보내요. 데이터베이스에서는 RLS 규칙이 로그인하지 않은 사람의 등록/수정/삭제를 거절해요. 화면만 막으면 데이터베이스에 직접 요청하는 것은 못 막기 때문이에요.

📍 내 코드: `ProtectedRoute.jsx`, `useAuth.jsx`, `supabase/schema.sql`
</details>

---

### 15. 동료평가 발표 대본

평가할 때 이 부분을 열어 두고 위에서부터 따라가면 돼요. **화면을 먼저 보여주고, 그다음 코드를 보여주는 순서**예요. 전체는 5분쯤 걸려요.

#### 시작하기 전에 확인하기

- [배포 사이트](https://study-log-three-nu.vercel.app)에 기록이 나오는지 (안 나오면 Supabase 프로젝트가 쉬고 있는지 확인)
- 로그인할 계정과 비밀번호를 알고 있는지
- 사이트에서 **로그아웃한 상태**인지 (보호 라우트를 보여주기 위해)
- VS Code에 `App.jsx`, `LogListPage.jsx`, `useLogs.js`, `LogForm.jsx`를 열어 두었는지

#### 1단계. 소개하기 (30초)

> "공부한 과목, 내용, 시간을 기록하는 **공부 기록장**입니다. React로 화면을 만들고 Supabase에 데이터를 저장했습니다. 기록을 쓰고, 보고, 고치고, 지울 수 있습니다."

#### 2단계. 사이트 보여주기 (2분)

| 순서 | 할 일 | 이렇게 말해요 | 확인되는 조건 |
|---|---|---|---|
| 1 | 홈 → 기록 목록 클릭 | "새로고침 없이 아래 내용만 바뀝니다. 이런 사이트를 SPA라고 합니다." | 라우팅 |
| 2 | 과목에서 하나 선택 | "고른 과목이 state에 저장되고, 목록이 다시 그려집니다." | 상태 → 렌더링 |
| 3 | 카드 제목 클릭 | "주소의 번호로 기록 하나를 불러옵니다. 로그인하지 않아서 수정 버튼이 없습니다." | 상세 조회 |
| 4 | 새 기록 클릭 | "로그인한 사람만 들어갈 수 있어서 로그인 화면으로 보냅니다." | 보호 라우트 |
| 5 | 로그인 | "로그인하면 가려던 새 기록 화면으로 돌아옵니다." | 인증 |
| 6 | 빈칸으로 저장하기 | "빈칸이 있으면 저장하지 않고 칸마다 알려줍니다." | 폼 검증 |
| 7 | 글을 쓰고 저장하기 | "저장하는 동안 버튼이 눌리지 않고, 끝나면 알림이 나옵니다." | 등록, 제출 중 표시 |
| 8 | 수정하기 → 수정 완료 | "등록할 때와 같은 폼을 다시 썼습니다." | 수정, 컴포넌트 재사용 |
| 9 | 삭제하기 → 확인 | "한 번 더 물어보고, 지운 뒤 목록을 새로 불러옵니다." | 삭제 |
| 10 | 주소 끝에 `/abc` 입력 | "없는 주소는 안내 화면이 나옵니다." | Not Found |

#### 3단계. 코드 보여주기 (2분)

| 열 파일 | 가리킬 곳 | 이렇게 말해요 |
|---|---|---|
| `src/App.jsx` | `<Route>` 목록 | "주소와 페이지를 짝지은 표입니다. 새 기록과 수정은 `ProtectedRoute`로 감쌌습니다." |
| `src/pages/LogListPage.jsx` | `useLogs()`와 `if`문 | "훅에서 받은 상태를 보고 로딩, 에러, 빈 화면, 목록 중 하나를 고릅니다." |
| `src/hooks/useLogs.js` | `useEffect` | "화면이 나타나면 데이터를 요청합니다. 다시 시도를 누르면 `reloadCount`가 바뀌어 다시 실행됩니다." |
| `src/components/LogForm.jsx` | `handleSubmit` | "검사하고, 저장 중으로 바꾸고, 실패하면 안내 문구를 보여줍니다." |

#### 4단계. 마무리하기 (30초)

> "가장 어려웠던 것은 Supabase에 처음 연결하는 일이었습니다. 주소와 키를 찾지 못해 프로젝트를 다시 만들기도 했습니다. 이 과정에서 화면과 데이터베이스가 어떻게 연결되는지 알게 됐습니다."

#### 자주 나오는 질문

14번의 질문에 더해 이런 것도 물어볼 수 있어요. 먼저 답해 보고 눌러서 확인하세요.

<details>
<summary><b>페이지를 이동할 때 왜 <code>&lt;a&gt;</code> 대신 <code>&lt;Link&gt;</code>를 썼나요?</b></summary>

`<a>`를 쓰면 페이지 전체를 새로 불러와서 앱이 기억하던 값이 사라져요. `<Link>`는 주소만 바꾸고 필요한 부분만 다시 그려요.

📍 내 코드: `Header.jsx`, `LogCard.jsx`
</details>

<details>
<summary><b>목록을 그릴 때 <code>key</code>는 왜 필요한가요?</b></summary>

React가 각 카드를 구분하는 이름표예요. 이름표가 있어야 카드가 추가되거나 사라졌을 때 어느 것이 바뀌었는지 알 수 있어요. 기록마다 다른 `id`를 썼어요.

📍 내 코드: `LogList.jsx`
</details>

<details>
<summary><b>걸러진 목록은 왜 state로 만들지 않았나요?</b></summary>

전체 기록과 고른 과목만 있으면 계산할 수 있기 때문이에요. 따로 저장하면 기록이 바뀔 때 둘이 어긋날 수 있어요.

📍 내 코드: `LogListPage.jsx`의 `visibleLogs`
</details>

<details>
<summary><b><code>preventDefault()</code>는 왜 썼나요?</b></summary>

폼을 제출하면 브라우저가 원래 페이지를 새로고침해요. 그러면 입력한 내용이 사라져서, 그 동작을 막고 직접 저장했어요.

📍 내 코드: `LogForm.jsx`, `LoginForm.jsx`
</details>

<details>
<summary><b>저장 버튼을 여러 번 누르면 어떻게 되나요?</b></summary>

저장하는 동안 버튼이 눌리지 않아서 같은 글이 두 번 저장되지 않아요. `submitting`이 `true`이면 버튼을 비활성화해요.

📍 내 코드: `LogForm.jsx`, `Button.jsx`
</details>

<details>
<summary><b>인터넷이 끊기면 어떻게 되나요?</b></summary>

목록에서는 "요청에 실패했습니다. 다시 시도하세요."와 다시 시도 버튼이 나와요. 글을 저장하다 실패하면 안내 문구가 나오고 쓴 글은 그대로 남아요.

📍 내 코드: `ErrorState.jsx`, `LogForm.jsx`
</details>

<details>
<summary><b>없는 기록 주소로 들어가면요?</b></summary>

`/logs/99999`처럼 없는 번호면 "기록을 찾을 수 없습니다."가 나와요. `/abc`처럼 아예 없는 주소면 Not Found 페이지가 나와요.

📍 내 코드: `LogDetailPage.jsx`, `NotFoundPage.jsx`
</details>

<details>
<summary><b>훅에 있는 <code>ignore</code>는 뭔가요?</b></summary>

화면을 떠난 뒤 늦게 도착한 응답을 무시하는 표시예요. 없으면 이전 기록의 응답이 나중에 도착해서 지금 화면을 덮어쓸 수 있어요.

📍 내 코드: `useLogs.js`, `useLogDetail.js`
</details>

<details>
<summary><b>새로고침해도 왜 로그인이 유지되나요?</b></summary>

Supabase가 로그인 정보를 브라우저에 저장해 두기 때문이에요. 앱이 켜지면 그 정보를 확인하고, 확인하는 동안은 로딩 화면을 보여줘요.

📍 내 코드: `useAuth.jsx`, `ProtectedRoute.jsx`
</details>

<details>
<summary><b>Supabase 키가 사이트에 들어가는데 위험하지 않나요?</b></summary>

공개용 키(Publishable key)라서 괜찮아요. 이 키만으로는 기록을 볼 수만 있고, 쓰거나 지우려면 로그인해야 해요. 데이터베이스의 RLS 규칙으로 막았어요. 비밀 키는 쓰지 않았어요.

📍 내 코드: `supabase/schema.sql`
</details>

<details>
<summary><b>성능 최적화는 어디에 했나요?</b></summary>

알림을 띄우는 함수에 `useCallback`, 로그인 정보에 `useMemo`를 썼어요. 값이 그대로면 같은 것을 다시 써서, 그 값을 쓰는 화면이 괜히 다시 그려지지 않아요.

📍 내 코드: `useToast.jsx`, `useAuth.jsx`
</details>

<details>
<summary><b><code>vercel.json</code>은 왜 있나요?</b></summary>

SPA에는 `/logs`라는 파일이 실제로 없어서, 이 주소에서 새로고침하면 404가 날 수 있어요. 어떤 주소로 와도 `index.html`을 보내 주게 했어요.

📍 내 코드: `vercel.json`
</details>

<details>
<summary><b>아쉬운 점이나 더 하고 싶은 것은요?</b></summary>

지금은 로그인한 사람이면 모든 기록을 고칠 수 있어요. 여러 명이 쓰려면 자기 글만 고치게 하고 회원가입도 만들어야 해요. 기록이 많아지면 나눠서 불러오는 기능도 필요해요.

📍 내 코드: `supabase/schema.sql`, `logsApi.js`
</details>

#### 답이 바로 떠오르지 않을 때

- **코드를 같이 열어요.** "그 부분은 이 파일에 있습니다. 같이 보면서 설명하겠습니다."
- **순서대로 말해요.** "버튼을 누르면 → 상태가 바뀌고 → 화면이 다시 그려집니다." 대부분의 질문은 이 순서로 답할 수 있어요.
- **모르면 솔직하게 말해요.** "그 부분은 아직 잘 모르겠습니다. 찾아보고 말씀드리겠습니다."

#### 쉬운 말로 바꾸는 표

| 어려운 말 | 쉬운 말 |
|---|---|
| SPA | 새로고침 없이 내용만 바뀌는 사이트 |
| 라우팅 | 주소에 맞는 화면을 보여주는 일 |
| 컴포넌트 | 다시 쓰는 화면 조각, 레고 블록 |
| state | 컴포넌트가 기억하는 값 |
| props | 부모가 자식에게 건네주는 값 |
| 렌더링 | 화면을 그리는 일 |
| 훅 | `use`로 시작하는 React의 기능 함수 |
| 비동기 | 기다리는 동안 다른 일을 할 수 있는 방식 |
| CRUD | 쓰기, 보기, 고치기, 지우기 |
| 보호 라우트 | 로그인한 사람만 들어가는 페이지 |
| RLS | 데이터베이스가 누가 읽고 쓸 수 있는지 정한 규칙 |
| 배포 | 누구나 볼 수 있게 인터넷에 올리는 일 |
