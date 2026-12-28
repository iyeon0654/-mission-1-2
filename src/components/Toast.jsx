// 화면 아래에 잠깐 나타나는 알림. message가 없으면 아무것도 보이지 않는다.
export default function Toast({ message }) {
  return (
    <div className="toast-area" role="status">
      {message && <p className="toast">{message}</p>}
    </div>
  )
}
