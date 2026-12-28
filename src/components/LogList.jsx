import LogCard from './LogCard.jsx'

// 기록 배열을 받아 LogCard를 개수만큼 그린다.
// key는 React가 각 항목을 구분하는 이름표라서 겹치지 않는 id를 쓴다.
export default function LogList({ logs }) {
  return (
    <ul className="log-list">
      {logs.map((log) => (
        <li key={log.id}>
          <LogCard log={log} />
        </li>
      ))}
    </ul>
  )
}
