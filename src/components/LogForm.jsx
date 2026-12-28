import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'
import { validateLog } from '../lib/validateLog.js'

const EMPTY_VALUES = { subject: '', title: '', content: '', minutes: '' }

// 등록과 수정 화면이 함께 쓰는 입력 폼
// onSubmit: 저장 버튼을 눌렀을 때 할 일 (등록/수정 페이지가 각각 넘겨준다)
export default function LogForm({
  initialValues = EMPTY_VALUES,
  submitLabel,
  onSubmit,
}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitFailed, setSubmitFailed] = useState(false)

  // 글자를 입력할 때마다 해당 칸의 값만 바꾼다.
  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault() // 브라우저가 페이지를 새로고침하는 것을 막는다.

    const nextErrors = validateLog(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitFailed(false)
    try {
      await onSubmit({
        subject: values.subject.trim(),
        title: values.title.trim(),
        content: values.content.trim(),
        minutes: Number(values.minutes),
      })
    } catch {
      setSubmitFailed(true)
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Input
        label="과목"
        name="subject"
        value={values.subject}
        onChange={handleChange}
        error={errors.subject}
        disabled={submitting}
        placeholder="예: 수학"
      />
      <Input
        label="제목"
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        disabled={submitting}
      />
      <Input
        label="배운 내용"
        name="content"
        multiline
        rows={6}
        value={values.content}
        onChange={handleChange}
        error={errors.content}
        disabled={submitting}
      />
      <Input
        label="공부 시간(분)"
        name="minutes"
        type="number"
        min="1"
        max="1440"
        value={values.minutes}
        onChange={handleChange}
        error={errors.minutes}
        disabled={submitting}
      />
      {submitFailed && (
        <p className="error-text" role="alert">
          저장하지 못했습니다. 잠시 후 다시 시도하세요.
        </p>
      )}
      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitLabel}
      </Button>
    </form>
  )
}
