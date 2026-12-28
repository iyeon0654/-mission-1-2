import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Loading from './Loading.jsx'
import { useAuth } from '../hooks/useAuth.jsx'

// 로그인한 사람만 안쪽 페이지(<Outlet />)를 볼 수 있게 지키는 문지기
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다..." />

  // 가려던 주소(from)를 함께 넘겨서 로그인한 뒤 그곳으로 돌아오게 한다.
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />

  return <Outlet />
}
