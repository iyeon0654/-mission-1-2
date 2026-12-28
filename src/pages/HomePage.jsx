import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section>
      <h1>오늘 공부한 것을 남겨 보세요</h1>
      <p>과목, 배운 내용, 공부 시간을 기록하고 다시 찾아볼 수 있어요.</p>
      <Link to="/logs">기록 목록 보기</Link>
    </section>
  )
}
