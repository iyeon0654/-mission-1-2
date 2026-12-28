// 90 -> "1시간 30분"
export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}분`
  if (rest === 0) return `${hours}시간`
  return `${hours}시간 ${rest}분`
}

// "2026-12-28T05:00:00Z" -> "2026년 12월 28일"
export function formatDate(value) {
  return new Date(value).toLocaleDateString('ko-KR', { dateStyle: 'long' })
}
