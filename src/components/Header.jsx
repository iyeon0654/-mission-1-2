import { Link, NavLink } from 'react-router-dom'

// NavLink는 현재 주소와 일치하면 active 클래스를 자동으로 붙여 준다.
// end: 주소가 정확히 일치할 때만 active로 본다.
export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">공부 기록장</Link>
        <nav className="nav" aria-label="주요 메뉴">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/logs" end>기록 목록</NavLink>
          <NavLink to="/logs/new">새 기록</NavLink>
        </nav>
      </div>
    </header>
  )
}
