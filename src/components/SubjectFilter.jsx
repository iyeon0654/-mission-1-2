// 과목을 고르는 선택 상자. 고른 값은 onChange로 부모에게 알려준다.
export default function SubjectFilter({ subjects, value, onChange }) {
  return (
    <label className="filter">
      과목
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">전체</option>
        {subjects.map((subject) => (
          <option key={subject} value={subject}>{subject}</option>
        ))}
      </select>
    </label>
  )
}
