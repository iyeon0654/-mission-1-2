import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import LogList from '../components/LogList.jsx'
import SubjectFilter from '../components/SubjectFilter.jsx'
import { useLogs } from '../hooks/useLogs.js'

export default function LogListPage() {
  const { logs, loading, error, reload } = useLogs()
  const [subject, setSubject] = useState('') // 빈 문자열이면 전체

  // logs와 subject로 계산할 수 있는 값이라 따로 state로 만들지 않는다.
  const subjects = [...new Set(logs.map((log) => log.subject))].sort()
  const visibleLogs = subject
    ? logs.filter((log) => log.subject === subject)
    : logs

  // 상태에 따라 보여줄 화면을 하나 고른다.
  let content
  if (loading) {
    content = <Loading />
  } else if (error) {
    content = <ErrorState onRetry={reload} />
  } else if (logs.length === 0) {
    content = (
      <EmptyState>
        <Link to="/logs/new">첫 기록 남기기</Link>
      </EmptyState>
    )
  } else {
    content = (
      <>
        <SubjectFilter
          subjects={subjects}
          value={subject}
          onChange={setSubject}
        />
        <LogList logs={visibleLogs} />
      </>
    )
  }

  return (
    <section>
      <h1>기록 목록</h1>
      {content}
    </section>
  )
}
