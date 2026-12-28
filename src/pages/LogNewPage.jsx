import { useNavigate } from 'react-router-dom'
import LogForm from '../components/LogForm.jsx'
import { useToast } from '../hooks/useToast.jsx'
import { createLog } from '../lib/logsApi.js'

export default function LogNewPage() {
  const navigate = useNavigate()
  const showToast = useToast()

  // 저장에 성공하면 방금 만든 기록의 상세 화면으로 이동한다.
  async function handleCreate(values) {
    const log = await createLog(values)
    showToast('저장했어요.')
    navigate(`/logs/${log.id}`)
  }

  return (
    <section>
      <h1>새 기록</h1>
      <LogForm submitLabel="저장하기" onSubmit={handleCreate} />
    </section>
  )
}
