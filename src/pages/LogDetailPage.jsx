import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { useLogDetail } from '../hooks/useLogDetail.js'
import { useToast } from '../hooks/useToast.jsx'
import { formatDate, formatMinutes } from '../lib/format.js'
import { deleteLog } from '../lib/logsApi.js'

export default function LogDetailPage() {
  // 주소가 /logs/123 이면 id는 "123" (문자열)
  const { id } = useParams()
  const { log, loading, error, reload } = useLogDetail(id)
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()
  const [deleting, setDeleting] = useState(false)
  const [deleteFailed, setDeleteFailed] = useState(false)

  // 한 번 더 물어본 뒤 지우고, 성공하면 목록으로 이동한다.
  async function handleDelete() {
    if (!window.confirm('이 기록을 삭제할까요? 되돌릴 수 없습니다.')) return

    setDeleting(true)
    setDeleteFailed(false)
    try {
      await deleteLog(id)
      showToast('삭제했어요.')
      navigate('/logs')
    } catch {
      setDeleteFailed(true)
      setDeleting(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={reload} />
  if (!log) {
    return (
      <EmptyState message="기록을 찾을 수 없습니다.">
        <Link to="/logs">목록으로</Link>
      </EmptyState>
    )
  }

  return (
    <article>
      <span className="subject">{log.subject}</span>
      <h1>{log.title}</h1>
      <p className="meta">
        {formatMinutes(log.minutes)} · {formatDate(log.created_at)}
      </p>
      <Card>
        <p className="log-content">{log.content}</p>
      </Card>
      <div className="actions">
        <Link to="/logs">목록으로</Link>
        {user ? (
          <>
            <Link to={`/logs/${log.id}/edit`}>수정하기</Link>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제하기'}
            </Button>
          </>
        ) : (
          <Link to="/login" state={{ from: `/logs/${log.id}` }}>
            로그인하고 수정/삭제하기
          </Link>
        )}
      </div>
      {deleteFailed && (
        <p className="error-text" role="alert">
          삭제하지 못했습니다. 잠시 후 다시 시도하세요.
        </p>
      )}
    </article>
  )
}
