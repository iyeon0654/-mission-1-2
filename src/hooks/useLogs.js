import { useEffect, useState } from 'react'
import { fetchLogs } from '../lib/logsApi.js'

// 기록 목록과 로딩/에러 상태를 함께 관리하는 커스텀 훅
export function useLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  // 처음 나타날 때, 그리고 reloadCount가 바뀔 때마다 실행된다.
  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    fetchLogs()
      .then((data) => {
        if (!ignore) setLogs(data)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    // 화면을 떠난 뒤 늦게 도착한 응답은 무시한다.
    return () => {
      ignore = true
    }
  }, [reloadCount])

  const reload = () => setReloadCount((count) => count + 1)

  return { logs, loading, error, reload }
}
