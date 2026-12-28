import { useId } from 'react'

// 이름표(label) + 입력칸 + 에러 문구를 하나로 묶은 컴포넌트
// multiline이면 여러 줄을 쓸 수 있는 textarea가 된다.
export default function Input({ label, error, multiline = false, ...props }) {
  const id = useId()
  const Field = multiline ? 'textarea' : 'input'

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Field
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="error-text">{error}</p>
      )}
    </div>
  )
}
