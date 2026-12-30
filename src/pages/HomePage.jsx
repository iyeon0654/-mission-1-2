import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section>
      <h1>공부한 것을 기록하고 나눠 보세요</h1>
      <p>기록은 누구나 볼 수 있고, 로그인하면 직접 쓸 수 있어요.</p>
      <Link to="/logs">기록 목록 보기</Link>
    </section>
  )
}
