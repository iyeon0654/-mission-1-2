import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import LogForm from '../components/LogForm.jsx'
import { useLogDetail } from '../hooks/useLogDetail.js'
import { useToast } from '../hooks/useToast.jsx'
import { updateLog } from '../lib/logsApi.js'

export default function LogEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { log, loading, error, reload } = useLogDetail(id)

  async function handleUpdate(values) {
    await updateLog(id, values)
    showToast('수정했어요.')
    navigate(`/logs/${id}`)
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

  // 기존 내용을 폼의 처음 값으로 넣어 준다.
  return (
    <section>
      <h1>기록 수정</h1>
      <LogForm
        initialValues={{
          subject: log.subject,
          title: log.title,
          content: log.content,
          minutes: String(log.minutes),
        }}
        submitLabel="수정 완료"
        onSubmit={handleUpdate}
      />
    </section>
  )
}
