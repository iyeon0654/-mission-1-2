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

2026년 12월 28일에 배포 주소(https://study-log-three-nu.vercel.app)에서 직접 확인한 화면입니다. 모두 Supabase에 저장된 실제 데이터로 동작합니다.

> 로그인 기능을 넣기 전에 찍은 화면이라 메뉴에 로그인이 보이지 않습니다. 지금은 로그인한 뒤에 등록/수정/삭제할 수 있고, 동작은 같습니다.

| 확인한 기능 | 한 일 | 결과 |
| --- | --- | --- |
| 목록 조회 | `/logs`에 접속 | 저장된 기록 3개가 카드로 나옴 |
| 등록 | "연습 글"을 쓰고 저장하기 | "저장했어요." 알림이 나오고 상세 화면(`/logs/6`)으로 이동 |
| 상세 조회 | 등록한 기록 보기 | 주소의 `id`에 맞는 기록이 나옴 |
| 수정 | 제목을 "연습 글 (수정함)"으로 바꾸고 수정 완료 | "수정했어요." 알림과 바뀐 제목이 나옴 |
| 삭제 | 삭제하기를 누르고 확인 | "삭제했어요." 알림이 나오고 목록에서 사라짐 |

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

삭제하기를 누르면 먼저 "이 기록을 삭제할까요? 되돌릴 수 없습니다."라고 묻습니다. 확인을 눌러야 지워지고, 지운 뒤 목록으로 이동하면서 목록을 새로 불러옵니다.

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

| 주소 | 화면 | 로그인 |
| --- | --- | --- |
| `/` | 홈 | 필요 없음 |
| `/login` | 로그인 | 필요 없음 |
| `/logs` | 기록 목록 | 필요 없음 |
| `/logs/:id` | 기록 상세 | 보기는 필요 없음, 삭제는 필요 |
| `/logs/new` | 새 기록 | **필요 (보호 라우트)** |
| `/logs/:id/edit` | 기록 수정 | **필요 (보호 라우트)** |
| 그 외 | Not Found | 필요 없음 |

## 폴더 구조

```
src
├─ App.jsx                 주소와 페이지를 짝지은 표
├─ main.jsx                앱의 시작점
├─ index.css               전체 스타일
├─ pages                   주소마다 하나씩 있는 화면
│  ├─ HomePage.jsx
│  ├─ LoginPage.jsx
│  ├─ LogListPage.jsx
│  ├─ LogNewPage.jsx
│  ├─ LogDetailPage.jsx
│  ├─ LogEditPage.jsx
│  └─ NotFoundPage.jsx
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

| 이벤트 | 상태를 바꾸는 곳 | 바뀌는 상태 | 화면이 바뀌는 곳 |
| --- | --- | --- | --- |
| 과목 선택 | `SubjectFilter.jsx`의 `onChange` → `LogListPage.jsx`의 `setSubject` | `subject` | `LogListPage.jsx`의 `visibleLogs`가 달라져 `LogList`가 걸러진다 |
| 글자 입력 | `LogForm.jsx`의 `handleChange` | `values`, `errors` | `Input.jsx`에 글자가 보이고 그 칸의 에러 문구가 사라진다 |
| 저장하기 클릭 | `LogForm.jsx`의 `handleSubmit` | `submitting` | `Button.jsx`가 흐려지고 "저장 중..."이 된다 |
| 저장 성공 | `LogNewPage.jsx`의 `showToast` → `useToast.jsx`의 `setToast` | `toast` | `Toast.jsx`에 "저장했어요."가 나타난다 |
| 다시 시도 클릭 | `useLogs.js`의 `reload` | `reloadCount`, `loading` | `LogListPage.jsx`가 `Loading`을 거쳐 목록을 보여준다 |
| 로그인 성공 | `useAuth.jsx`의 `setUser` | `user` | `Header.jsx`에 로그아웃이 나오고, 가려던 페이지로 이동한다 |

## Supabase를 고른 이유와 연동하면서 겪은 어려움

### 고른 이유

미션에서는 Supabase와 Firebase 중 하나를 골라야 했습니다. **이미 쓰던 GitHub 계정으로 바로 시작할 수 있어서** Supabase를 골랐습니다. 코드도 GitHub에 올리기 때문에 계정을 하나로 쓸 수 있었습니다.

### 실제로 겪은 어려움

**사례 1. SQL Editor에 파일 이름을 넣었다**

- 상황: 표를 만들려고 SQL Editor에 `supabase/schema.sql`이라고 적었습니다.
- 원인: SQL Editor는 파일을 찾아 실행하는 곳이 아니라, SQL 문장을 직접 실행하는 곳이었습니다.
- 해결: 파일 안의 `create table ...` 내용을 전부 붙여넣고 실행했습니다. "Success. No rows returned"가 나왔습니다.
- 배운 점: 표를 만드는 명령은 보여줄 행이 없어서 "No rows"가 나와도 성공입니다.

**사례 2. 연결할 주소와 키를 찾지 못해 프로젝트를 다시 만들었다**

- 상황: 표를 만든 뒤 앱에 넣을 주소와 키가 어디 있는지 찾지 못했습니다. 결국 프로젝트를 지우고 처음부터 다시 만들었습니다.
- 원인: 앱을 연결하려면 프로젝트 주소와 Publishable key 두 가지가 필요하다는 것과 그 위치를 몰랐습니다.
- 해결: 관리 화면 주소의 `project/` 뒤에 있는 ID로 `https://프로젝트ID.supabase.co`를 만들고, 키는 **Settings → API Keys**에서 복사했습니다. 기록 목록 화면에서 예시 기록 2개를 불러와 연결을 확인했습니다.
- 배운 점: SQL을 `supabase/schema.sql`에 저장해 두어서 프로젝트를 새로 만들어도 같은 표를 바로 만들 수 있었습니다.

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

**왜 그 위치에 두었나**: 다른 위치와 비교해 보면 이렇습니다.

| `subject`를 둘 수 있는 곳 | 결과 |
| --- | --- |
| `SubjectFilter` 안 | 과목 상자만 값을 알고 목록은 몰라서 걸러낼 수 없다 |
| `LogList` 안 | 목록은 걸러지지만 과목 상자가 현재 값을 알 수 없다 |
| **`LogListPage` (선택)** | 둘의 가장 가까운 부모라서 양쪽에 모두 전달할 수 있다 |
| Context (전역) | 동작은 하지만 다른 페이지는 쓰지 않는 값이라 필요 이상으로 넓다 |

같은 기준으로 입력값(`values`)은 폼만 쓰므로 `LogForm`에, 알림(`toast`)과 로그인한 사용자(`user`)는 여러 곳에서 쓰므로 Context에 두었습니다.

### useEffect는 언제 실행되나

`useEffect`는 화면이 그려진 뒤에 실행됩니다. 이 앱에서는 데이터를 요청할 때 씁니다.

- `useLogs`: 목록 화면이 처음 나타날 때와 "다시 시도"를 눌렀을 때 실행됩니다. 의존성은 `[reloadCount]`입니다.
- `useLogDetail`: 위의 경우에 더해, 주소의 `id`가 바뀔 때도 실행됩니다. 의존성은 `[id, reloadCount]`입니다.

의존성 배열에 따라 이렇게 달라집니다.

| 배열 | 처음 나타날 때 | `/logs/1` → `/logs/2` | 다시 시도 클릭 | 예시 |
| --- | --- | --- | --- | --- |
| `[]` | 실행 | 실행 안 함 | 실행 안 함 | 처음 한 번만 필요한 일. 상세 조회에 쓰면 이전 기록이 남을 수 있다 |
| `[id]` | 실행 | 실행 | 실행 안 함 | 기록이 바뀌면 다시 조회하지만 재시도는 못 한다 |
| `[reloadCount]` | 실행 | 실행 안 함 | 실행 | `useLogs`: 목록에는 `id`가 없다 |
| `[id, reloadCount]` | 실행 | 실행 | 실행 | `useLogDetail`: 두 경우가 모두 필요하다 |

"다시 시도"는 `reloadCount`를 1 늘립니다. 값이 바뀌었으니 `useEffect`가 다시 실행되고 데이터를 새로 요청합니다.

(표는 같은 컴포넌트가 계속 화면에 있는 경우입니다. 이 앱은 화면 전환 효과 때문에 주소가 바뀌면 페이지를 새로 만들지만, 훅만 따로 봐도 맞게 동작하도록 `id`를 넣었습니다.)

### 로딩/성공/실패/빈 상태 처리

| 상태 | 화면 |
| --- | --- |
| 기다리는 중 | `Loading` |
| 요청 실패 | `ErrorState`와 다시 시도 버튼 |
| 성공했지만 기록이 없음 | `EmptyState` |
| 성공 | `LogList` 또는 상세 내용 |

**성공했을 때 화면이 바뀌는 과정**

| 순서 | 상태 | 목록 화면 (`/logs`) | 상세 화면 (`/logs/:id`) |
| --- | --- | --- | --- |
| 1. 처음 | `loading: true` | `Loading` | `Loading` |
| 2. 응답 도착 | 데이터가 저장됨 | `logs`에 배열이 들어감 | `log`에 기록 하나가 들어감 |
| 3. 요청 끝 | `loading: false` | `LogList`가 카드를 그림 | 제목, 시간, 내용이 나옴 |

**어떤 페이지가 어떤 상태 컴포넌트를 쓰나**

| 페이지 | `Loading` | `ErrorState` | `EmptyState` | 성공 화면 |
| --- | --- | --- | --- | --- |
| `LogListPage` | 목록을 부르는 중 | 다시 시도 버튼 | "표시할 데이터가 없습니다." + 첫 기록 남기기 | `LogList` |
| `LogDetailPage` | 기록을 부르는 중 | 다시 시도 버튼 | "기록을 찾을 수 없습니다." + 목록으로 | 기록 내용 |
| `LogEditPage` | 기록을 부르는 중 | 다시 시도 버튼 | "기록을 찾을 수 없습니다." + 목록으로 | 내용이 채워진 `LogForm` |

`LogNewPage`는 불러올 데이터가 없어서 셋 다 쓰지 않습니다. 저장 중과 저장 실패는 `LogForm`이 보여줍니다.

### 커스텀 훅으로 나눈 이유

| 맡은 일 | 페이지 (`LogListPage`) | 훅 (`useLogs`) |
| --- | --- | --- |
| 책임 | **무엇을 보여줄지** 고른다 | **어떻게 가져올지** 맡는다 |
| 아는 것 | 로딩이면 `Loading`, 실패면 `ErrorState` | 요청 시점, 로딩/에러 상태, 재시도 |
| 모르는 것 | Supabase를 쓰는지 | 화면이 어떻게 생겼는지 |

코드에서는 이렇게 연결됩니다.

```jsx
// src/pages/LogListPage.jsx: 훅을 부르고, 결과를 보고 화면을 고른다
const { logs, loading, error, reload } = useLogs()

if (loading) {
  content = <Loading />
} else if (error) {
  content = <ErrorState onRetry={reload} />
}
```

```jsx
// src/hooks/useLogs.js: 데이터를 요청하고 상태를 바꾼다
fetchLogs()
  .then((data) => {
    if (!ignore) setLogs(data)
  })
```

| 훅 | 부르는 곳 |
| --- | --- |
| `useLogs()` | `LogListPage.jsx` |
| `useLogDetail(id)` | `LogDetailPage.jsx`, `LogEditPage.jsx` |
| `useToast()` | `LogNewPage.jsx`, `LogEditPage.jsx`, `LogDetailPage.jsx`, `LoginPage.jsx`, `Header.jsx` |
| `useAuth()` | `ProtectedRoute.jsx`, `Header.jsx`, `LoginPage.jsx`, `LogDetailPage.jsx` |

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

1. **라우팅**: 로그인하고 `/logs/new`에 들어가면 `LogNewPage`가 나옵니다.
2. **컴포넌트**: 페이지가 `LogForm`을 보여줍니다.
3. **상태**: 입력한 글자가 `values`에 저장됩니다.
4. **이벤트**: 저장하기를 누르면 빈칸을 검사하고 Supabase에 저장합니다. 그동안 버튼은 "저장 중..."으로 바뀝니다.
5. **렌더링**: 성공하면 알림이 나오고 상세 화면으로 이동합니다. 실패하면 폼에 에러 문구가 나옵니다.

### 다른 예시 1: 목록에서 과목 고르기

1. **라우팅**: `/logs`에 들어가면 `LogListPage`가 나옵니다.
2. **컴포넌트**: 페이지가 `SubjectFilter`와 `LogList`를 보여줍니다.
3. **이벤트**: 과목 상자에서 "영어"를 고릅니다.
4. **상태**: `setSubject('영어')`로 `subject`가 바뀝니다.
5. **렌더링**: `visibleLogs`가 다시 계산되고 영어 기록만 남습니다. 서버에 다시 요청하지 않습니다.

### 다른 예시 2: 목록에서 상세로 이동하고 삭제하기

1. **이벤트**: 목록에서 `LogCard`의 제목을 누릅니다.
2. **라우팅**: 주소가 `/logs/4`로 바뀌고 `LogDetailPage`가 나옵니다. `useParams()`로 `id`를 읽습니다.
3. **상태**: `useLogDetail(id)`가 기록을 요청합니다. `loading`이 `true`에서 `false`로 바뀝니다.
4. **렌더링**: `Loading`이 사라지고 기록 내용이 나옵니다.
5. **삭제**: 로그인한 상태에서 삭제하기를 누르고 확인하면 `deleting`이 `true`가 되어 버튼이 "삭제 중..."으로 바뀝니다. 성공하면 `/logs`로 이동하고 목록을 새로 불러옵니다.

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
- [x] 상태 변경이 화면 변화로 이어지는 지점 3곳 이상 (과목 선택, 입력, 저장 알림 등 5곳)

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

평가에서 받은 의견과 README에 반영한 위치입니다.

| 항목 | 부족했던 점 | 보완한 내용 | 바로 가기 |
| --- | --- | --- | --- |
| #1 | 라우트별 실제 전환 화면이 없음 | 주소 7개의 화면 캡처를 추가 | [주소별 화면](#주소별-화면) |
| #2 | 삭제 확인과 갱신 흐름의 화면이 없음 | 등록/수정/삭제 결과와 삭제 확인 창 캡처를 추가 | [배포 사이트 동작 확인](#배포-사이트-동작-확인)<br>[삭제 확인 창](#삭제-확인-창) |
| #3 | 상태별 UI 변화 캡처가 없음 | 로딩/에러/빈/성공 화면을 나란히 비교 | [로딩/에러/빈/성공 상태 비교](#로딩에러빈성공-상태-비교) |
| #4 | 검증 실패 화면 예시가 없음 | 에러 문구, 저장 중, 저장 실패 캡처와 검사 규칙 표를 추가 | [입력 폼의 상태 비교](#입력-폼의-상태-비교) |
| #5 | 배포 접속과 CRUD 동작 증거가 없음 | 배포 사이트에서 목록/등록/수정/삭제를 확인한 캡처를 추가 | [배포 사이트 동작 확인](#배포-사이트-동작-확인) |
| #6 | 훅 분리의 장단점 비교가 부족함 | 페이지와 훅의 책임을 표로 나누고 장단점을 추가 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #7 | 폴더의 실제 배치 예시가 부족함 | 폴더별 파일을 나무 모양으로 정리 | [폴더 구조](#폴더-구조) |
| #8 | 컴포넌트의 재사용 위치가 부족함 | 컴포넌트별로 쓰는 곳과 화면을 표로 정리 | [컴포넌트가 왜 필요한가](#컴포넌트가-왜-필요한가) |
| #9 | 상태별 공통 컴포넌트의 연결 관계가 불명확함 | 페이지별로 쓰는 상태 컴포넌트를 표로 정리 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #10 | 훅 설명과 코드의 연결이 부족함 | 실제 코드와 훅을 부르는 파일을 추가 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #11 | 상태 위치의 대안 비교가 부족함 | `subject`를 둘 수 있는 위치 4곳을 비교 | [props와 state의 차이](#props와-state의-차이) |
| #12 | 의존성 배열별 실행 차이 예시가 부족함 | `[]`, `[id]`, `[reloadCount]` 차이를 표로 비교 | [useEffect는 언제 실행되나](#useeffect는-언제-실행되나) |
| #13 | 성공 상태의 화면 전환 설명이 부족함 | 성공했을 때 목록과 상세가 나오는 과정을 추가 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #14 | 상태 변화 지점의 코드 위치가 부족함 | 상태를 바꾸는 파일과 화면이 바뀌는 파일을 추가 | [데이터 흐름](#데이터-흐름) |
| #15 | 이벤트 → 상태 → 렌더링 예시가 하나뿐임 | 과목 고르기, 상세 이동과 삭제 예시를 추가 | [다른 예시 1: 목록에서 과목 고르기](#다른-예시-1-목록에서-과목-고르기)<br>[다른 예시 2: 목록에서 상세로 이동하고 삭제하기](#다른-예시-2-목록에서-상세로-이동하고-삭제하기) |
| #16 | Supabase 선택 이유와 연동 어려움 사례가 없음 | 고른 이유와 실제로 겪은 사례 2가지를 추가 | [고른 이유](#고른-이유)<br>[실제로 겪은 어려움](#실제로-겪은-어려움) |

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
