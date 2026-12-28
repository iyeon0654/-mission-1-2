import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 잘못되었거나 없는 페이지예요.</p>
      <Link to="/">홈으로 가기</Link>
    </section>
  )
}
