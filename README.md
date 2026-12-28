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
- 화면이 바뀔 때 부드럽게 나타나는 효과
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

## 만든 과정

1. **화면 틀 만들기**: Vite로 React 프로젝트를 만들고, 주소마다 다른 페이지가 나오게 했습니다. 헤더는 `Layout`에 한 번만 만들어 모든 페이지가 함께 씁니다.
2. **데이터베이스 연결하기**: Supabase에 `study_logs` 표를 만들고 앱과 연결했습니다. 주소와 키는 `.env`에 두고 GitHub에는 올리지 않았습니다.
3. **기록 보여주기**: 목록과 상세 페이지를 만들고, 로딩/에러/빈 상태를 공통 컴포넌트로 만들었습니다.
4. **쓰기, 고치기, 지우기**: 등록과 수정이 같은 `LogForm`을 쓰게 했습니다. 빈칸이 있으면 저장하지 않고, 삭제하기 전에는 한 번 더 물어봅니다.
5. **골라 보기와 알림**: 과목별로 골라 보는 기능과, 저장/수정/삭제 뒤 3초 동안 나오는 알림을 만들었습니다.
6. **배포하기**: GitHub에 코드를 올리고 Vercel로 배포했습니다. Vercel에는 환경변수를 따로 등록했습니다.

## 핵심 개념 정리

### 컴포넌트가 왜 필요한가

컴포넌트는 레고 블록처럼 여러 번 쓰는 화면 조각입니다. 한 번 만들어 두면 여러 화면에서 쓰고, 고칠 때도 한 곳만 고치면 됩니다.

나눈 기준은 두 가지입니다.

- 주소마다 하나씩 있는 화면은 `pages`에 둡니다.
- 여러 곳에서 다시 쓰거나 역할이 하나로 분명한 조각은 `components`에 둡니다.

| 컴포넌트 | 하는 일 |
| --- | --- |
| `Button` | 종류에 따라 색이 달라지는 버튼 |
| `Input` | 이름표, 입력칸, 에러 문구 묶음 |
| `Card` | 흰 상자 |
| `Loading` / `ErrorState` / `EmptyState` | 로딩 / 에러 / 빈 상태 화면 |
| `LogList` / `LogCard` | 기록 목록 / 기록 하나 |
| `LogForm` | 등록과 수정이 함께 쓰는 입력 폼 |
| `SubjectFilter` | 과목 선택 상자 |
| `Toast` | 잠깐 나타나는 알림 |

### props와 state의 차이

- **state**: 컴포넌트가 기억하는 값입니다. 바뀌면 화면이 다시 그려집니다.
- **props**: 부모가 자식에게 건네주는 값입니다. 자식은 읽기만 합니다.

예를 들어 고른 과목(`subject`)은 `LogListPage`의 state입니다. 과목 상자와 목록이 둘 다 이 값의 영향을 받기 때문에, 둘의 부모인 페이지에 두었습니다.

- 아래로: 페이지가 `SubjectFilter`에 현재 과목을, `LogList`에 보여줄 기록을 props로 내려줍니다.
- 위로: `SubjectFilter`에서 과목을 고르면 props로 받은 `onChange` 함수로 페이지에 알려줍니다.

### useEffect는 언제 실행되나

`useEffect`는 화면이 그려진 뒤에 실행됩니다. 이 앱에서는 데이터를 요청할 때 씁니다.

- `useLogs`: 목록 화면이 처음 나타날 때와 "다시 시도"를 눌렀을 때 실행됩니다. 의존성은 `[reloadCount]`입니다.
- `useLogDetail`: 위의 경우에 더해, 주소의 `id`가 바뀔 때도 실행됩니다. 의존성은 `[id, reloadCount]`입니다.

### 로딩/성공/실패/빈 상태 처리

| 상태 | 화면 |
| --- | --- |
| 기다리는 중 | `Loading` |
| 요청 실패 | `ErrorState`와 다시 시도 버튼 |
| 성공했지만 기록이 없음 | `EmptyState` |
| 성공 | `LogList` 또는 상세 내용 |

### 기능 하나가 동작하는 순서 (새 기록 저장)

1. **라우팅**: `/logs/new`에 들어가면 `LogNewPage`가 나옵니다.
2. **컴포넌트**: 페이지가 `LogForm`을 보여줍니다.
3. **상태**: 입력한 글자가 `values`에 저장됩니다.
4. **이벤트**: 저장하기를 누르면 빈칸을 검사하고 Supabase에 저장합니다. 그동안 버튼은 "저장 중..."으로 바뀝니다.
5. **렌더링**: 성공하면 알림이 나오고 상세 화면으로 이동합니다. 실패하면 폼에 에러 문구가 나옵니다.

## 참고

로그인 기능이 없는 연습용 앱이라 누구나 기록을 읽고 쓸 수 있습니다. 개인정보는 저장하지 않습니다.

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

**RLS**는 표마다 누가 읽고 쓸 수 있는지 정하는 규칙이에요. 이 앱은 로그인이 없어서 모두에게 열어 두었어요. 실제 서비스라면 로그인한 사람이 자기 글만 고치게 해야 해요.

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
| 연결에 필요한 주소와 키를 못 찾음 | 설정 메뉴 안쪽에 있음 | 주소는 `https://프로젝트ID.supabase.co`, 키는 **Settings → API Keys** |
| Vercel에서 Import 버튼이 "수입"으로 보임 | 브라우저 자동 번역 | 번역을 끄고 원본 보기 |
| Vercel 미리보기 글자가 네모(□)로 보임 | 미리보기에 한글 글꼴이 없음 | 고장 아님. 실제 사이트는 정상 |
| `git push`에서 `Invalid username or token` | GitHub에서 로그인 권한을 취소(Revoke)했음 | 다시 `git push` → 로그인 → **Authorize** |
| 자격 증명 관리자가 안 열림 | 공용 컴퓨터라 관리자가 막아 둠 | GitHub의 **Settings → Applications**에서 Git Credential Manager를 **Revoke** |

---

### 14. 과제 목표 설명 연습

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
