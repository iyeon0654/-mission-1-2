import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

// onSubmit: 로그인 버튼을 눌렀을 때 할 일 (LoginPage가 넘겨준다)
export default function LoginForm({ onSubmit }) {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [failMessage, setFailMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!values.email.trim()) nextErrors.email = '이메일을 입력해 주세요.'
    if (!values.password) nextErrors.password = '비밀번호를 입력해 주세요.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFailMessage('')
    try {
      await onSubmit({ email: values.email.trim(), password: values.password })
    } catch (error) {
      setFailMessage(
        error.code === 'invalid_credentials'
          ? '이메일 또는 비밀번호가 맞지 않습니다.'
          : '로그인하지 못했습니다. 잠시 후 다시 시도하세요.',
      )
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Input
        label="이메일"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        disabled={submitting}
      />
      <Input
        label="비밀번호"
        name="password"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        disabled={submitting}
      />
      {failMessage && (
        <p className="error-text" role="alert">{failMessage}</p>
      )}
      <Button type="submit" disabled={submitting}>
        {submitting ? '로그인 중...' : '로그인'}
      </Button>
    </form>
  )
}
