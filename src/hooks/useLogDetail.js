import { useEffect, useState } from 'react'
import { fetchLog } from '../lib/logsApi.js'

// 기록 하나와 로딩/에러 상태를 함께 관리하는 커스텀 훅
export function useLogDetail(id) {
  const [log, setLog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  // id가 바뀌면 다른 기록이므로 다시 불러온다.
  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    fetchLog(id)
      .then((data) => {
        if (!ignore) setLog(data)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [id, reloadCount])

  const reload = () => setReloadCount((count) => count + 1)

  return { log, loading, error, reload }
}
