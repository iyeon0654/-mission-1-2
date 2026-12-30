# 공부 기록 블로그

공부한 과목, 배운 내용, 공부 시간을 기록하고 공개하는 React SPA입니다.
블로그처럼 **기록은 누구나 볼 수 있고, 쓰기/고치기/지우기는 로그인한 사람만** 할 수 있습니다.

- 배포 주소: https://study-log-three-nu.vercel.app
- 소스 코드: https://github.com/iyeon0654/-mission-1-2

## 목차

**미션 글과 같은 순서**

1. [프로젝트 소개](#1-프로젝트-소개)
2. [최종 결과물](#2-최종-결과물)
3. [과제 목표](#3-과제-목표)
   - [컴포넌트가 왜 필요한가](#컴포넌트가-왜-필요한가)
   - [props와 state의 차이](#props와-state의-차이)
   - [useEffect는 언제 실행되나](#useeffect는-언제-실행되나)
   - [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리)
   - [기능 하나가 동작하는 순서 (새 기록 저장)](#기능-하나가-동작하는-순서-새-기록-저장)
4. [기능 요구 사항](#4-기능-요구-사항)
   - [4-1. 프로젝트 기본 구성](#4-1-프로젝트-기본-구성)
   - [4-2. 라우팅](#4-2-라우팅)
   - [4-3. 컴포넌트 설계](#4-3-컴포넌트-설계)
   - [4-4. 상태 관리](#4-4-상태-관리)
   - [4-5. CRUD](#4-5-crud)
   - [4-6. 폼 UX](#4-6-폼-ux)
   - [4-7. 이벤트와 렌더링](#4-7-이벤트와-렌더링)
   - [4-8. 배포](#4-8-배포)
5. [보너스 과제](#5-보너스-과제)
   - [5-1. 전역 상태](#5-1-전역-상태)
   - [5-2. 성능 최적화](#5-2-성능-최적화)
   - [5-3. 로그인과 보호 라우트](#5-3-로그인과-보호-라우트)
6. [개발 환경](#6-개발-환경)
   - [기술 스택](#기술-스택)
   - [실행 방법](#실행-방법)
7. [제약 사항](#7-제약-사항)
   - [Supabase를 고른 이유](#supabase를-고른-이유)
   - [실제로 겪은 어려움](#실제로-겪은-어려움)
8. [결과 예시 확인](#8-결과-예시-확인)

**정리와 기록**

9. [미션 체크리스트](#9-미션-체크리스트)
10. [만든 과정](#10-만든-과정)
11. [평가 보완 내역](#11-평가-보완-내역)
12. [참고](#12-참고)
13. [공부 노트](#13-공부-노트) 📚 이 프로젝트에서 배운 내용 정리

## 1. 프로젝트 소개

미션 "버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기"의 결과물입니다. 메뉴나 버튼을 누르면 페이지 전체를 새로 불러오지 않고 필요한 부분만 바뀝니다.

**주요 기능**

- 기록 등록, 목록/상세 조회, 수정, 삭제
- 로그인과 로그아웃. 보기는 누구나, 쓰기/고치기/지우기는 로그인한 사람만
- 과목별로 골라 보기
- 화면이 바뀔 때 부드럽게 나타나는 효과
- 필수값 검사와 에러 문구, 저장 중 표시
- 로딩/에러/빈 상태를 공통 컴포넌트로 표시
- 저장, 수정, 삭제, 로그인, 로그아웃 후 알림 (Context로 관리하는 전역 상태)

## 2. 최종 결과물

미션에서 요구한 다섯 가지와 만든 것을 짝지었습니다.

| 미션의 요구 | 만든 것 | 자세히 보기 |
| --- | --- | --- |
| 1. 라우팅이 있는 SPA (5개 이상) | 화면 6개와 Not Found 페이지 | [4-2. 라우팅](#4-2-라우팅) |
| 2. 핵심 데이터 CRUD, 목록과 상세 페이지 | 공부 기록 등록/조회/수정/삭제 | [4-5. CRUD](#4-5-crud) |
| 3. 폼 검증, 에러 표시, 제출 중 상태 | 칸마다 에러 문구, "저장 중..." 버튼 | [4-6. 폼 UX](#4-6-폼-ux) |
| 4. 로딩/에러/빈 상태, 상태 분리 | 공통 컴포넌트 3개와 커스텀 훅 | [4-4. 상태 관리](#4-4-상태-관리) |
| 5. 배포 URL, 소스 코드 링크, README | [배포 사이트](https://study-log-three-nu.vercel.app), [GitHub 저장소](https://github.com/iyeon0654/-mission-1-2), 이 README | [4-8. 배포](#4-8-배포), [6. 개발 환경](#6-개발-환경) |

## 3. 과제 목표

미션을 마친 뒤 설명할 수 있어야 하는 다섯 가지입니다.

### 컴포넌트가 왜 필요한가

컴포넌트는 레고 블록처럼 여러 번 쓰는 화면 조각입니다. 한 번 만들어 두면 여러 화면에서 쓰고, 고칠 때도 한 곳만 고치면 됩니다.

나눈 기준은 두 가지입니다.

- 주소마다 하나씩 있는 화면은 `pages`에 둡니다.
- 여러 곳에서 다시 쓰거나 역할이 하나로 분명한 조각은 `components`에 둡니다.

역할별로는 이렇게 나눴습니다.

| 역할 | 컴포넌트 | 나눈 기준 |
| --- | --- | --- |
| 기본 부품 | `Button`, `Input`, `Card` | 모양을 통일한다 |
| 상태 화면 | `Loading`, `ErrorState`, `EmptyState` | 안내 문구를 통일한다 |
| 목록 표시 | `LogList`, `LogCard` | 늘어놓는 일과 하나를 그리는 일을 나눈다 |
| 입력 폼 | `LogForm`, `LoginForm` | 입력과 검사를 한곳에 모은다 |
| 조작 | `SubjectFilter` | 고른 값만 페이지에 알려준다 |
| 알림 | `Toast` | 받은 문구만 보여준다 |

컴포넌트마다 쓰는 곳과 다시 쓰는 이유는 [4-3. 컴포넌트 설계](#4-3-컴포넌트-설계)에 정리했습니다.

### props와 state의 차이

- **state**: 컴포넌트가 기억하는 값입니다. 바뀌면 화면이 다시 그려집니다.
- **props**: 부모가 자식에게 건네주는 값입니다. 자식은 읽기만 합니다.

예를 들어 고른 과목(`subject`)은 `LogListPage`의 state입니다. 과목 상자와 목록이 둘 다 이 값의 영향을 받기 때문에, 둘의 부모인 페이지에 두었습니다.

- 아래로: 페이지가 `SubjectFilter`에 현재 과목을, `LogList`에 보여줄 기록을 props로 내려줍니다.
- 위로: `SubjectFilter`에서 과목을 고르면 props로 받은 `onChange` 함수로 페이지에 알려줍니다.

**state를 두는 기준은 하나입니다. 그 값을 함께 쓰는 곳들의 가장 가까운 부모에 둡니다.**

| 함께 쓰는 범위 | 두는 곳 | 파일 | state |
| --- | --- | --- | --- |
| 폼 하나 | 컴포넌트 | `LogForm.jsx` | `values`, `errors`, `submitting`, `submitFailed` |
| 목록 화면의 과목 상자와 목록 | 페이지 | `LogListPage.jsx` | `subject` |
| 상세 화면의 삭제 버튼과 안내 문구 | 페이지 | `LogDetailPage.jsx` | `deleting`, `deleteFailed` |
| 훅을 부른 페이지 하나 | 커스텀 훅 | `useLogs.js`, `useLogDetail.js` | `logs` 또는 `log`, `loading`, `error` |
| 여러 페이지 | Context | `useToast.jsx`, `useAuth.jsx` | `toast`, `user` |

`subject`를 다른 곳에 두면 문제가 생깁니다. `SubjectFilter`에 두면 목록이 값을 몰라서 걸러낼 수 없고, Context에 두면 다른 페이지는 쓰지 않는 값까지 전역이 됩니다.

### useEffect는 언제 실행되나

`useEffect`는 화면이 그려진 뒤에 실행됩니다. 이 앱에서는 데이터를 요청할 때, 로그인 상태를 지켜볼 때, 알림을 3초 뒤에 지울 때 씁니다.

다시 실행되는 때는 의존성 배열이 정합니다.

| 배열 | 실행되는 때 | 쓰는 곳 |
| --- | --- | --- |
| `[]` | 처음 한 번 | `useAuth`: 로그인 상태 지켜보기 |
| `[id]` | 처음 + 다른 기록으로 이동 | 쓰지 않음. 다시 시도를 눌러도 실행되지 않는다 |
| `[reloadCount]` | 처음 + 다시 시도 | `useLogs`: 목록 요청 |
| `[id, reloadCount]` | 처음 + 다른 기록으로 이동 + 다시 시도 | `useLogDetail`: 기록 하나 요청 |
| `[toast]` | 처음 + 알림이 바뀔 때 | `useToast`: 3초 뒤 알림 지우기 |
| 배열 없음 | 화면이 그려질 때마다 (**위험**) | 쓰지 않음 |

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

바뀌는 순서는 **로딩 → (실패, 빈 상태, 성공 중 하나)** 입니다. 목록 화면에서는 `useLogs.js`가 상태를 바꾸고 `LogListPage.jsx`가 화면을 고릅니다.

| 순서 | `useLogs.js`의 코드 | 바뀐 상태 | 화면 |
| --- | --- | --- | --- |
| 1. 요청 시작 | `setLoading(true)`, `setError(null)` | `loading`: `true` | `Loading` |
| 2. 성공하면 | `setLogs(data)` → `setLoading(false)` | `logs`: 받은 기록 | `LogList`. 기록이 0개면 `EmptyState` |
| 2. 실패하면 | `setError(err)` → `setLoading(false)` | `error`: 오류 내용 | `ErrorState` |
| 3. 다시 시도 | `setReloadCount((count) => count + 1)` | `reloadCount`: 1 늘어남 | 1번으로 돌아가 `Loading` |

상세 화면은 같은 순서를 `if`로 확인합니다. 셋 다 아니면 성공이므로, `useLogDetail`이 가져온 `log`의 제목과 내용을 보여줍니다.

```jsx
// src/pages/LogDetailPage.jsx (빈 상태의 링크는 줄임)
if (loading) return <Loading />
if (error) return <ErrorState onRetry={reload} />
if (!log) return <EmptyState message="기록을 찾을 수 없습니다." />
```

화면별 표와 캡처는 [4-4. 상태 관리](#4-4-상태-관리)에 있습니다.

### 기능 하나가 동작하는 순서 (새 기록 저장)

1. **라우팅**: 로그인하고 `/logs/new`로 가면 `App.jsx`가 `LogNewPage`를 고릅니다.
2. **컴포넌트**: `LogNewPage`가 입력 폼인 `LogForm`을 보여줍니다.
3. **이벤트**: 저장하기를 누르면 `handleSubmit`이 실행됩니다.
4. **상태**: `handleSubmit`이 `setSubmitting(true)`를 불러 `submitting`이 `true`로 바뀝니다.
5. **렌더링**: 상태가 바뀌었으므로 버튼이 "저장 중..."으로 다시 그려집니다.
6. **결과**: `createLog`가 성공하면 "저장했어요." 알림이 뜨고 상세 화면으로 이동합니다.

세 기능을 같은 단계로 맞추면 이렇습니다.

| 단계 | 새 기록 저장 | 과목 고르기 | 기록 삭제 |
| --- | --- | --- | --- |
| 1. 라우팅 | `/logs/new` → `LogNewPage` | `/logs` → `LogListPage` | `/logs/4` → `LogDetailPage` |
| 2. 컴포넌트 | `LogForm` | `SubjectFilter`, `LogList` | `Button` |
| 3. 이벤트 | 저장하기 클릭 → `handleSubmit` | "영어" 선택 → `onChange` | 삭제하기 클릭 → `handleDelete` |
| 4. 상태 | `setSubmitting(true)` | `setSubject('영어')` | `setDeleting(true)` |
| 5. 렌더링 | "저장 중..." 버튼 | 영어 기록만 표시 | "삭제 중..." 버튼 |
| 6. 결과 | `createLog` 성공 → 알림 → 상세 화면 | 요청 없이 끝남 | `deleteLog` 성공 → 알림 → 목록 화면 |

## 4. 기능 요구 사항

### 4-1. 프로젝트 기본 구성

- **시작**: Vite로 React 프로젝트를 만들었습니다.
- **서비스 주제**: 공부 기록. 이 데이터 하나만 등록/조회/수정/삭제합니다.
- **공통 레이아웃**: `Layout.jsx`가 모든 페이지에 헤더와 메뉴를 붙입니다. 주소가 바뀌면 안쪽 페이지만 바뀝니다.

#### 폴더 구조

먼저 볼 핵심 파일입니다.

| 폴더 | 역할 | 대표 파일 1 | 대표 파일 2 |
| --- | --- | --- | --- |
| `pages` | 주소마다 하나씩 있는 화면 | `LogListPage.jsx`: 목록 화면 | `LogDetailPage.jsx`: 상세 화면 |
| `components` | 다시 쓰는 화면 조각 | `LogForm.jsx`: 입력 폼 | `LogList.jsx`: 카드 목록 |
| `hooks` | 상태와 데이터 조회 | `useLogs.js`: 목록 조회 | `useLogDetail.js`: 기록 하나 조회 |
| `lib` | 화면이 없는 공통 코드 | `logsApi.js`: Supabase 요청 | `validateLog.js`: 입력값 검사 |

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

### 4-2. 라우팅

| 주소 | 페이지 파일 | 화면에 보이는 것 | 로그인 | 캡처 |
| --- | --- | --- | --- | --- |
| `/` | `HomePage` | 사이트 소개와 목록으로 가는 링크 | 필요 없음 | [홈](docs/screenshots/route-home.png) |
| `/login` | `LoginPage` | 이메일과 비밀번호 입력칸 | 필요 없음 | [로그인](docs/screenshots/route-login.png) |
| `/logs` | `LogListPage` | 과목 선택 상자와 기록 카드 | 필요 없음 | [목록](docs/screenshots/route-list.png) |
| `/logs/:id` | `LogDetailPage` | 기록 내용. 로그인하면 수정/삭제 버튼 | 보기는 필요 없음 | [상세](docs/screenshots/route-detail.png) |
| `/logs/new` | `LogNewPage` | 빈 입력 폼과 저장하기 버튼 | **필요** | [새 기록](docs/screenshots/route-new.png) |
| `/logs/:id/edit` | `LogEditPage` | 내용이 채워진 폼과 수정 완료 버튼 | **필요** | [수정](docs/screenshots/route-edit.png) |
| 그 외 `*` | `NotFoundPage` | "페이지를 찾을 수 없습니다"와 홈으로 가는 링크 | 필요 없음 | [없는 주소](docs/screenshots/route-not-found.png) |

주소와 페이지는 `src/App.jsx`에서 짝지었습니다.

보호 라우트 이동 예시: 로그아웃 상태에서 `/logs/new` → `/login` → 로그인 성공 → `/logs/new`

메뉴(`Header.jsx`)에서 홈, 기록 목록, 새 기록, 로그인으로 이동합니다.

#### 주소별 화면

같은 코드를 로컬에서 실행하고 테스트용 응답을 넣어 찍은 화면입니다. 배포 사이트 캡처([4-8. 배포](#4-8-배포))를 뺀 나머지도 같은 방법으로 찍었습니다.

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

### 4-3. 컴포넌트 설계

props를 받는 재사용 컴포넌트는 12개입니다. 페이지는 `pages`에, 화면 조각은 `components`에 나눠 두었습니다. 로딩/에러/빈 상태는 페이지마다 만들지 않고 `Loading`, `ErrorState`, `EmptyState`를 함께 씁니다.

| 컴포넌트 | 하는 일 | 쓰는 곳 | 쓰이는 화면 | 다시 쓰는 이유 |
| --- | --- | --- | --- | --- |
| `Button` | `variant`에 따라 색이 달라지는 버튼 | `LogForm`, `LoginForm`, `ErrorState`, `LogDetailPage` | 새 기록, 수정, 로그인, 상세, 에러 화면 | 버튼 모양을 맞춘다 |
| `Input` | 이름표, 입력칸, 에러 문구 묶음 | `LogForm`에서 4번, `LoginForm`에서 2번 | 새 기록, 수정, 로그인 | 에러 문구 위치를 맞춘다 |
| `Card` | 흰 상자 | `LogCard`, `LogDetailPage` | 목록, 상세 | 상자 모양을 맞춘다 |
| `Loading` | 로딩 표시 | `LogListPage`, `LogDetailPage`, `LogEditPage`, `LoginPage`, `ProtectedRoute` | 목록, 상세, 수정, 로그인 확인 중 | 기다리는 화면을 맞춘다 |
| `ErrorState` | 실패 문구와 다시 시도 버튼 | `LogListPage`, `LogDetailPage`, `LogEditPage` | 목록, 상세, 수정 | 실패 화면을 맞춘다 |
| `EmptyState` | 데이터가 없을 때 문구 | `LogListPage`, `LogDetailPage`, `LogEditPage` | 목록, 상세, 수정 | 문구만 바꿔 쓴다 |
| `LogList` | 기록 배열을 카드 목록으로 표시 | `LogListPage` | 목록 | 전체와 걸러낸 목록에 같이 쓴다 |
| `LogCard` | 기록 하나를 카드로 표시 | `LogList` | 목록 | 기록 수만큼 반복해 쓴다 |
| `LogForm` | 기록 입력 폼 | `LogNewPage`, `LogEditPage` | 새 기록, 수정 | 등록과 수정에 같이 쓴다 |
| `LoginForm` | 로그인 입력 폼 | `LoginPage` | 로그인 | 입력과 검사를 페이지에서 떼어낸다 |
| `SubjectFilter` | 과목 선택 상자 | `LogListPage` | 목록 | 과목 목록만 바꿔 쓴다 |
| `Toast` | 잠깐 나타나는 알림 | `ToastProvider` | 모든 화면 | 문구만 바꿔 모든 화면에 쓴다 |

### 4-4. 상태 관리

| 미션의 요구 | 관리하는 상태 | 위치 |
| --- | --- | --- |
| 폼 입력 상태 (controlled input) | `values`, `errors` | `LogForm.jsx` |
| 목록/상세 데이터 상태 | `logs`, `log` | `useLogs.js`, `useLogDetail.js` |
| 로딩/에러 상태 | `loading`, `error` | `useLogs.js`, `useLogDetail.js` |
| 커스텀 훅으로 분리 | 조회와 다시 시도 | `useLogs.js`, `useLogDetail.js` |

#### 화면별로 쓰는 상태

| 페이지 | 주소 | `Loading` | `ErrorState` | `EmptyState` | 성공 |
| --- | --- | --- | --- | --- | --- |
| `LogListPage` | `/logs` | O | O | "표시할 데이터가 없습니다." | `LogList` |
| `LogDetailPage` | `/logs/:id` | O | O | "기록을 찾을 수 없습니다." | 기록 내용 |
| `LogEditPage` | `/logs/:id/edit` | O | O | "기록을 찾을 수 없습니다." | `LogForm` |
| `LoginPage` | `/login` | O (로그인 확인) | - | - | `LoginForm` |
| `ProtectedRoute` | 새 기록, 수정 | O (로그인 확인) | - | - | 가려던 페이지 |

`ErrorState`에는 모두 다시 시도 버튼이 있습니다.

새 기록 화면은 불러올 기록이 없어서 로그인 확인 말고는 쓰지 않습니다. 저장 중과 저장 실패는 `LogForm`이 보여줍니다.

#### 로딩/에러/빈/성공 상태 비교

목록 화면(`/logs`, `LogListPage`)이 상태에 따라 이렇게 바뀝니다.

| 로딩: `Loading` | 에러: `ErrorState` |
| --- | --- |
| <img src="docs/screenshots/state-loading.png" alt="불러오는 중 스피너" width="400"> | <img src="docs/screenshots/state-error.png" alt="요청 실패 문구와 다시 시도 버튼" width="400"> |

| 빈 상태: `EmptyState` | 성공: `LogList` |
| --- | --- |
| <img src="docs/screenshots/state-empty.png" alt="표시할 데이터가 없다는 문구" width="400"> | <img src="docs/screenshots/route-list.png" alt="기록 카드 목록" width="400"> |

로딩이나 에러는 배포 사이트에서 일부러 만들기 어려워 로컬에서 테스트용 응답을 넣어 찍었습니다.

#### 커스텀 훅으로 나눈 이유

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

**훅의 책임과 반환값**

| 훅 | 책임 | 입력값 | 반환값 | 부르는 곳 |
| --- | --- | --- | --- | --- |
| `useLogs` | 기록 전체 조회 | 없음 | `logs`, `loading`, `error`, `reload` | `LogListPage` |
| `useLogDetail` | 기록 하나 조회 | `id` | `log`, `loading`, `error`, `reload` | `LogDetailPage`, `LogEditPage` |
| `useToast` | 알림 띄우기 | 없음 | `showToast(문구)` 함수 | `LogNewPage`, `LogEditPage`, `LogDetailPage`, `LoginPage`, `Header` |
| `useAuth` | 로그인한 사용자 알려주기 | 없음 | `user`, `loading` | `ProtectedRoute`, `Header`, `LoginPage`, `LogDetailPage` |

`useLogs`와 `useLogDetail`은 구조가 같습니다. 다른 점은 `id`를 받는지, 기록을 여러 개 주는지 하나만 주는지입니다.

| 장점 | 단점 |
| --- | --- |
| `useLogDetail` 하나를 상세와 수정 화면이 함께 쓴다 | 흐름을 보려면 페이지와 훅 파일을 오가야 한다 |
| 요청 방법이 바뀌어도 페이지는 고치지 않는다 | 한 곳에서만 쓰는 짧은 코드는 나누면 번거롭다 |

### 4-5. CRUD

모두 Supabase에 저장된 원격 데이터로 동작합니다. 실제 화면은 [4-8. 배포](#4-8-배포)에 있습니다.

| 기능 | 화면 전환 | 코드 | 결과 |
| --- | --- | --- | --- |
| 목록 조회 | `/logs` | `useLogs` → `fetchLogs` | 기록 카드 |
| 상세 조회 | `/logs` → `/logs/:id` | `useLogDetail` → `fetchLog` | `id`에 맞는 기록 |
| 등록 | `/logs/new` → `/logs/:id` | `handleCreate` → `createLog` | "저장했어요." |
| 수정 | `/logs/:id/edit` → `/logs/:id` | `handleUpdate` → `updateLog` | "수정했어요." |
| 삭제 | `/logs/:id` → `/logs` | `handleDelete` → `deleteLog` | "삭제했어요." |

**삭제할 때 화면과 코드** (`LogDetailPage.jsx`의 `handleDelete`)

| 순서 | 코드 | 화면 |
| --- | --- | --- |
| 1. 확인 | `window.confirm(...)` | "이 기록을 삭제할까요?" 창. 취소하면 여기서 끝남 |
| 2. 삭제 요청 | `setDeleting(true)` → `deleteLog(id)` | 버튼이 "삭제 중..."으로 바뀜 |
| 3. 성공 | `showToast('삭제했어요.')` → `navigate('/logs')` | 알림이 뜨고, 새로 불러온 목록이 나옴 |
| 실패하면 | `setDeleteFailed(true)` | 버튼 아래에 "삭제하지 못했습니다." 안내 |

### 4-6. 폼 UX

#### 입력 폼의 상태 비교

| 빈칸으로 저장: 칸마다 에러 문구 | 저장 중: 버튼이 흐려지고 "저장 중..." |
| --- | --- |
| <img src="docs/screenshots/form-error.png" alt="빈칸마다 에러 문구가 나온 폼" width="400"> | <img src="docs/screenshots/form-submitting.png" alt="저장 중 표시와 비활성화된 버튼" width="400"> |

| 저장 실패: 버튼 위에 안내 |  |
| --- | --- |
| <img src="docs/screenshots/form-failed.png" alt="저장하지 못했다는 문구" width="400"> |  |

#### 검증 실패와 저장 실패의 차이

| 구분 | 검증 실패 | 저장 실패 |
| --- | --- | --- |
| 뜻 | 입력한 내용이 잘못됨 | 내용은 맞지만 Supabase에 저장하지 못함 |
| 요청 | 보내지 않음 | 보냈지만 실패함 |
| 상태 | `errors` | `submitFailed` |
| 문구 위치 | 잘못된 칸 바로 아래 | 저장 버튼 위 |
| 문구의 역할 | **어느 칸을 고칠지** 알려준다 | **다시 시도하라고** 알려준다 |
| 예 | "제목을 입력해 주세요." | "저장하지 못했습니다. 잠시 후 다시 시도하세요." |

#### 필수값 검증

검사 규칙은 `src/lib/validateLog.js`에 있습니다.

| 잘못 입력한 경우 | 나오는 문구 |
| --- | --- |
| 과목이 비어 있음 | 과목을 입력해 주세요. |
| 제목이 비어 있음 | 제목을 입력해 주세요. |
| 내용이 비어 있음 | 배운 내용을 입력해 주세요. |
| 시간이 비었거나 1~1440의 정수가 아님 | 공부 시간은 1~1440 사이의 숫자로 입력해 주세요. |

#### 저장에 실패했을 때

**저장에 실패했을 때 다시 시도하는 순서** (`LogForm.jsx`의 `handleSubmit`)

| 순서 | `submitting` | `submitFailed` | 화면 |
| --- | --- | --- | --- |
| 1. 저장하기 클릭 | `true` | `false` | 버튼이 "저장 중..."이 되고 눌리지 않음 |
| 2. 요청 실패 | `false` | `true` | 안내 문구가 나오고 버튼이 다시 눌림. **쓴 글은 그대로 남음** |
| 3. 다시 저장하기 클릭 | `true` | `false` | 안내 문구가 사라지고 다시 요청 |
| 4. 요청 성공 | - | - | 알림이 나오고 상세 화면으로 이동 |

### 4-7. 이벤트와 렌더링

사용자 이벤트가 상태를 바꾸고, 상태가 바뀌면 화면이 다시 그려집니다.

| 페이지 | 이벤트 | 상태 변화 | 화면 변화 | 상태가 있는 파일 |
| --- | --- | --- | --- | --- |
| 목록 | "영어" 선택 | `subject`: `''` → `'영어'` | 전체 기록 → 영어 기록만 | `LogListPage.jsx` |
| 목록 | 다시 시도 클릭 | `loading`: `false` → `true` | 에러 화면 → 로딩 | `useLogs.js` |
| 새 기록, 수정 | 제목 입력 | `values.title`: `''` → `'덧셈'` | 빈칸 → 입력한 글자 | `LogForm.jsx` |
| 새 기록 | 저장하기 클릭 | `submitting`: `false` → `true` | "저장하기" → "저장 중..." | `LogForm.jsx` |
| 새 기록 | 저장 성공 | `toast`: `null` → `{ message: '저장했어요.' }` | 알림 없음 → 알림 3초 | `useToast.jsx` |
| 로그인 | 로그인 성공 | `user`: `null` → 사용자 정보 | 메뉴의 "로그인" → "로그아웃" | `useAuth.jsx` |

**첫 번째 줄의 결과: "영어"를 고른 화면**

<img src="docs/screenshots/filter.png" alt="영어 기록만 남은 목록" width="400">

### 4-8. 배포

Vercel로 배포했고, Supabase 주소와 키는 Vercel의 Environment Variables에 등록했습니다.

#### 배포 사이트 동작 확인

모두 Supabase에 저장된 실제 데이터로 확인했습니다.

| 확인 기준 | 1차: CRUD 확인 | 2차: 로그인 추가 후 | 3차: 이름 변경 후 (아래 캡처) |
| --- | --- | --- | --- |
| 날짜 | 2026년 12월 28일 오후 3시 30분쯤 | 2026년 12월 28일 오후 5시 30분쯤 | 2026년 12월 30일 오후 3시 30분~40분쯤 |
| 주소 | https://study-log-three-nu.vercel.app | 같음 | 같음 |
| 환경 | Windows PC, Chromium 계열 브라우저 | Windows PC, 웹 브라우저 | Windows PC, Chromium 계열 브라우저, 화면 크기 800×800 (목록 조회 캡처는 네이버 웨일) |
| 결과 | 목록/등록/상세/수정/삭제 모두 동작 | 로그인하지 않으면 보기만 되고 등록/수정/삭제는 거절됨(401). 로그인하면 모두 동작 | 로그인하고 목록/등록/상세/수정/삭제 모두 동작 |

**캡처로 확인할 수 있는 것**

| 캡처 | 보이는 증거 |
| --- | --- |
| [목록](docs/screenshots/deploy-list.png) | 주소창의 배포 주소와 저장된 기록 |
| [등록](docs/screenshots/deploy-create-done.png) | 새 글의 상세 화면과 "저장했어요." |
| [수정](docs/screenshots/deploy-update-done.png) | 바뀐 제목과 "수정했어요." |
| [삭제](docs/screenshots/deploy-delete-done.png) | "연습 글"이 사라진 목록 |

**목록 조회** (주소창에 배포 주소가 보입니다)

<img src="docs/screenshots/deploy-list.png" alt="배포 주소에서 연 기록 목록" width="800">

| 등록: 입력 | 등록 결과: 상세 화면과 알림 |
| --- | --- |
| <img src="docs/screenshots/deploy-create-form.png" alt="배포 사이트에서 새 기록을 입력한 화면" width="400"> | <img src="docs/screenshots/deploy-create-done.png" alt="저장했어요 알림이 뜬 상세 화면" width="400"> |

| 수정: 제목 바꾸기 | 수정 결과: 바뀐 제목과 알림 |
| --- | --- |
| <img src="docs/screenshots/deploy-update-form.png" alt="배포 사이트에서 제목을 고치는 화면" width="400"> | <img src="docs/screenshots/deploy-update-done.png" alt="수정했어요 알림이 뜬 상세 화면" width="400"> |

| 삭제: 확인 창 | 삭제 결과: 목록에서 사라지고 알림 |
| --- | --- |
| <img src="docs/screenshots/delete-confirm.png" alt="이 기록을 삭제할까요? 되돌릴 수 없습니다. 라고 묻는 확인 창" width="400"> | <img src="docs/screenshots/delete-done.png" alt="삭제했어요 알림이 뜬 기록 목록" width="400"> |

삭제하기를 누르면 바로 지우지 않고 한 번 더 묻습니다. 취소를 누르면 기록이 그대로 남습니다.

> 삭제 화면 2장은 같은 코드를 로컬에서 테스트용 데이터로 실행해 찍었습니다. 배포 사이트에서도 위의 "연습 글"이 지워지는 것을 확인했습니다. ([배포 사이트에서 지운 뒤의 목록](docs/screenshots/deploy-delete-done.png))

## 5. 보너스 과제

### 5-1. 전역 상태

알림과 로그인한 사용자를 Context로 관리합니다. 어느 페이지에서든 `useToast()`와 `useAuth()`로 꺼내 씁니다.

| 전역 상태 | 관리하는 곳 | 쓰는 곳 |
| --- | --- | --- |
| 알림 `toast` | `ToastProvider` (`useToast.jsx`) | 저장, 수정, 삭제, 로그인, 로그아웃 후 |
| 로그인한 사용자 `user` | `AuthProvider` (`useAuth.jsx`) | 메뉴, 상세 화면의 수정/삭제 버튼, 로그인 화면, 보호 라우트 |

### 5-2. 성능 최적화

| 적용한 것 | 위치 | 효과 |
| --- | --- | --- |
| `useCallback` | `useToast.jsx`의 `showToast` | 알림이 뜨고 사라질 때 알림을 쓰는 페이지까지 다시 그리지 않음 |
| `useMemo` | `useAuth.jsx`의 `value` | `user`나 `loading`이 바뀔 때만 새 객체를 만듦 |

### 5-3. 로그인과 보호 라우트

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

#### 로그인과 보호 라우트 화면

| 로그인 안 함: 수정/삭제 버튼이 없음 | 로그인 안 하고 새 기록을 누름: 로그인 화면으로 이동 |
| --- | --- |
| <img src="docs/screenshots/auth-detail-guest.png" alt="로그인하지 않은 기록 상세 화면" width="400"> | <img src="docs/screenshots/route-login.png" alt="보호 라우트가 보낸 로그인 화면" width="400"> |

| 비밀번호가 틀림: 안내 문구 | 로그인 성공: 가려던 새 기록 화면으로 이동 |
| --- | --- |
| <img src="docs/screenshots/auth-login-failed.png" alt="이메일 또는 비밀번호가 맞지 않는다는 문구" width="400"> | <img src="docs/screenshots/auth-login-done.png" alt="로그인했어요 알림이 뜬 새 기록 화면" width="400"> |

## 6. 개발 환경

### 기술 스택

- React 19, Vite
- React Router
- Supabase (데이터베이스, 로그인)
- 순수 CSS
- Vercel (배포)

### 실행 방법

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

## 7. 제약 사항

| 미션의 조건 | 지킨 방법 |
| --- | --- |
| React 기반으로 구현 | React 19 |
| Supabase 또는 Firebase 사용 | Supabase. 서버를 직접 만들지 않음 |
| 백엔드 고급 기능은 필수 아님 | 로그인을 넣으면서 RLS 규칙만 추가 |
| 라우팅, 페이지/컴포넌트/훅 분리 | React Router, `pages`, `components`, `hooks`, `lib` |
| 언어는 자유 | JavaScript |
| 스타일링은 자유 | 순수 CSS (`src/index.css`) |
| 반응형 디자인은 선택 | 화면 크기별 스타일은 따로 만들지 않음 |
| API Key는 `.env`에, `.gitignore`에 `.env` 포함 | `.gitignore`에 `.env`와 `.env.*`를 적음 |
| API Key를 GitHub에 올리지 않기 | 값이 빈 양식인 `.env.example`만 올림 |
| 배포 환경변수는 따로 등록 | Vercel의 Environment Variables |

### Supabase를 고른 이유

미션에서는 Supabase와 Firebase 중 하나를 골라야 했습니다. **이미 쓰던 GitHub 계정으로 바로 시작할 수 있어서** Supabase를 골랐습니다. 코드도 GitHub에 올리기 때문에 계정을 하나로 쓸 수 있었습니다.

**Firebase와 한 줄 비교**: Firebase는 Google 계정으로 시작하고, Supabase는 GitHub 계정으로도 시작할 수 있습니다.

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

## 8. 결과 예시 확인

미션의 `/items`가 이 사이트에서는 `/logs`입니다.

| 미션의 결과 예시 | 이 사이트 | 화면 |
| --- | --- | --- |
| `/items`에 카드 리스트, 로딩 중에는 스피너 | `/logs`에 기록 카드, 로딩 중에는 도는 동그라미 | [목록](docs/screenshots/route-list.png), [로딩](docs/screenshots/state-loading.png) |
| 항목을 누르면 `/items/123`으로 이동 | 제목을 누르면 `/logs/:id`로 이동 | [상세](docs/screenshots/route-detail.png) |
| `/items/new`에서 저장하면 목록 또는 상세로 이동 | `/logs/new`에서 저장하면 상세로 이동 | [저장 결과](docs/screenshots/deploy-create-done.png) |
| 빈 데이터면 "표시할 데이터가 없습니다." | 같은 문구 | [빈 상태](docs/screenshots/state-empty.png) |
| 에러면 "요청에 실패했습니다. 다시 시도하세요." | 같은 문구와 다시 시도 버튼 | [에러](docs/screenshots/state-error.png) |

## 9. 미션 체크리스트

### 최종 결과물
- [x] 라우팅이 있는 SPA
- [x] 핵심 데이터 CRUD
- [x] React 폼 기반 입력
- [x] 상태 관리가 설계된 UI
- [x] 배포 URL과 GitHub 저장소 주소

### 과제 목표
- [x] [컴포넌트가 왜 필요한가](#컴포넌트가-왜-필요한가) 설명 정리
- [x] [props와 state의 차이](#props와-state의-차이) 설명 정리
- [x] [useEffect는 언제 실행되나](#useeffect는-언제-실행되나) 설명 정리
- [x] [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) 설명 정리
- [x] [기능 하나가 동작하는 순서 (새 기록 저장)](#기능-하나가-동작하는-순서-새-기록-저장) 설명 정리

### 기능 1. 프로젝트 기본 구성
- [x] React 프로젝트로 시작 (Vite)
- [x] `pages`, `components`, `hooks`, `lib` 폴더로 역할 분리 ([폴더 구조](#폴더-구조))
- [x] 공통 레이아웃(헤더, 메뉴)을 모든 페이지에 적용 (`Layout.jsx`)
- [x] 서비스 주제: 공부 기록 블로그 (공부 기록 하나만 다루는 CRUD)

### 기능 2. 라우팅
- [x] 5개 이상의 라우트 동작 (`/`, `/login`, `/logs`, `/logs/new`, `/logs/:id`, `/logs/:id/edit`)
- [x] 목록과 상세 라우트 포함
- [x] 잘못된 주소에서 Not Found 페이지 표시 (`path="*"`)
- [x] 메뉴에서 주요 라우트로 이동 (`Header.jsx`)

### 기능 3. 컴포넌트 설계
- [x] prop을 받는 재사용 컴포넌트 8개 이상 (12개: [컴포넌트 표](#4-3-컴포넌트-설계))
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
- [x] 이벤트 → 상태 변경 → 렌더링 흐름 ([4-7. 이벤트와 렌더링](#4-7-이벤트와-렌더링))
- [x] 상태 변경이 화면 변화로 이어지는 지점 3곳 이상 (과목 선택, 입력, 저장 알림 등 6곳)

### 기능 8. 배포
- [x] Vercel로 배포하고 외부에서 접속 가능
- [x] 배포 주소에서 목록/상세 조회, 등록/수정/삭제 동작 ([확인 화면](#배포-사이트-동작-확인))
- [x] 배포 환경에 환경변수 등록
- [x] README에 실행 방법과 기술 스택 작성

### 보너스 과제 (선택)
- [x] 전역 상태: 알림과 로그인한 사용자를 Context로 관리 (`useToast.jsx`, `useAuth.jsx`)
- [x] 성능 최적화: `showToast`에 `useCallback` 적용. 알림이 뜨고 사라질 때 알림을 쓰는 페이지까지 다시 그리지 않음. `AuthProvider`에는 `useMemo` 적용
- [x] 인증: Supabase Auth 로그인과 보호 라우트 ([5-3. 로그인과 보호 라우트](#5-3-로그인과-보호-라우트))

### 개발 환경과 제약 사항
- [x] React 18 이상 (React 19 사용)
- [x] 백엔드로 Supabase 사용
- [x] API Key를 `.env`에 저장하고 `.gitignore`에 `.env` 포함
- [x] API Key가 들어간 코드를 GitHub에 올리지 않음
- [x] 배포 환경변수는 Vercel에 따로 등록

### 결과 예시
- [x] 카드 목록과 로딩 스피너
- [x] 상세로 이동
- [x] 저장 후 상세로 이동
- [x] 빈 상태 문구
- [x] 에러 문구 ([비교 표](#8-결과-예시-확인))

## 10. 만든 과정

1. **화면 틀 만들기**: Vite로 React 프로젝트를 만들고, 주소마다 다른 페이지가 나오게 했습니다. 헤더는 `Layout`에 한 번만 만들어 모든 페이지가 함께 씁니다.
2. **데이터베이스 연결하기**: Supabase에 `study_logs` 표를 만들고 앱과 연결했습니다. 주소와 키는 `.env`에 두고 GitHub에는 올리지 않았습니다.
3. **기록 보여주기**: 목록과 상세 페이지를 만들고, 로딩/에러/빈 상태를 공통 컴포넌트로 만들었습니다.
4. **쓰기, 고치기, 지우기**: 등록과 수정이 같은 `LogForm`을 쓰게 했습니다. 빈칸이 있으면 저장하지 않고, 삭제하기 전에는 한 번 더 물어봅니다.
5. **골라 보기와 알림**: 과목별로 골라 보는 기능과, 저장/수정/삭제 뒤 3초 동안 나오는 알림을 만들었습니다.
6. **배포하기**: GitHub에 코드를 올리고 Vercel로 배포했습니다. Vercel에는 환경변수를 따로 등록했습니다.
7. **로그인 추가하기**: Supabase Auth로 로그인을 만들고, 새 기록과 수정 페이지를 보호 라우트로 바꿨습니다. 데이터베이스 규칙도 로그인한 사람만 쓸 수 있게 바꿨습니다.
8. **블로그로 다듬기**: 화면이 부드럽게 나타나는 효과를 넣고, 이름을 "공부 기록장"에서 "공부 기록 블로그"로 바꿨습니다. 기록을 누구나 볼 수 있는 사이트라는 점이 드러나게 했습니다.

## 11. 평가 보완 내역

평가를 받을 때마다 의견을 README에 반영했습니다. 통과한 항목은 1차 14개, 2차 16개, 3차 16개(전체 16개)입니다.

| 항목 | 1차에 보완한 내용 | 2차에 보완한 내용 | 3차에 보완한 내용 | 바로 가기 |
| --- | --- | --- | --- | --- |
| #1 | 주소 7개의 화면 캡처 | 주소별 화면 예시와 보호 라우트 이동을 한 줄씩 추가 | 주소, 페이지 파일, 캡처를 표 하나로 묶음 | [4-2. 라우팅](#4-2-라우팅) |
| #2 | 등록/수정/삭제 결과와 삭제 확인 창 캡처 | CRUD 순서를 표 하나로 정리 | 화면 전환 표를 줄이고 삭제를 코드와 짝지음 | [4-5. CRUD](#4-5-crud) |
| #3 | 로딩/에러/빈/성공 화면 비교 캡처 | 화면별로 쓰는 상태를 표 하나로 정리 | 상태별로 쓰는 페이지를 표 하나로 압축 | [화면별로 쓰는 상태](#화면별로-쓰는-상태) |
| #4 | 에러 문구, 저장 중, 저장 실패 캡처 | 실패한 뒤 다시 시도하는 순서를 추가 | 검증 실패와 저장 실패의 차이를 추가 | [검증 실패와 저장 실패의 차이](#검증-실패와-저장-실패의-차이) |
| #5 | 배포 사이트의 CRUD 확인 캡처 | 확인한 날짜, 시간, 환경을 표로 추가 | 배포 캡처마다 보이는 증거를 적음 | [배포 사이트 동작 확인](#배포-사이트-동작-확인) |
| #6 | 훅 분리의 장단점 | 훅의 입력값과 반환값을 비교 | 훅마다 책임과 반환값을 한 줄로 짝지음 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #7 | 폴더별 전체 파일 | 폴더마다 대표 파일을 따로 정리 | 폴더마다 대표 파일을 2개씩 같은 형식으로 맞춤 | [폴더 구조](#폴더-구조) |
| #8 | 컴포넌트별로 쓰는 곳 | 역할별로 나눈 기준을 한 줄씩 추가 | 나눈 기준을 줄이고 다시 쓰는 이유를 추가 | [컴포넌트가 왜 필요한가](#컴포넌트가-왜-필요한가), [4-3. 컴포넌트 설계](#4-3-컴포넌트-설계) |
| #9 | 페이지별 상태 컴포넌트 | 로그인과 보호 라우트의 사용 사례를 추가 | 상태 컴포넌트를 페이지 이름 기준으로 정리 | [화면별로 쓰는 상태](#화면별로-쓰는-상태) |
| #10 | 훅을 부르는 코드와 파일 | 페이지와 훅의 책임을 한 문장씩 짝지음 | 장점과 단점을 같은 길이로 맞춤 | [커스텀 훅으로 나눈 이유](#커스텀-훅으로-나눈-이유) |
| #11 | `subject` 위치의 대안 비교 | 함께 쓰는 범위를 기준으로 state 위치를 정리 | 컴포넌트, 페이지, 훅, Context별로 위치를 정리 | [props와 state의 차이](#props와-state의-차이) |
| #12 | 의존성 배열별 차이 | 배열이 없을 때의 위험과 재실행 조건을 추가 | 배열마다 실행되는 때를 한 줄로 압축 | [useEffect는 언제 실행되나](#useeffect는-언제-실행되나) |
| #13 | 성공했을 때의 화면 전환 | 상태와 화면을 1:1로 정리하고 순서를 한 줄로 줄임 | 상태가 바뀌는 순서를 코드와 짝지음 | [로딩/성공/실패/빈 상태 처리](#로딩성공실패빈-상태-처리) |
| #14 | 상태를 바꾸는 파일 위치 | 상태와 화면의 전/후를 한 줄씩 정리 | 상태와 화면 변화를 페이지별로 압축 | [4-7. 이벤트와 렌더링](#4-7-이벤트와-렌더링) |
| #15 | 과목 고르기와 삭제 예시 | 세 기능을 같은 단계로 맞춘 표로 정리 | 라우팅부터 렌더링까지 한 문장씩 나눔 | [기능 하나가 동작하는 순서 (새 기록 저장)](#기능-하나가-동작하는-순서-새-기록-저장) |
| #16 | 고른 이유와 겪은 사례 2가지 | 이유와 어려움을 한 단락씩 나누고 결과를 요약 | Firebase와 한 줄 비교를 추가 | [Supabase를 고른 이유](#supabase를-고른-이유), [실제로 겪은 어려움](#실제로-겪은-어려움) |

## 12. 참고

- 기록은 누구나 볼 수 있으므로 개인정보는 저장하지 않습니다.
- 회원가입 화면은 없습니다. 정해진 계정으로만 글을 쓸 수 있습니다. 로그인한 사람은 모든 기록을 고치고 지울 수 있습니다.

---

## 13. 공부 노트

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
| **Supabase** | 책 창고 | 기록을 인터넷에 저장하고 회원증(로그인)도 확인해요 |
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

🧪 **직접 해보기**: `LogDetailPage.jsx`의 `variant="danger"`를 지우면 삭제 버튼이 초록색이 돼요. (삭제 버튼은 로그인해야 보여요.)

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
| `useAuth` | 누가 로그인했는지 알려주기 |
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

🧪 **직접 해보기**: 로그인하고 새 기록에서 빈칸으로 저장한 다음 과목 칸에 한 글자만 써 보세요. 그 칸의 빨간 글씨만 사라져요.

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
- 보기는 누구나, 쓰기/고치기/지우기는 로그인한 사람만 할 수 있어요.

🧪 **직접 해보기**: 로그인하고 글을 저장한 다음 Supabase의 **Table Editor**를 열어 보세요. 방금 쓴 글이 표에 들어 있어요.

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
| `git add`를 입력해도 아무 일이 없음 | `npm run dev`로 앱이 켜져 있는 터미널에 입력함 | `Ctrl + C`로 앱을 끄거나 새 터미널을 열기 |
| `git push`가 "complete authentication in your browser"에서 멈춤 | 로그인 창을 닫아 버림 | `Ctrl + C`로 멈추고 다시 `git push` |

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

새 기록 저장으로 설명할게요.

1. **라우팅**: 로그인하고 `/logs/new` 주소로 가면 `LogNewPage`가 나와요.
2. **컴포넌트**: `LogNewPage`가 `LogForm`을 보여줘요.
3. **이벤트**: 저장하기를 눌러요.
4. **상태**: `submitting`이 `true`로 바뀌어요.
5. **렌더링**: 버튼이 "저장 중..."으로 바뀌고, 저장이 끝나면 알림과 상세 화면이 나와요.

📍 내 코드: `App.jsx` → `LogNewPage.jsx` → `LogForm.jsx` → `logsApi.js`
</details>

<details>
<summary><b>Q6. 로그인하지 않은 사람은 어떻게 막았나요?</b></summary>

두 겹으로 막았어요. 화면에서는 `ProtectedRoute`가 `user`가 없으면 로그인 화면으로 보내요. 데이터베이스에서는 RLS 규칙이 로그인하지 않은 사람의 등록/수정/삭제를 거절해요. 화면만 막으면 데이터베이스에 직접 요청하는 것은 못 막기 때문이에요.

📍 내 코드: `ProtectedRoute.jsx`, `useAuth.jsx`, `supabase/schema.sql`
</details>

---

### 15. 동료평가 발표 대본

이 README를 **맨 위부터 아래로 내리면서** 항목 순서대로 읽는 대본이에요. 👉는 보여줄 곳, 회색 줄은 읽을 말이에요.
처음부터 끝까지 읽으면 16분에서 18분쯤 걸려요. 시간이 짧으면 **⭐**가 있는 항목만 읽어요. 8분쯤 걸려요.

#### 시작하기 전에

- [배포 사이트](https://study-log-three-nu.vercel.app)를 열어 기록이 보이는지 확인해요. (안 보이면 Supabase 프로젝트가 쉬고 있는지 확인)
- 메뉴에 **로그인**이 보여야 해요. 로그아웃이 보이면 눌러서 로그아웃해요.
- 로그인할 이메일과 비밀번호를 준비해요.

#### 대본 제목과 소개 ⭐

👉 맨 위 제목과 주소 두 줄

> 안녕하세요. 지금부터 제가 만든 웹사이트를 소개하겠습니다. 이름은 **공부 기록 블로그**입니다.
>
> 공부한 과목과 배운 내용, 공부한 시간을 적어두는 사이트입니다. 적어두면 내가 무엇을 얼마나 공부했는지 나중에 다시 볼 수 있습니다.
>
> 블로그처럼 기록을 보는 것은 누구나 할 수 있습니다. 하지만 아무나 글을 바꾸면 안 되기 때문에, 쓰고 고치고 지우는 것은 로그인한 사람만 할 수 있게 했습니다. 맨 위에는 사이트 주소와 코드를 볼 수 있는 주소를 적어두었습니다.

#### 대본 목차

👉 목차

> README는 미션 글과 같은 순서로 정리했습니다. 1번부터 8번까지는 미션에서 요구한 내용이고, 9번부터는 제가 따로 정리한 기록입니다.
>
> 제목을 누르면 그 부분으로 바로 이동합니다. 보고 싶은 항목이 있으면 말씀해 주세요. 그럼 위에서부터 차례대로 설명하겠습니다.

#### 대본 1. 프로젝트 소개

👉 주요 기능 목록

> 이번 미션의 이름은 "버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기"입니다.
>
> 예전 방식의 사이트는 메뉴를 누를 때마다 페이지 전체를 새로 불러와서 화면이 깜빡입니다. 제가 만든 사이트는 위쪽 메뉴는 그대로 있고, 아래 내용만 바뀝니다. 책을 새로 꺼내는 것이 아니라, 같은 책에서 페이지만 넘기는 것과 비슷합니다.
>
> 할 수 있는 일은 크게 세 가지입니다. 첫째, 글을 쓰고, 보고, 고치고, 지울 수 있습니다. 둘째, 로그인하고 로그아웃할 수 있습니다. 셋째, 과목을 골라서 그 과목의 기록만 볼 수 있습니다.

#### 대본 2. 최종 결과물 ⭐

👉 표를 보여준 다음 배포 주소를 눌러 사이트를 열어요

> 미션에서 만들라고 한 것은 다섯 가지입니다. 여러 화면으로 이동하는 기능, 글을 쓰고 지우는 기능, 글을 입력하는 칸, 상황에 맞는 안내 화면, 그리고 인터넷에 올리는 것입니다. 왼쪽이 미션에서 요구한 것이고, 가운데가 제가 만든 것입니다.
>
> 다섯 가지를 모두 만들었습니다. 말로만 하면 어려우니까 지금 사이트를 열어서 직접 보여드리겠습니다.

| 순서 | 이렇게 해요 | 이렇게 말해요 |
|---|---|---|
| 1 | **홈**에서 **기록 목록**을 눌러요 | 여기가 첫 화면입니다. 위에 있는 메뉴에서 기록 목록을 눌러보겠습니다. 화면이 깜빡이지 않고, 메뉴는 그대로 있고 아래 내용만 스르륵 바뀝니다. 지금 보이는 카드 하나가 공부 기록 하나입니다. |
| 2 | **과목**에서 하나를 골라요 | 기록이 많아지면 찾기 어려워서 과목을 고르는 상자를 만들었습니다. 하나를 고르면 그 과목의 기록만 남습니다. 전체를 고르면 다시 모두 보입니다. |
| 3 | 기록 **제목**을 눌러요 | 제목을 누르면 자세한 내용이 나옵니다. 과목, 공부한 시간, 날짜, 배운 내용이 보입니다. 지금은 로그인을 하지 않아서 수정하기와 삭제하기 버튼이 없습니다. 보는 것만 할 수 있습니다. |
| 4 | **새 기록**을 눌러요 | 이번에는 글을 써보겠습니다. 새 기록을 눌렀는데 로그인 화면이 나왔습니다. 글쓰기는 로그인한 사람만 할 수 있어서, 먼저 로그인하라고 보내준 것입니다. |
| 5 | **로그인**해요 | 로그인했더니 목록이 아니라 아까 가려던 글쓰기 화면으로 바로 왔습니다. 어디로 가려고 했는지 기억하고 있다가 보내준 것입니다. 메뉴도 로그인에서 로그아웃으로 바뀌었습니다. |
| 6 | 아무것도 안 쓰고 **저장하기** | 일부러 아무것도 쓰지 않고 저장하기를 눌러보겠습니다. 저장되지 않고, 칸마다 무엇을 써야 하는지 빨간 글씨로 알려줍니다. 글자를 쓰면 그 칸의 빨간 글씨는 사라집니다. |
| 7 | 글을 쓰고 **저장하기** | 이제 제대로 써서 저장하겠습니다. 저장이 끝나면 "저장했어요"라는 알림이 나오고, 방금 쓴 글이 바로 보입니다. 알림은 3초 뒤에 저절로 사라집니다. |
| 8 | **수정하기**로 제목을 바꿔요 | 수정하기를 누르면 아까 쓴 내용이 그대로 채워져 있습니다. 처음부터 다시 쓰지 않아도 됩니다. 제목만 바꾸고 수정 완료를 누르면 바뀐 제목이 보입니다. |
| 9 | **삭제하기**를 눌러요 | 마지막으로 이 글을 지워보겠습니다. 실수로 지우지 않게 정말 지울지 한 번 더 물어봅니다. 확인을 누르면 목록으로 돌아가고, 방금 쓴 글이 사라졌습니다. |

9번에서는 방금 쓴 연습 글만 지우세요. 다 보여줬으면 README로 돌아와요.

#### 대본 3. 과제 목표 ⭐

👉 소제목을 하나씩 내리면서

> 다시 README로 돌아왔습니다. 여기는 미션을 마친 다음 스스로 설명할 수 있어야 한다고 한 다섯 가지입니다. 조금 어려운 말이 나오지만, 쉬운 말로 바꿔서 하나씩 설명하겠습니다.

**컴포넌트가 왜 필요한가**

> 컴포넌트는 화면을 만드는 조각입니다. 레고 블록과 비슷합니다. 블록 하나를 만들어 두면 여러 곳에 끼울 수 있습니다.
>
> 예를 들어 글을 쓰는 화면과 고치는 화면은 모양이 거의 같습니다. 그래서 입력칸을 두 번 만들지 않고, 하나를 만들어서 두 화면에 같이 썼습니다. 나중에 고칠 때도 한 곳만 고치면 됩니다.
>
> 나눈 기준은 두 가지입니다. 주소마다 하나씩 있는 큰 화면은 pages 폴더에 넣고, 여러 번 쓰는 작은 조각은 components 폴더에 넣었습니다.

**props와 state의 차이**

> state는 **내가 기억하는 것**이고, props는 **남이 나에게 건네준 것**입니다.
>
> 목록 화면을 예로 들겠습니다. 목록 화면은 지금 고른 과목이 영어라는 것을 기억하고 있습니다. 이것이 state입니다. 그리고 카드 조각에게 "이 기록을 보여줘"라고 하나씩 건네줍니다. 이것이 props입니다. 카드는 받은 것을 보여주기만 합니다.
>
> 고른 과목은 과목 상자와 기록 목록이 둘 다 알아야 합니다. 그래서 둘을 함께 데리고 있는 목록 화면이 기억하게 했습니다.
>
> 표에는 누가 함께 쓰는지에 따라 어디에 두었는지 정리했습니다. 한 곳에서만 쓰면 그 조각이 기억하고, 여러 화면이 쓰면 모두가 볼 수 있는 곳에 둡니다.

**useEffect는 언제 실행되나**

> useEffect는 화면이 나온 **다음에 할 일**을 적어두는 곳입니다.
>
> 식당에 비유하면, 손님을 먼저 자리에 안내하고 그다음에 음식을 가지러 가는 것과 같습니다. 화면을 먼저 보여주고, 그다음에 창고에서 기록을 가져옵니다.
>
> 언제 다시 할지도 정할 수 있습니다. 목록 화면은 "다시 시도"를 눌렀을 때 한 번 더 가져옵니다. 상세 화면은 다른 기록으로 이동했을 때도 다시 가져옵니다.
>
> 언제 다시 할지 정하지 않으면 위험합니다. 가져오고, 다시 그리고, 또 가져오는 일이 끝없이 반복되기 때문입니다. 표에 하나씩 비교해 두었습니다.

**로딩/성공/실패/빈 상태 처리**

> 창고에서 기록을 가져올 때는 시간이 조금 걸리고, 가끔 실패할 수도 있습니다. 그래서 네 가지 경우를 미리 준비했습니다.
>
> 기다리는 동안에는 동그라미가 돕니다. 실패하면 다시 시도 버튼이 나옵니다. 기록이 하나도 없으면 없다고 알려줍니다. 성공하면 목록 화면에는 카드가 나오고, 상세 화면에는 제목과 내용이 나옵니다.
>
> 이렇게 하지 않으면 화면이 하얗게 비어 있어서, 고장인지 기다리는 중인지 알 수 없습니다.

**기능 하나가 동작하는 순서**

> 글을 하나 저장할 때 어떤 일이 일어나는지 순서대로 말씀드리겠습니다.
>
> 먼저 새 기록 주소로 가면 글쓰기 화면이 나옵니다. 글을 쓰고 저장하기를 누르면, 앱이 "지금 저장하는 중"이라고 기억합니다. 그러면 버튼 글자가 "저장 중"으로 바뀝니다. 창고에 저장이 끝나면 "저장했어요"라는 알림이 나오고, 방금 쓴 글로 이동합니다.
>
> 주소, 화면 조각, 버튼 누르기, 기억, 다시 그리기가 이렇게 하나로 이어집니다. 아래 표를 보면 과목을 고를 때와 글을 지울 때도 순서가 같습니다.

#### 대본 4. 기능 요구 사항

👉 4-1부터 4-8까지 내리면서

> 여기는 미션에서 요구한 여덟 가지를 어떻게 만들었는지 적은 부분입니다. 번호도 미션 글과 똑같이 맞췄습니다. 하나씩 설명하겠습니다.

**4-1. 프로젝트 기본 구성**

> 파일을 역할에 따라 나눠 담았습니다. 서랍마다 이름표를 붙인 것과 같습니다.
>
> pages 서랍에는 큰 화면이 있고, components 서랍에는 여러 번 쓰는 조각이 있습니다. hooks 서랍에는 기록을 가져오는 심부름꾼이 있고, lib 서랍에는 창고와 이야기하는 코드가 있습니다.
>
> 이렇게 나누면 고칠 것이 생겼을 때 어느 서랍을 열어야 하는지 바로 알 수 있습니다. 위쪽 메뉴도 한 번만 만들어서 모든 화면이 같이 씁니다.

**4-2. 라우팅**

> 라우팅은 주소마다 다른 화면을 보여주는 것입니다. 건물 입구에 있는 층별 안내판과 비슷합니다.
>
> 화면은 여섯 개입니다. 홈, 로그인, 목록, 상세, 새 기록, 수정 화면입니다. 없는 주소로 들어가면 "페이지를 찾을 수 없습니다"라는 화면이 나오고, 홈으로 돌아가는 링크가 있습니다. 표 아래에는 화면마다 찍은 사진이 있습니다.

**4-3. 컴포넌트 설계**

> 미션에서는 여러 번 쓰는 조각을 여덟 개 이상 만들라고 했는데, 저는 열두 개를 만들었습니다.
>
> 예를 들어 버튼은 글쓰기, 로그인, 에러 안내, 상세 화면까지 네 곳에서 씁니다. 같은 버튼이지만 삭제 버튼은 색을 다르게 했습니다. 표에는 조각마다 어느 파일에서 쓰는지, 어느 화면에 나오는지, 왜 다시 쓰는지를 한 줄씩 적었습니다.

**4-4. 상태 관리**

> 상태는 앱이 기억하는 것입니다. 입력칸에 쓴 글자, 가져온 기록, 지금 기다리는 중인지, 실패했는지를 기억합니다.
>
> 기록을 가져오는 일은 심부름꾼 파일에 따로 맡겼습니다. 손님과 주방을 나눈 것과 같습니다. 화면은 "기록 주세요"라고만 하고, 어떻게 가져오는지는 몰라도 됩니다.
>
> 아래 사진 네 장은 기다릴 때, 실패했을 때, 기록이 없을 때, 성공했을 때의 화면입니다. 일부러 만들기 어려운 화면이라 연습용 데이터를 넣어서 찍었습니다.

**4-5. CRUD**

> CRUD는 쓰기, 보기, 고치기, 지우기를 한 번에 부르는 말입니다. 네 가지 모두 인터넷 창고에 저장됩니다. 그래서 다른 컴퓨터에서 열어도 같은 기록이 보입니다.
>
> 글을 쓰거나 고치면 그 글의 상세 화면으로 이동하고, 지우면 목록으로 돌아갑니다. 지울 때는 실수로 누를 수도 있어서 "삭제할까요?"라고 한 번 더 물어봅니다.

**4-6. 폼 UX**

> 폼은 글을 입력하는 칸입니다. 문제가 생기는 경우를 두 가지로 나눴습니다.
>
> 첫 번째는 잘못 쓴 경우입니다. 빈칸이 있으면 창고에 보내지 않고, 그 칸 바로 아래에 빨간 글씨로 어디를 고쳐야 하는지 알려줍니다.
>
> 두 번째는 제대로 썼는데 저장이 안 된 경우입니다. 인터넷이 끊겼을 때 같은 경우입니다. 이때는 버튼 위에 다시 시도하라고 알려주고, 쓴 글은 그대로 남겨둡니다.
>
> 저장하는 동안에는 버튼이 눌리지 않습니다. 여러 번 눌러서 같은 글이 두 번 저장되는 것을 막기 위해서입니다.

**4-7. 이벤트와 렌더링**

> 버튼을 누르면 화면이 왜 바뀌는지 정리한 표입니다.
>
> 첫 번째 줄을 보겠습니다. 과목에서 영어를 고르면, 앱이 기억하는 과목이 "전체"에서 "영어"로 바뀝니다. 그러면 React가 바뀐 것을 알아채고 영어 기록만 다시 그립니다.
>
> 제가 화면을 직접 고치는 것이 아니라, 기억하는 것만 바꾸면 화면은 React가 알아서 바꿔줍니다. 이런 곳을 여섯 군데 적었고, 어느 파일에 있는지도 함께 적었습니다.

**4-8. 배포**

> 배포는 누구나 볼 수 있게 인터넷에 올리는 것입니다. 휴대폰으로도 이 주소를 열면 볼 수 있습니다.
>
> 여기 있는 사진은 실제 사이트에서 글을 쓰고 고치면서 찍은 것입니다. 지우는 사진 두 장은 연습용 데이터로 찍었고, 실제 사이트에서도 지워지는 것을 확인했습니다. 언제, 어떤 환경에서 확인했는지도 표로 적었습니다.

#### 대본 5. 보너스 과제

👉 5-1부터 5-3까지 내리면서

> 꼭 하지 않아도 되는 선택 과제가 세 가지 있었는데, 세 가지를 모두 했습니다.

**5-1. 전역 상태**

> 알림과 로그인 정보는 여러 화면에서 필요합니다. 화면마다 하나씩 전해주면 번거롭습니다. 그래서 학교의 **교내 방송**처럼, 한 번만 말하면 어느 교실에서나 들을 수 있게 만들었습니다. 이런 것을 Context라고 합니다.

**5-2. 성능 최적화**

> 화면이 바뀔 필요가 없는데도 다시 그려지는 경우가 있습니다. 예를 들어 알림이 하나 떴을 뿐인데 페이지 전체를 다시 그리면 낭비입니다. 그래서 전과 달라진 것이 없으면 전에 만든 것을 그대로 다시 쓰게 했습니다.

**5-3. 로그인과 보호 라우트**

> 로그인하지 않은 사람은 글을 쓸 수 없게 **문을 두 개** 만들었습니다.
>
> 첫 번째 문은 화면에 있습니다. 로그인하지 않고 새 기록을 누르면 로그인 화면으로 보냅니다. 로그인하면 가려던 글쓰기 화면으로 다시 보내줍니다.
>
> 두 번째 문은 창고에 있습니다. 누가 화면을 거치지 않고 창고에 직접 글을 넣으려고 해도 창고가 거절합니다. 화면만 막으면 돌아서 들어올 수 있기 때문에 두 번 막았습니다.

#### 대본 6. 개발 환경

👉 기술 스택과 실행 방법

> 어떤 도구로 만들었는지 적은 부분입니다.
>
> 화면은 **React**로 만들었습니다. 레고 블록을 조립하듯이 화면을 만드는 도구입니다. 기록은 **Supabase**에 보관합니다. 인터넷에 있는 창고라고 생각하시면 됩니다. 제 컴퓨터가 꺼져 있어도 기록이 남아 있습니다. 그리고 **Vercel**로 사이트를 인터넷에 올렸습니다. 가게 문을 열어서 누구나 들어올 수 있게 한 것과 같습니다.
>
> 그 아래에는 실행 방법을 적었습니다. 다른 사람이 제 코드를 받아서 자기 컴퓨터에서 켜는 방법입니다. 창고를 만들고, 로그인할 계정을 만들고, 창고 주소와 키를 적은 다음, 명령어 두 줄을 입력하면 됩니다.

#### 대본 7. 제약 사항 ⭐

👉 조건 표와 실제로 겪은 어려움 표

> 미션에서 지키라고 한 조건을 표로 정리했습니다. 가장 중요한 것은 창고 주소와 키를 GitHub에 올리지 않는 것입니다. 그래서 따로 파일에 적어두고, 그 파일은 올라가지 않게 설정했습니다.
>
> Supabase와 Firebase 중에서 Supabase를 고른 이유는, 이미 쓰고 있던 **GitHub 계정으로 바로 시작**할 수 있었기 때문입니다. Firebase는 Google 계정으로 시작하고, Supabase는 GitHub 계정으로도 시작할 수 있습니다. 코드도 GitHub에 올리기 때문에 계정을 하나로 쓸 수 있었습니다.
>
> 만들면서 가장 어려웠던 것은 사이트와 창고를 연결하는 일이었습니다. 처음 보는 화면이라 무엇을 어디에 넣어야 하는지 몰랐습니다. 명령어를 넣는 칸에 파일 이름을 적기도 했습니다. 연결할 주소와 키를 찾지 못해서 프로젝트를 지우고 처음부터 다시 만들었습니다. 그래도 표를 만드는 명령어를 파일로 저장해 두어서, 표는 바로 다시 만들 수 있었습니다. 다시 하면서 어디에 무엇이 있는지도 알게 됐습니다.

#### 대본 8. 결과 예시 확인

👉 표

> 미션 글의 마지막에는 이렇게 나오면 된다는 예시가 다섯 가지 있었습니다. 그 예시와 제 사이트를 비교한 표입니다.
>
> 예를 들어 기록이 하나도 없으면 "표시할 데이터가 없습니다"가 나와야 하는데, 제 사이트에서도 똑같이 나옵니다. 기록을 불러오지 못하면 다시 시도하라는 문구가 나오고, 다시 시도할 수 있는 버튼도 넣었습니다. 다섯 가지를 모두 확인했습니다.

#### 대본 9. 미션 체크리스트

👉 체크 표시를 천천히 내리면서

> 미션에서 하라고 한 것을 빠뜨리지 않으려고 하나씩 체크한 목록입니다. 필수 과제 여덟 가지와 선택 과제 세 가지가 모두 체크되어 있습니다. 파란 글씨를 누르면 그 내용을 설명한 곳으로 이동합니다.

#### 대본 10. 만든 과정

👉 번호 1~8

> 제가 만든 순서를 적은 부분입니다. 집을 짓는 순서와 비슷했습니다.
>
> 먼저 화면 틀을 만들었습니다. 그다음 창고를 연결하고, 창고에 있는 기록을 화면에 보여줬습니다. 보는 것이 되고 나서 쓰기, 고치기, 지우기를 넣었습니다. 과목을 고르는 기능과 알림도 만들고 인터넷에 올렸습니다.
>
> 마지막으로 로그인을 추가하고, 이름을 "공부 기록장"에서 "공부 기록 블로그"로 바꿨습니다. 기록장이라고 하면 혼자 보는 것 같은데, 이 사이트는 누구나 볼 수 있기 때문입니다.

#### 대본 11. 평가 보완 내역

👉 표

> AI 사전평가를 세 번 받고, 부족하다고 한 점을 고친 기록입니다.
>
> 첫 번째 평가에서는 열여섯 개 중에 열네 개를 통과했습니다. 실제 사이트에서 움직이는 사진과, Supabase를 고른 이유가 부족했습니다. 그 두 가지를 채운 다음 두 번째와 세 번째 평가에서는 열여섯 개를 모두 통과했습니다. 통과한 항목도 의견을 읽고 설명을 고쳤습니다. 마지막에는 세 번의 의견을 처음부터 다시 맞춰 보면서 빠진 것을 채웠습니다.

#### 대본 12. 참고

👉 참고 두 줄

> 아직 부족한 점도 적어두었습니다.
>
> 기록은 누구나 볼 수 있기 때문에 이름이나 전화번호 같은 개인정보는 쓰지 않습니다. 그리고 아직 회원가입 화면이 없어서, 제가 미리 만들어 둔 계정으로만 글을 쓸 수 있습니다.
>
> 앞으로는 누구나 가입해서 글을 올리고, 자기가 쓴 글만 고치고 지울 수 있게 만들고 싶습니다.

#### 대본 13. 공부 노트

👉 공부 노트 목차

> 만들면서 배운 것을 제가 이해할 수 있는 쉬운 말로 정리한 노트입니다. 도서관이나 레고 같은 것에 비유해서 적었습니다.
>
> 코드를 조금 바꿔 보면서 연습하는 방법도 있고, 문제가 생겼을 때 왜 그랬는지, 어떻게 해결했는지도 적어두었습니다. 나중에 다시 만들 때 보려고 정리했습니다.

#### 대본 마무리 ⭐

👉 맨 위로 올라가요

> 지금까지 공부 기록 블로그를 소개했습니다.
>
> 이 미션을 하면서, 버튼을 누르면 앱이 기억하는 것이 바뀌고, 그에 맞게 화면이 다시 그려진다는 것을 배웠습니다. 화면을 조각으로 나누는 방법과, 기록을 인터넷 창고에 저장하는 방법도 배웠습니다.
>
> 끝까지 들어주셔서 감사합니다. 궁금한 점이 있으면 편하게 질문해 주세요.

#### 코드를 보여 달라고 하면

VS Code에서 `Ctrl + P`를 누르고 파일 이름을 쓰면 바로 열려요.

| 여는 파일 | 가리킬 곳 | 이렇게 말해요 |
|---|---|---|
| `App.jsx` | 주소가 적힌 곳 | 건물 안내판 같은 파일입니다. 어떤 주소로 가면 어떤 화면이 나오는지 한 줄씩 적혀 있습니다. 새 기록과 수정 화면은 ProtectedRoute 안에 있어서, 로그인한 사람만 들어갈 수 있습니다. |
| `LogListPage.jsx` | `if`가 있는 곳 | 기록 목록 화면입니다. 위에서부터 차례로 물어봅니다. 불러오는 중인지, 실패했는지, 기록이 없는지 보고 알맞은 화면을 보여줍니다. 모두 아니면 기록을 보여줍니다. |
| `useLogs.js` | `useEffect`가 있는 곳 | 심부름꾼 같은 파일입니다. 화면이 열리면 창고에 가서 기록을 가져옵니다. 가져오면 기록을 기억하고, 실패하면 실패했다고 기억합니다. |
| `LogForm.jsx` | `handleSubmit`이 있는 곳 | 글쓰기 칸입니다. 저장을 누르면 빈칸이 있는지 먼저 검사합니다. 빈칸이 있으면 여기서 멈추고, 없으면 창고에 저장합니다. |

#### 이런 것도 물어볼 수 있어요

[꼭 말할 수 있어야 하는 3가지](#꼭-말할-수-있어야-하는-3가지)를 먼저 외우고, 그다음 이 질문들을 연습하세요. 먼저 답해 보고 눌러서 확인하세요.

<details>
<summary><b>props와 state는 뭐가 달라요?</b></summary>

state는 **내가 기억하는 것**이고, props는 **남이 나에게 건네준 것**이에요. 목록 화면이 기록을 기억하고 있다가(state), 카드에게 하나씩 건네줘요(props). 카드는 받은 것을 보여주기만 해요.
</details>

<details>
<summary><b>고른 과목은 왜 목록 화면이 기억하나요?</b></summary>

과목 상자와 기록 목록이 **둘 다 알아야** 하기 때문이에요. 그래서 둘을 함께 데리고 있는 목록 화면이 기억하게 했어요.
</details>

<details>
<summary><b>useEffect는 뭐예요?</b></summary>

화면이 나온 **다음에 할 일**을 적어두는 곳이에요. 저는 "화면이 나오면 창고에서 기록을 가져와"라고 적었어요. "다시 시도"를 누르면 한 번 더 가져와요.
</details>

<details>
<summary><b>기록을 기다리는 동안은요?</b></summary>

동그라미가 돌면서 "불러오는 중입니다"가 나와요. 실패하면 "다시 시도" 버튼이, 기록이 하나도 없으면 "표시할 데이터가 없습니다"가 나와요.
</details>

<details>
<summary><b>왜 남이 내 기록을 볼 수 있어요?</b></summary>

혼자 보는 일기장이 아니라 **블로그**로 만들었기 때문이에요. 보는 건 누구나, 쓰는 건 로그인한 사람만 할 수 있어요. 혼자만 보게 바꿀 수도 있어요.
</details>

<details>
<summary><b>로그인 안 한 사람은 어떻게 막았어요?</b></summary>

**문을 두 개** 만들었어요. 화면에서는 로그인 화면으로 돌려보내고, 창고에서도 로그인 안 한 사람이 쓰거나 지우려고 하면 거절해요.
</details>

<details>
<summary><b>빈칸일 때와 저장이 안 될 때는 뭐가 달라요?</b></summary>

빈칸이 있으면 **보내지 않고** 어느 칸을 고칠지 알려줘요. 저장이 안 된 것은 **보냈는데 실패한 것**이라서 다시 시도하라고 알려줘요.
</details>

<details>
<summary><b>저장하다가 실패하면요?</b></summary>

"저장하지 못했습니다"라고 알려주고, **쓴 글은 그대로** 남아 있어요. 저장하기를 다시 누르면 돼요.
</details>

<details>
<summary><b>Firebase는 왜 안 썼어요?</b></summary>

Firebase는 Google 계정으로 시작하고, Supabase는 **GitHub 계정으로도** 시작할 수 있어요. 저는 GitHub를 이미 쓰고 있어서 Supabase를 골랐어요.
</details>

<details>
<summary><b>제일 어려웠던 점은요?</b></summary>

앱과 창고를 처음 연결하는 일이요. 연결할 주소와 키를 못 찾아서 **처음부터 다시 만들었어요.** 다시 하면서 어디에 무엇이 있는지 알게 됐어요.
</details>

<details>
<summary><b>더 하고 싶은 것은요?</b></summary>

지금은 정해진 계정으로만 글을 쓸 수 있어요. **누구나 가입해서 올리고**, 자기 글만 고칠 수 있게 만들고 싶어요.
</details>

#### 조금 더 어려운 질문

코드를 잘 아는 사람이 물어볼 수 있는 질문이에요. 다 외우지 않아도 괜찮아요.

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

#### 답이 생각나지 않으면

- "**화면을 보면서 설명해도 될까요?**"라고 하고 사이트를 눌러 보여줘요.
- "**그 부분은 아직 잘 모르겠습니다. 더 공부해 보겠습니다.**"라고 솔직하게 말해도 괜찮아요.

#### 평가하는 사람이 어려운 말을 쓰면

| 어려운 말 | 쉬운 말 |
|---|---|
| SPA | 깜빡이지 않고 내용만 바뀌는 사이트 |
| 라우팅 | 주소마다 다른 화면을 보여주는 것 |
| 컴포넌트 | 다시 쓰는 화면 조각 (레고 블록) |
| state | 앱이 기억하는 것 |
| props | 다른 조각에게 건네주는 것 |
| 렌더링 | 화면을 그리는 것 |
| CRUD | 쓰기, 보기, 고치기, 지우기 |
| 배포 | 누구나 볼 수 있게 인터넷에 올리는 것 |
| 보호 라우트 | 로그인한 사람만 들어가는 화면 |
| RLS | 누가 읽고 쓸 수 있는지 정한 창고의 규칙 |
