import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'

// 모든 페이지가 함께 쓰는 틀. <Outlet /> 자리에 현재 페이지가 들어온다.
export default function Layout() {
  const { pathname } = useLocation()

  return (
    <>
      <Header />
      <main className="container">
        {/* key가 바뀌면 새로 그려지므로, 주소가 바뀔 때마다 효과가 다시 시작된다. */}
        <div key={pathname} className="page">
          <Outlet />
        </div>
      </main>
    </>
  )
}
