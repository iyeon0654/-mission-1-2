import { Link } from 'react-router-dom'
import Card from './Card.jsx'
import { formatDate, formatMinutes } from '../lib/format.js'

// 기록 하나를 카드로 보여준다.
export default function LogCard({ log }) {
  return (
    <Card>
      <span className="subject">{log.subject}</span>
      <h2 className="card-title">
        <Link to={`/logs/${log.id}`}>{log.title}</Link>
      </h2>
      <p className="meta">
        {formatMinutes(log.minutes)} · {formatDate(log.created_at)}
      </p>
    </Card>
  )
}
