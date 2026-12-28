// 입력값을 검사해 문제가 있는 칸의 에러 문구를 모아 돌려준다.
// 문제가 없으면 빈 객체 {} 를 돌려준다.
export function validateLog(values) {
  const errors = {}

  if (!values.subject.trim()) errors.subject = '과목을 입력해 주세요.'
  if (!values.title.trim()) errors.title = '제목을 입력해 주세요.'
  if (!values.content.trim()) errors.content = '배운 내용을 입력해 주세요.'

  const minutes = Number(values.minutes)
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
    errors.minutes = '공부 시간은 1~1440 사이의 숫자로 입력해 주세요.'
  }

  return errors
}
