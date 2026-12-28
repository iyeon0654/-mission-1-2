import Button from './Button.jsx'

// onRetry를 넘겨주면 다시 시도 버튼이 나타난다.
export default function ErrorState({
  message = '요청에 실패했습니다. 다시 시도하세요.',
  onRetry,
}) {
  return (
    <div className="state" role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>다시 시도</Button>
      )}
    </div>
  )
}
