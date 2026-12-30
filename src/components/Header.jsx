import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { signOut } from '../lib/authApi.js'

// NavLink는 현재 주소와 일치하면 active 클래스를 자동으로 붙여 준다.
// end: 주소가 정확히 일치할 때만 active로 본다.
export default function Header() {
  const { user, loading } = useAuth()
  const showToast = useToast()

  async function handleLogout() {
    try {
      await signOut()
      showToast('로그아웃했어요.')
    } catch {
      showToast('로그아웃하지 못했습니다. 다시 시도하세요.')
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">공부 기록 블로그</Link>
        <nav className="nav" aria-label="주요 메뉴">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/logs" end>기록 목록</NavLink>
          <NavLink to="/logs/new">새 기록</NavLink>
          {!loading && !user && <NavLink to="/login">로그인</NavLink>}
          {user && (
            <button type="button" className="nav-button" onClick={handleLogout}>
              로그아웃
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
