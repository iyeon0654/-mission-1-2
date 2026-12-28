import { Navigate, useLocation } from 'react-router-dom'
import Loading from '../components/Loading.jsx'
import LoginForm from '../components/LoginForm.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { signIn } from '../lib/authApi.js'

export default function LoginPage() {
  const { user, loading } = useAuth()
  const { state } = useLocation()
  const showToast = useToast()

  async function handleLogin(values) {
    await signIn(values)
    showToast('로그인했어요.')
  }

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다..." />

  // 로그인에 성공하면 user가 생기므로, 가려던 곳이나 목록으로 보낸다.
  if (user) return <Navigate to={state?.from ?? '/logs'} replace />

  return (
    <section>
      <h1>로그인</h1>
      <p>기록을 쓰거나 고치거나 지우려면 로그인이 필요해요.</p>
      <LoginForm onSubmit={handleLogin} />
    </section>
  )
}
