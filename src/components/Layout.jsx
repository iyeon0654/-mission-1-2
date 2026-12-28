import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'

// 모든 페이지가 함께 쓰는 틀. <Outlet /> 자리에 현재 페이지가 들어온다.
export default function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
